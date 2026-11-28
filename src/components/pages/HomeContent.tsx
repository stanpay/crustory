"use client";

import Link from "next/link";
import { BrandFilm } from "@/components/brand/BrandFilm";
import { Photo } from "@/components/brand/Photos";
import { Runie } from "@/components/brand/Runie";
import { IntroBannerHtml } from "@/components/home/IntroBannerHtml";
import { Multiline } from "@/components/i18n/Multiline";
import { useT } from "@/components/i18n/LocaleProvider";
import { ProductCard } from "@/components/shop/ProductCard";

export type HomeProduct = {
  id: string;
  slug: string;
  name: string;
  nameI18n: string;
  price: number;
  images: string;
  saleType: "NORMAL" | "PREORDER";
  soldOut: boolean;
};

export type HomeBanner = {
  html: string;
  css: string;
  linkHref: string | null;
};

export function HomeContent({
  products,
  banner,
}: {
  products: HomeProduct[];
  banner: HomeBanner | null;
}) {
  const t = useT();

  const hasBanner = Boolean(banner?.html?.trim());
  const artInner = hasBanner ? (
    <IntroBannerHtml html={banner!.html} css={banner!.css} />
  ) : (
    <>
      <span className="intro__bubble">{t("homeBubble")}</span>
      <Runie eager />
    </>
  );

  return (
    <>
      <section className="intro">
        {hasBanner && banner?.linkHref ? (
          <Link href={banner.linkHref} className="intro__art intro__art--banner">
            {artInner}
          </Link>
        ) : (
          <div className={`intro__art${hasBanner ? " intro__art--banner" : ""}`}>
            {artInner}
          </div>
        )}
        <div className="intro__text">
          <p className="intro__kicker">{t("homeKicker")}</p>
          <h1 className="intro__title">
            <Multiline text={t("homeTitle")} />
          </h1>
          <p className="intro__body">{t("homeBody")}</p>
          <div className="intro__links">
            <Link href="/shop" className="arrow-link">
              {t("homeCtaGoods")}
            </Link>
            <Link href="/meet-runie" className="arrow-link">
              {t("homeCtaWho")}
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="sec-head">
          <h2>{t("homeGoodsTitle")}</h2>
          <Link href="/shop">
            {t("viewAll")}
            <span className="sr-only"> — {t("shopTitle")}</span>
          </Link>
        </div>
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
      </section>

      <section className="wrap block">
        <div className="profile">
          <div className="profile__art">
            <Runie pose="sit" />
          </div>
          <div>
            <h2>{t("homeRunieName")}</h2>
            <p className="profile__en">{t("homeRunieEn")}</p>
            <p className="profile__lead">{t("homeRunieLead")}</p>
            <dl className="spec">
              <dt>{t("homeSpecOrigin")}</dt>
              <dd>{t("homeSpecOriginVal")}</dd>
              <dt>{t("homeSpecRecord")}</dt>
              <dd>{t("homeSpecRecordVal")}</dd>
              <dt>{t("homeSpecTrait")}</dt>
              <dd>{t("homeSpecTraitVal")}</dd>
              <dt>{t("homeSpecCatch")}</dt>
              <dd>{t("homeSpecCatchVal")}</dd>
            </dl>
            <p style={{ marginTop: 28 }}>
              <Link href="/meet-runie" className="arrow-link">
                {t("homeRunieMore")}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="sec-head">
          <h2>{t("homeFilmTitle")}</h2>
          <Link href="/meet-runie">{t("homeFilmLink")}</Link>
        </div>
        <BrandFilm name="noFinishLine" />
      </section>

      <section className="wrap block">
        <div className="stories">
          <article className="story-tile">
            <Link
              href="/pizza"
              className="story-tile__art"
              style={{ background: "var(--gyul)" }}
            >
              <Photo name="pizzaHeukdwaeji" />
            </Link>
            <p className="story-tile__meta">{t("homePizzaMeta")}</p>
            <h3>{t("homePizzaTitle")}</h3>
            <p>{t("homePizzaBody")}</p>
            <Link href="/pizza" className="arrow-link">
              {t("homePizzaCta")}
            </Link>
          </article>
          <article className="story-tile">
            <Link href="/our-story" className="story-tile__art story-tile__art--photo">
              <Photo name="runieLetter" />
            </Link>
            <p className="story-tile__meta">{t("homeStoryMeta")}</p>
            <h3>{t("homeStoryTitle")}</h3>
            <p>{t("homeStoryBody")}</p>
            <Link href="/our-story" className="arrow-link">
              {t("homeStoryCta")}
            </Link>
          </article>
        </div>
      </section>

      <section className="wrap block">
        <div className="promises">
          <div>
            <strong>{t("homePromise1Title")}</strong>
            <span>{t("homePromise1Body")}</span>
          </div>
        </div>
      </section>
    </>
  );
}
