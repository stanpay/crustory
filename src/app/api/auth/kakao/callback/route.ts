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

function isAdminNext(path: string) {
  return path === "/admin" || path.startsWith("/admin/");
}

function redirectWithError(siteBase: string, message: string, admin = false) {
  const dest = admin ? "/admin/login" : "/login";
  return NextResponse.redirect(
    `${siteBase}${dest}?error=${encodeURIComponent(message)}`,
  );
}

function safeNextPath(raw: string) {
  if (!raw.startsWith("/") || raw.startsWith("//")) return "/";
  // 로그인 기본 랜딩은 메인
  if (raw === "/login" || raw.startsWith("/login?")) return "/";
  return raw;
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
      return redirectWithError(siteBase, "카카오 로그인이 취소되었습니다.");
    }
    if (!code || !state) {
      return redirectWithError(siteBase, "잘못된 로그인 요청입니다.");
    }

    const { ok, nextPath, fromApp } = await consumeKakaoOAuthState(state);
    const safeNext = safeNextPath(nextPath);
    adminAttempt = isAdminNext(safeNext);

    if (!ok) {
      return redirectWithError(
        siteBase,
        "로그인 세션이 만료되었습니다. 다시 시도해 주세요.",
        adminAttempt,
      );
    }

    const token = await exchangeKakaoCode(code, siteBase);
    const profile = await fetchKakaoProfile(token.access_token);

    if (adminAttempt) {
      const admin = await resolveAdminFromKakao(profile);
      if (!admin) {
        return redirectWithError(
          siteBase,
          "관리자로 등록된 카카오 계정이 아닙니다.",
          true,
        );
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

    // 신규 가입: 알림톡 연동 전이라 PENDING 로그만 남김
    if (!existingCustomer) {
      await prisma.alimtalkLog.create({
        data: {
          kind: "SIGNUP",
          status: "PENDING",
          phone: "",
          customerId: customer.id,
          customerName: customer.name,
          manual: false,
          errorMessage: "알림톡 연동 전 — 실제 발송되지 않았습니다.",
          payload: JSON.stringify({ template: "signup", note: "auto_signup" }),
        },
      });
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
    return redirectWithError(
      siteBase,
      "카카오 로그인에 실패했습니다.",
      adminAttempt,
    );
  }
}
