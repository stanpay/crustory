import type { Metadata } from "next";
import { Analytics } from "@/components/Analytics";
import { DevSiteBanner } from "@/components/layout/DevSiteBanner";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { NativeAppBootstrap } from "@/components/native/NativeAppBootstrap";
import { getCustomerSession } from "@/lib/customer-auth";
import { isDevSite } from "@/lib/env";
import { messages, OG_LOCALE } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import { prisma } from "@/lib/prisma";
import { DEFAULT_OG_IMAGE, getMetadataBase } from "@/lib/seo";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const m = messages[locale];
  const description = m.siteMetaDescription;
  const ogLocale = OG_LOCALE[locale];

  return {
    metadataBase: getMetadataBase(),
    title: {
      default: m.siteDefaultTitle,
      template: "%s | CRUSTORY",
    },
    description,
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
      description,
      locale: ogLocale,
      type: "website",
      siteName: "CRUSTORY",
      url: "/",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "CRUSTORY" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "CRUSTORY",
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const customer = await getCustomerSession();
  const initialLoggedIn = Boolean(customer?.id);
  const initialUserName = customer?.name || customer?.email || (initialLoggedIn ? "회원" : null);
  const initialLocale = await getRequestLocale();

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
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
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
