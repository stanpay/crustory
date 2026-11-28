"use client";

import { BrandFilm } from "@/components/brand/BrandFilm";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { pickLocalized } from "@/lib/i18n";
import type { PublicPizzaItem, PublicPizzaPageSettings } from "@/lib/pizza";

type Props = {
  signatures: PublicPizzaItem[];
  menus: PublicPizzaItem[];
  settings: PublicPizzaPageSettings;
};

export function PizzaContent({ signatures, menus, settings }: Props) {
  const { locale } = useLocale();

  const title = pickLocalized(settings.title, settings.titleI18n, locale);
  const lead = pickLocalized(settings.lead, settings.leadI18n, locale);
  const menuTitle = pickLocalized(settings.menuTitle, settings.menuTitleI18n, locale);
  const menuNote = pickLocalized(settings.menuNote, settings.menuNoteI18n, locale);
  const sauceTitle = pickLocalized(settings.sauceTitle, settings.sauceTitleI18n, locale);
  const sauceNote = pickLocalized(settings.sauceNote, settings.sauceNoteI18n, locale);
  const teaserTitle = pickLocalized(settings.teaserTitle, settings.teaserTitleI18n, locale);
  const pkgNo = pickLocalized(settings.pkgNo, settings.pkgNoI18n, locale);
  const pkgBody = pickLocalized(settings.pkgBody, settings.pkgBodyI18n, locale);
  const storeNo = pickLocalized(settings.storeNo, settings.storeNoI18n, locale);
  const storeTitle = pickLocalized(settings.storeTitle, settings.storeTitleI18n, locale);
  const storeBody = pickLocalized(settings.storeBody, settings.storeBodyI18n, locale);
  const storeCta = pickLocalized(settings.storeCta, settings.storeCtaI18n, locale);

  return (
    <>
      <section className="wrap">
        <header className="page-head">
          <h1>{title}</h1>
          <p>{lead}</p>
        </header>
        {signatures.length > 0 && (
          <div className="stories stories--3">
            {signatures.map((s) => {
              const name = pickLocalized(s.name, s.nameI18n, locale);
              const meta = pickLocalized(s.meta, s.metaI18n, locale);
              const desc = pickLocalized(s.description, s.descriptionI18n, locale);
              return (
                <article className="story-tile" key={s.id}>
                  <div className="story-tile__art" style={{ background: "var(--tile)" }}>
                    {s.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.imageUrl} alt={name} />
                    ) : null}
                  </div>
                  {meta ? <p className="story-tile__meta">{meta}</p> : null}
                  <h3>{name}</h3>
                  {desc ? <p>{desc}</p> : null}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="wrap block">
        <div className="stories" style={{ alignItems: "start" }}>
          <div>
            {menus.length > 0 ? (
              <>
                <div className="sec-head" style={{ marginBottom: 16 }}>
                  <h2>{menuTitle}</h2>
                </div>
                <ul className="menu-list">
                  {menus.map((m) => {
                    const name = pickLocalized(m.name, m.nameI18n, locale);
                    const price = pickLocalized(m.priceLabel, m.priceLabelI18n, locale);
                    const desc = pickLocalized(m.description, m.descriptionI18n, locale);
                    return (
                      <li key={m.id}>
                        <h3>{name}</h3>
                        {price ? <span>{price}</span> : null}
                        {desc ? <p>{desc}</p> : null}
                      </li>
                    );
                  })}
                </ul>
                {menuNote ? <p className="note">{menuNote}</p> : null}
              </>
            ) : null}
          </div>
          <div>
            <div className="sec-head" style={{ marginBottom: 16 }}>
              <h2>{sauceTitle}</h2>
            </div>
            <div className="photo-pair">
              {settings.sauceImage1 ? (
                <div className="photo-tile">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={settings.sauceImage1} alt={sauceTitle} loading="lazy" decoding="async" />
                </div>
              ) : null}
              {settings.sauceImage2 ? (
                <div className="photo-tile photo-tile--dark">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={settings.sauceImage2} alt={sauceTitle} loading="lazy" decoding="async" />
                </div>
              ) : null}
            </div>
            {sauceNote ? <p className="note">{sauceNote}</p> : null}
          </div>
        </div>
      </section>

      {settings.teaserVideoUrl ? (
        <section className="wrap block">
          <div className="sec-head">
            <h2>{teaserTitle}</h2>
          </div>
          <BrandFilm
            src={settings.teaserVideoUrl}
            poster={settings.teaserPosterUrl || undefined}
            title={settings.teaserCaption || undefined}
          />
        </section>
      ) : null}

      <section className="wrap block">
        <div className="chapter">
          <p className="chapter__no">{pkgNo}</p>
          <h2>{settings.pkgTitle}</h2>
          <div>
            <p>{pkgBody}</p>
          </div>
        </div>
        <div className="chapter">
          <p className="chapter__no">{storeNo}</p>
          <h2>{storeTitle}</h2>
          <div>
            <p>{storeBody}</p>
            {storeCta && settings.storeCtaHref ? (
              <p style={{ marginTop: 20 }}>
                <a
                  href={settings.storeCtaHref}
                  className="arrow-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {storeCta}
                </a>
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
