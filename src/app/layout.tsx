import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { Analytics } from "@/components/Analytics";
import { DevSiteBanner } from "@/components/layout/DevSiteBanner";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { NativeAppBootstrap } from "@/components/native/NativeAppBootstrap";
import { getCustomerSession } from "@/lib/customer-auth";
import { isDevSite } from "@/lib/env";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  isSearchBot,
  parseAcceptLanguage,
  type Locale,
} from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { DEFAULT_OG_IMAGE, getMetadataBase } from "@/lib/seo";
import "./globals.css";

const rootDescription =
  "혼자 온 여행을, 더 잘 즐길 수 있도록. 제주 혼행객을 위한 1인 피자와 러니 굿즈 — F&B 라이프스타일 브랜드 크러스토리.";

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "크러스토리 | 제주 혼행객을 위한 1인 피자와 러니 굿즈",
    template: "%s | CRUSTORY",
  },
  description: rootDescription,
  applicationName: "CRUSTORY",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "CRUSTORY",
    description: rootDescription,
    locale: "ko_KR",
    type: "website",
    siteName: "CRUSTORY",
    url: "/",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "CRUSTORY" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CRUSTORY",
    description: rootDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

async function resolveInitialLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const fromCookie = cookieStore.get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  const headerStore = await headers();
  if (isSearchBot(headerStore.get("user-agent"))) return DEFAULT_LOCALE;
  return parseAcceptLanguage(headerStore.get("accept-language"));
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const customer = await getCustomerSession();
  const initialLoggedIn = Boolean(customer?.id);
  const initialUserName = customer?.name || customer?.email || (initialLoggedIn ? "회원" : null);
  const initialLocale = await resolveInitialLocale();

  const activeNotice = await prisma.notice.findFirst({
    where: { active: true },
    orderBy: { updatedAt: "desc" },
    select: { title: true, titleI18n: true },
  });

  return (
    <html lang={initialLocale}>
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {isDevSite() ? <DevSiteBanner /> : null}
        <NativeAppBootstrap />
        <SiteChrome
          initialLoggedIn={initialLoggedIn}
          initialUserName={initialUserName}
          initialLocale={initialLocale}
          announcement={activeNotice}
        >
          {children}
        </SiteChrome>
        <Analytics />
      </body>
    </html>
  );
}
