"use client";

import {
  filterDetailHtmlByLocale,
  hasDetailContent,
  sanitizeDetailHtml,
  scopeDetailCss,
} from "@/lib/product-detail";
import { useLocale } from "@/components/i18n/LocaleProvider";

type Props = {
  html: string;
  css: string;
};

export function ProductCustomDetail({ html, css }: Props) {
  const { locale, t } = useLocale();
  const safeHtml = sanitizeDetailHtml(html);
  const localizedHtml = filterDetailHtmlByLocale(safeHtml, locale);
  if (!hasDetailContent(localizedHtml)) return null;

  const scopedCss = scopeDetailCss(css);

  return (
    <section className="pdp-custom-detail" aria-label={t("productDetailAria")}>
      {scopedCss ? (
        <style
          // Admin-authored CSS, already scoped to .pdp-custom-detail
          dangerouslySetInnerHTML={{ __html: scopedCss }}
        />
      ) : null}
      <div
        className="pdp-custom-detail__body"
        dangerouslySetInnerHTML={{ __html: localizedHtml }}
      />
    </section>
  );
}
