import type { Metadata } from "next";
import { PrivacyContent } from "@/components/pages/PrivacyContent";
import { messages, OG_LOCALE } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import { pageSocialMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const m = messages[locale];
  const title = m.privacyTitle;
  const description = m.privacyMetaDescription;
  return {
    title,
    ...pageSocialMeta({
      title,
      description,
      path: "/policies/privacy",
      locale: OG_LOCALE[locale],
    }),
  };
}

export default function PrivacyPage() {
  return <PrivacyContent />;
}
