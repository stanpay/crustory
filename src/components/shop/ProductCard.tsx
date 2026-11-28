"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PRODUCT_IMAGE_FALLBACK, formatPrice, parseImages } from "@/lib/format";
import { pickLocalized } from "@/lib/i18n";

type Props = {
  slug: string;
  name: string;
  nameI18n?: string;
  price: number;
  images: string;
  saleType: "NORMAL" | "PREORDER";
  stock?: number;
};

export function ProductCard({
  slug,
  name,
  nameI18n,
  price,
  images,
  saleType,
  stock,
}: Props) {
  const { locale, t } = useLocale();
  const image = parseImages(images)[0] || PRODUCT_IMAGE_FALLBACK;
  const soldOut = stock !== undefined && stock <= 0;
  const displayName = pickLocalized(name, nameI18n, locale);

  return (
    <Link href={`/shop/${slug}`} className="product-card">
      <div className="product-card__image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" width={400} height={500} loading="lazy" />
        {soldOut ? (
          <span className="product-card__tag" style={{ color: "var(--ink-2)" }}>
            {t("soldOut")}
          </span>
        ) : (
          saleType === "PREORDER" && (
            <span className="product-card__tag">{t("preorder")}</span>
          )
        )}
      </div>
      <h3 className="product-card__name">{displayName}</h3>
      <p className="product-card__price">{formatPrice(price, locale)}</p>
    </Link>
  );
}
