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

export function IntroBannerHtml({ html, css }: Props) {
  const { locale } = useLocale();
  const safeHtml = sanitizeDetailHtml(html);
  const localizedHtml = filterDetailHtmlByLocale(safeHtml, locale);
  if (!hasDetailContent(localizedHtml)) return null;

  const scopedCss = scopeDetailCss(css, ".intro__banner-html");

  return (
    <div className="intro__banner-html">
      {scopedCss ? (
        <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
      ) : null}
      <div
        className="intro__banner-html__body"
        dangerouslySetInnerHTML={{ __html: localizedHtml }}
      />
    </div>
  );
}
