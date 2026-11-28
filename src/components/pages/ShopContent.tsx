"use client";

import Link from "next/link";
import { Photo } from "@/components/brand/Photos";
import { useT } from "@/components/i18n/LocaleProvider";
import { ProductCard } from "@/components/shop/ProductCard";
import type { SaleType } from "@prisma/client";

export type ShopProduct = {
  id: string;
  slug: string;
  name: string;
  nameI18n: string;
  price: number;
  images: string;
  saleType: SaleType;
  soldOut: boolean;
};

export function ShopContent({
  products,
  type,
}: {
  products: ShopProduct[];
  type?: SaleType;
}) {
  const t = useT();

  const filters = [
    { href: "/shop", label: t("shopFilterAll"), active: !type },
    { href: "/shop?type=NORMAL", label: t("shopFilterBuy"), active: type === "NORMAL" },
    {
      href: "/shop?type=PREORDER",
      label: t("shopFilterPre"),
      active: type === "PREORDER",
    },
  ];

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>{t("shopTitle")}</h1>
        <p>{t("shopLead")}</p>
      </header>

      <nav className="tabs-row" aria-label={t("shopFilterAria")}>
        {filters.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className={f.active ? "is-active" : undefined}
            aria-current={f.active ? "page" : undefined}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      <div className="shop-meta">
        <span>{t("shopCount", { count: products.length })}</span>
      </div>

      {products.length === 0 ? (
        <p className="empty-state">{t("shopEmpty")}</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              slug={p.slug}
              name={p.name}
              nameI18n={p.nameI18n}
              price={p.price}
              images={p.images}
              saleType={p.saleType}
              soldOut={p.soldOut}
            />
          ))}
        </div>
      )}

      <section className="block">
        <div className="sec-head">
          <h2>{t("shopLookbook")}</h2>
        </div>
        <div className="lookbook">
          <figure>
            <Photo name="goodsLineup" />
          </figure>
          <Link href="/shop/runie-tee-charcoal" aria-label={t("shopTeeCharcoalAria")}>
            <Photo name="teeCharcoalWear" />
          </Link>
          <Link href="/shop/runie-carrot-tee-white" aria-label={t("shopTeeWhiteAria")}>
            <Photo name="teeWhiteWear" />
          </Link>
        </div>
      </section>
    </div>
  );
}
