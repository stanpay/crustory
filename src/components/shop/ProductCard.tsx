"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { ImageCarousel } from "@/components/shop/ImageCarousel";
import { formatPrice, parseImages } from "@/lib/format";
import { pickLocalized } from "@/lib/i18n";

type Props = {
  slug: string;
  name: string;
  nameI18n?: string;
  price: number;
  images: string;
  saleType: "NORMAL" | "PREORDER";
  soldOut?: boolean;
  /** @deprecated prefer soldOut */
  stock?: number;
};

export function ProductCard({
  slug,
  name,
  nameI18n,
  price,
  images,
  saleType,
  soldOut,
  stock,
}: Props) {
  const { locale, t } = useLocale();
  const [hovered, setHovered] = useState(false);
  const imageList = parseImages(images);
  const isSoldOut =
    soldOut !== undefined ? soldOut : stock !== undefined && stock <= 0;
  const displayName = pickLocalized(name, nameI18n, locale);

  return (
    <article
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="product-card__image">
        <ImageCarousel
          images={imageList}
          alt={displayName}
          width={400}
          height={500}
          paused={hovered}
        />
        <Link
          href={`/shop/${slug}`}
          prefetch
          className="product-card__image-link"
          aria-label={displayName}
        />
        {isSoldOut ? (
          <span className="product-card__tag" style={{ color: "var(--ink-2)" }}>
            {t("soldOut")}
          </span>
        ) : (
          saleType === "PREORDER" && (
            <span className="product-card__tag">{t("preorder")}</span>
          )
        )}
      </div>
      <Link href={`/shop/${slug}`} prefetch className="product-card__link">
        <h3 className="product-card__name">{displayName}</h3>
        <p className="product-card__price">{formatPrice(price, locale)}</p>
      </Link>
    </article>
  );
}
