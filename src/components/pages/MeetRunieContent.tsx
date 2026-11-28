"use client";

import Link from "next/link";
import { BrandFilm } from "@/components/brand/BrandFilm";
import { Runie } from "@/components/brand/Runie";
import { useT } from "@/components/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n";

const races: { no: MessageKey; title: MessageKey; body: MessageKey; turn?: boolean }[] = [
  { no: "runieRace1No", title: "runieRace1Title", body: "runieRace1Body" },
  { no: "runieRace2No", title: "runieRace2Title", body: "runieRace2Body" },
  { no: "runieRace3No", title: "runieRace3Title", body: "runieRace3Body" },
  { no: "runieRace4No", title: "runieRace4Title", body: "runieRace4Body", turn: true },
  { no: "runieRace5No", title: "runieRace5Title", body: "runieRace5Body" },
];

export function MeetRunieContent() {
  const t = useT();

  return (
    <>
      <section className="wrap">
        <header className="page-head">
          <h1>{t("runieTitle")}</h1>
          <p>{t("runieLead")}</p>
        </header>
        <div className="profile">
          <div className="profile__art">
            <Runie pose="stand" eager />
          </div>
          <div>
            <h2>{t("runieName")}</h2>
            <p className="profile__en">{t("runieEn")}</p>
            <p className="profile__lead">{t("runieIntro")}</p>
            <dl className="spec">
              <dt>{t("homeSpecOrigin")}</dt>
              <dd>{t("homeSpecOriginVal")}</dd>
              <dt>{t("homeSpecRecord")}</dt>
              <dd>{t("homeSpecRecordVal")}</dd>
              <dt>{t("homeSpecTrait")}</dt>
              <dd>{t("runieSpecTraitVal")}</dd>
              <dt>{t("runieSpecLikes")}</dt>
              <dd>{t("runieSpecLikesVal")}</dd>
              <dt>{t("homeSpecCatch")}</dt>
              <dd>{t("homeSpecCatchVal")}</dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="sec-head">
          <h2>{t("runieTimelineTitle")}</h2>
        </div>
        <ol className="timeline">
          {races.map((r) => (
            <li key={r.no} className={r.turn ? "is-turn" : undefined}>
              <b>{t(r.no)}</b>
              <div>
                <h3>{t(r.title)}</h3>
                <p>{t(r.body)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="pull pull--red block"
        style={{ marginTop: "clamp(64px, 9vw, 120px)" }}
      >
        <div className="wrap">
          <p>{t("runieQuote")}</p>
          <small>{t("runieQuoteBy")}</small>
        </div>
      </section>

      <section className="wrap block">
        <div className="sec-head">
          <h2>{t("homeFilmTitle")}</h2>
        </div>
        <div className="film-grid">
          <BrandFilm name="noFinishLine" />
          <BrandFilm name="theFirstCut" />
          <BrandFilm name="theSecretIsServed" />
        </div>
      </section>

      <section className="wrap block">
        <div className="stories">
          <article className="story-tile">
            <p className="story-tile__meta">{t("runieGoodsMeta")}</p>
            <h3>{t("runieGoodsTitle")}</h3>
            <p>{t("runieGoodsBody")}</p>
            <Link href="/shop" className="arrow-link">
              {t("homeCtaGoods")}
            </Link>
          </article>
          <article className="story-tile story-tile--comic">
            <p className="story-tile__meta">{t("runieNextMeta")}</p>
            <h3>{t("runieNextTitle")}</h3>
            <p>{t("runieNextBody")}</p>
            <figure className="story-tile__comic">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/story/runie-story-comic.webp"
                alt={t("runieComicAlt")}
                loading="lazy"
              />
            </figure>
          </article>
        </div>
      </section>
    </>
  );
}
