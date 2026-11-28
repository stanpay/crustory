import type { Metadata } from "next";
import { messages, OG_LOCALE } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import { pageSocialMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const m = messages[locale];
  const title = m.accountTitle;
  const description = m.accountMetaDescription;
  return {
    title,
    ...pageSocialMeta({
      title,
      description,
      path: "/account",
      locale: OG_LOCALE[locale],
    }),
  };
}

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
