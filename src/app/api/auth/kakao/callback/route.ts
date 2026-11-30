import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attachAdminSession,
  createAdminSessionToken,
  resolveAdminFromKakao,
} from "@/lib/auth";
import {
  attachCustomerSession,
  consumeKakaoOAuthState,
  createCustomerSessionToken,
} from "@/lib/customer-auth";
import { getSiteUrl } from "@/lib/env";
import { exchangeKakaoCode, fetchKakaoProfile } from "@/lib/kakao";
import { safeNextPath } from "@/lib/safe-next-path";

function isAdminNext(path: string) {
  return path === "/admin" || path.startsWith("/admin/");
}

function redirectWithError(siteBase: string, code: string, admin = false) {
  const dest = admin ? "/admin/login" : "/login";
  return NextResponse.redirect(`${siteBase}${dest}?error=${code}`);
}

export async function GET(req: Request) {
  const siteBase = getSiteUrl(req);
  let adminAttempt = false;
  try {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const error = url.searchParams.get("error");

    if (error) {
      return redirectWithError(siteBase, "cancelled");
    }
    if (!code || !state) {
      return redirectWithError(siteBase, "invalid");
    }

    const { ok, nextPath, fromApp } = await consumeKakaoOAuthState(state);
    const safeNext = safeNextPath(nextPath);
    adminAttempt = isAdminNext(safeNext);

    if (!ok) {
      return redirectWithError(siteBase, "expired", adminAttempt);
    }

    const token = await exchangeKakaoCode(code, siteBase);
    const profile = await fetchKakaoProfile(token.access_token);

    if (adminAttempt) {
      const admin = await resolveAdminFromKakao(profile);
      if (!admin) {
        return redirectWithError(siteBase, "not_admin", true);
      }
      const sessionToken = await createAdminSessionToken(admin);
      const res = NextResponse.redirect(`${siteBase}${safeNext}`);
      attachAdminSession(res, sessionToken);
      return res;
    }

    const existingCustomer = await prisma.customer.findUnique({
      where: { kakaoId: profile.kakaoId },
    });

    const customer = existingCustomer
      ? await prisma.customer.update({
          where: { id: existingCustomer.id },
          data: {
            email: profile.email ?? undefined,
            name: profile.name ?? undefined,
            profileImage: profile.profileImage ?? undefined,
          },
        })
      : await prisma.customer.create({
          data: {
            kakaoId: profile.kakaoId,
            email: profile.email,
            name: profile.name,
            profileImage: profile.profileImage,
          },
        });

    // 신규 가입: 알림톡 (키·번호 없으면 skip — 실패 로그 남기지 않음)
    if (!existingCustomer) {
      const { sendSignupAlimtalk } = await import("@/lib/alimtalk-send");
      const result = await sendSignupAlimtalk({
        customerId: customer.id,
        name: customer.name,
      });
      if (result.skipped) {
        console.info("signup alimtalk skipped", customer.id, result.skipped);
      } else if (!result.sent) {
        console.warn("signup alimtalk failed", customer.id, result.error);
      }
    }

    const sessionToken = await createCustomerSessionToken(customer.id);

    // Android app: hand session back via custom scheme so WebView can set cookie.
    if (fromApp) {
      const deeplink =
        `crustory://auth/callback?session=${encodeURIComponent(sessionToken)}` +
        `&next=${encodeURIComponent(safeNext)}`;
      return NextResponse.redirect(deeplink);
    }

    const res = NextResponse.redirect(`${siteBase}${safeNext}`);
    attachCustomerSession(res, sessionToken);
    return res;
  } catch (e) {
    console.error(e);
    return redirectWithError(siteBase, "generic", adminAttempt);
  }
}
