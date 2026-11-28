"use client";

import { useMemo } from "react";
import {
  filterDetailHtmlByLocale,
  hasDetailContent,
  localeVisibilityCss,
  sanitizeDetailHtml,
  scopeDetailCss,
} from "@/lib/product-detail";
import { useLocale } from "@/components/i18n/LocaleProvider";

type Props = {
  /** 가능하면 서버에서 미리 sanitize된 HTML */
  html: string;
  css: string;
};

export function ProductCustomDetail({ html, css }: Props) {
  const { locale, t } = useLocale();

  const { localizedHtml, scopedCss } = useMemo(() => {
    const safeHtml = sanitizeDetailHtml(html);
    return {
      localizedHtml: filterDetailHtmlByLocale(safeHtml, locale),
      scopedCss: `${scopeDetailCss(css)}${localeVisibilityCss(locale)}`,
    };
  }, [html, css, locale]);

  if (!hasDetailContent(localizedHtml)) return null;

  return (
    <section
      className="pdp-custom-detail"
      aria-label={t("productDetailAria")}
      data-ui-locale={locale}
    >
      {scopedCss ? (
        <style
          // Admin-authored CSS, already scoped to .pdp-custom-detail
          dangerouslySetInnerHTML={{ __html: scopedCss }}
        />
      ) : null}
      <div
        key={locale}
        className="pdp-custom-detail__body"
        // SSR·클라이언트 필터 결과가 같아야 함. 언어 전환 시 key로 리마운트.
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: localizedHtml }}
      />
    </section>
  );
}
