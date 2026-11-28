import type { Metadata } from "next";
import { GuideContent } from "@/components/pages/GuideContent";
import { messages, OG_LOCALE } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import { pageSocialMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const m = messages[locale];
  const title = m.guideTitle;
  const description = m.guideMetaDescription;
  return {
    title,
    ...pageSocialMeta({
      title,
      description,
      path: "/policies/guide",
      locale: OG_LOCALE[locale],
    }),
  };
}

export default function GuidePage() {
  return <GuideContent />;
}
