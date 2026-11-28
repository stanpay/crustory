import type { Metadata } from "next";
import { TermsContent } from "@/components/pages/TermsContent";
import { messages, OG_LOCALE } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n/request-locale";
import { pageSocialMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const m = messages[locale];
  const title = m.termsTitle;
  const description = m.termsMetaDescription;
  return {
    title,
    ...pageSocialMeta({
      title,
      description,
      path: "/policies/terms",
      locale: OG_LOCALE[locale],
    }),
  };
}

export default function TermsPage() {
  return <TermsContent />;
}
