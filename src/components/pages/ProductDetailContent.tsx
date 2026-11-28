"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { ProductInquiry } from "@/components/shop/ProductInquiry";
import { DetailTabs } from "@/components/shop/DetailTabs";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductCustomDetail } from "@/components/shop/ProductCustomDetail";
import { business } from "@/lib/business";
import { PRODUCT_IMAGE_FALLBACK, formatPrice, parseImages } from "@/lib/format";
import { pickLocalized } from "@/lib/i18n";

export type ProductDetailData = {
  name: string;
  nameI18n: string;
  price: number;
  description: string;
  descriptionI18n: string;
  images: string;
  saleType: "NORMAL" | "PREORDER";
  detailHtml: string;
  detailCss: string;
};

export type RelatedProduct = {
  id: string;
  slug: string;
  name: string;
  nameI18n: string;
  price: number;
  images: string;
  saleType: "NORMAL" | "PREORDER";
  stock: number;
};

export function ProductDetailContent({
  product,
  related,
}: {
  product: ProductDetailData;
  related: RelatedProduct[];
}) {
  const { locale, t } = useLocale();
  const images = parseImages(product.images);
  const image = images[0] || PRODUCT_IMAGE_FALLBACK;
  const isPre = product.saleType === "PREORDER";
  const displayName = pickLocalized(product.name, product.nameI18n, locale);
  const displayDescription = pickLocalized(
    product.description,
    product.descriptionI18n,
    locale,
  );
  return (
    <div className="pdp-page">
      <div className="wrap">
        <nav className="crumbs" aria-label={t("pdpCrumbAria")}>
          <Link href="/shop">Shop</Link>
          <span aria-hidden>/</span>
          <Link href={isPre ? "/shop?type=PREORDER" : "/shop"}>
            {isPre ? t("preorder") : t("pdpCat")}
          </Link>
        </nav>

        <div className="pdp">
          <div className="pdp__gallery">
            <div className="pdp__shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={displayName} width={800} height={800} />
            </div>
            {images.slice(1).map((src) => (
              <div className="pdp__shot" key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" width={800} height={800} loading="lazy" />
              </div>
            ))}
          </div>

          <div className="pdp__info">
            <p className="pdp__cat">{isPre ? t("pdpCatPre") : t("pdpCat")}</p>
            <h1 className="pdp__name">{displayName}</h1>
            <p className="pdp__price">{formatPrice(product.price, locale)}</p>
            <p className="pdp__lead">{displayDescription}</p>

            {isPre && (
              <p className="pdp__notice">
                <b>{t("pdpPreBadge")}</b> {t("pdpPreNotice")}
              </p>
            )}

            <ProductInquiry />

            <DetailTabs
              tabs={[
                {
                  id: "buy",
                  label: t("pdpTabBuy"),
                  content: (
                    <ul>
                      <li>{t("pdpTabBuy1")}</li>
                      <li>
                        {t("pdpTabBuy2Before")}
                        <a
                          href={business.kakaoChannel}
                          style={{ textDecoration: "underline" }}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {t("contactUs")}
                        </a>
                        {t("pdpTabBuy2After")}
                      </li>
                    </ul>
                  ),
                },
                {
                  id: "return",
                  label: t("pdpTabReturn"),
                  content: (
                    <ul>
                      <li>{t("pdpTabReturn1")}</li>
                      <li>
                        {t("pdpTabReturn2Before")}
                        <Link href="/policies/guide" style={{ textDecoration: "underline" }}>
                          {t("guide")}
                        </Link>
                        {t("pdpTabReturn2After")}
                      </li>
                    </ul>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>

      <ProductCustomDetail
        key={locale}
        html={product.detailHtml}
        css={product.detailCss}
      />

      {related.length > 0 && (
        <section className="wrap block">
          <div className="sec-head">
            <h2>{t("pdpRelated")}</h2>
            <Link href="/shop">
              {t("viewAll")}
              <span className="sr-only"> — {t("shopTitle")}</span>
            </Link>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                slug={p.slug}
                name={p.name}
                nameI18n={p.nameI18n}
                price={p.price}
                images={p.images}
                saleType={p.saleType}
                stock={p.stock}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
