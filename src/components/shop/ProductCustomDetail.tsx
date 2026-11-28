"use client";

import {
  hasDetailContent,
  sanitizeDetailHtml,
  scopeDetailCss,
} from "@/lib/product-detail";
import { useT } from "@/components/i18n/LocaleProvider";

type Props = {
  html: string;
  css: string;
};

export function ProductCustomDetail({ html, css }: Props) {
  const t = useT();
  const safeHtml = sanitizeDetailHtml(html);
  if (!hasDetailContent(safeHtml)) return null;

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
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />
    </section>
  );
}
