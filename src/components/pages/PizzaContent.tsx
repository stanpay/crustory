"use client";

import { BrandFilm } from "@/components/brand/BrandFilm";
import { Photo, type PhotoName } from "@/components/brand/Photos";
import { useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";
import type { MessageKey } from "@/lib/i18n";

type Sig = {
  photo: PhotoName;
  meta: MessageKey;
  name: MessageKey;
  desc: MessageKey;
};

const signatures: Sig[] = [
  {
    photo: "pizzaHeukdwaeji",
    meta: "pizzaSig1Meta",
    name: "pizzaSig1Name",
    desc: "pizzaSig1Desc",
  },
  {
    photo: "pizzaDanggeun",
    meta: "pizzaSig2Meta",
    name: "pizzaSig2Name",
    desc: "pizzaSig2Desc",
  },
  {
    photo: "pizzaBanban",
    meta: "pizzaSig3Meta",
    name: "pizzaSig3Name",
    desc: "pizzaSig3Desc",
  },
];

type MenuRow = {
  name: MessageKey;
  price?: MessageKey;
  desc?: MessageKey;
};

const menus: MenuRow[] = [
  { name: "pizzaMenu1Name", price: "pizzaMenu1Price", desc: "pizzaMenu1Desc" },
  { name: "pizzaMenu2Name", price: "pizzaMenu2Price", desc: "pizzaMenu2Desc" },
  { name: "pizzaMenu3Name", price: "pizzaMenu3Price" },
  { name: "pizzaMenu4Name", price: "pizzaMenu4Price" },
  { name: "pizzaMenu5Name", price: "pizzaMenu5Price" },
  { name: "pizzaMenu6Name", desc: "pizzaMenu6Desc" },
  { name: "pizzaMenu7Name", price: "pizzaMenu7Price", desc: "pizzaMenu7Desc" },
];

export function PizzaContent() {
  const t = useT();

  return (
    <>
      <section className="wrap">
        <header className="page-head">
          <h1>{t("pizzaTitle")}</h1>
          <p>{t("pizzaLead")}</p>
        </header>
        <div className="stories stories--3">
          {signatures.map((s) => (
            <article className="story-tile" key={s.name}>
              <div className="story-tile__art" style={{ background: "var(--tile)" }}>
                <Photo name={s.photo} />
              </div>
              <p className="story-tile__meta">{t(s.meta)}</p>
              <h3>{t(s.name)}</h3>
              <p>{t(s.desc)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap block">
        <div className="stories" style={{ alignItems: "start" }}>
          <div>
            <div className="sec-head" style={{ marginBottom: 16 }}>
              <h2>{t("pizzaMenuTitle")}</h2>
            </div>
            <ul className="menu-list">
              {menus.map((m) => (
                <li key={m.name}>
                  <h3>{t(m.name)}</h3>
                  {m.price && <span>{t(m.price)}</span>}
                  {m.desc && <p>{t(m.desc)}</p>}
                </li>
              ))}
            </ul>
            <p className="note">{t("pizzaMenuNote")}</p>
          </div>
          <div>
            <div className="sec-head" style={{ marginBottom: 16 }}>
              <h2>{t("pizzaSauceTitle")}</h2>
            </div>
            <div className="photo-pair">
              <div className="photo-tile">
                <Photo name="sauceDip" />
              </div>
              <div className="photo-tile photo-tile--dark">
                <Photo name="sauceTube" />
              </div>
            </div>
            <p className="note">{t("pizzaSauceNote")}</p>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="sec-head">
          <h2>{t("pizzaTeaserTitle")}</h2>
        </div>
        <BrandFilm name="theSecretIsServed" />
      </section>

      <section className="wrap block">
        <div className="chapter">
          <p className="chapter__no">{t("pizzaPkgNo")}</p>
          <h2>RUNIE FOLD</h2>
          <div>
            <p>{t("pizzaPkgBody")}</p>
          </div>
        </div>
        <div className="chapter">
          <p className="chapter__no">{t("pizzaStoreNo")}</p>
          <h2>{t("pizzaStoreTitle")}</h2>
          <div>
            <p>{t("pizzaStoreBody")}</p>
            <p style={{ marginTop: 20 }}>
              <a
                href={business.kakaoChannel}
                className="arrow-link"
                target="_blank"
                rel="noreferrer"
              >
                {t("pizzaStoreCta")}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
