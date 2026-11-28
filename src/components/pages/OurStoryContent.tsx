"use client";

import Link from "next/link";
import { Multiline } from "@/components/i18n/Multiline";
import { useT } from "@/components/i18n/LocaleProvider";

export function OurStoryContent() {
  const t = useT();

  return (
    <>
      <section className="wrap">
        <header className="page-head">
          <h1>
            <Multiline text={t("storyTitle")} />
          </h1>
          <p>{t("storyLead")}</p>
        </header>

        <div className="chapter">
          <p className="chapter__no">{t("storyCh1No")}</p>
          <h2>{t("storyCh1Title")}</h2>
          <div>
            <p>{t("storyCh1Body")}</p>
          </div>
        </div>

        <div className="chapter">
          <p className="chapter__no">{t("storyCh2No")}</p>
          <h2>{t("storyCh2Title")}</h2>
          <div>
            <p>{t("storyCh2Body")}</p>
            <p>{t("storyCh2Body2")}</p>
          </div>
        </div>

        <div className="chapter">
          <p className="chapter__no">{t("storyCh3No")}</p>
          <h2>{t("storyCh3Title")}</h2>
          <div>
            <p>{t("storyCh3Body")}</p>
          </div>
        </div>
      </section>

      <section className="pull pull--red" style={{ marginTop: "clamp(40px, 6vw, 72px)" }}>
        <div className="wrap">
          <p>{t("storyPull")}</p>
        </div>
      </section>

      <section className="wrap block">
        <div className="sec-head">
          <h2>{t("storyValuesTitle")}</h2>
        </div>
        <ul className="values">
          <li>
            <strong>FOR ONE</strong>
            <span>{t("storyValue1Body")}</span>
          </li>
          <li>
            <strong>MORE IN ONE</strong>
            <span>{t("storyValue2Body")}</span>
          </li>
          <li>
            <strong>NO FINISH LINE</strong>
            <span>{t("storyValue3Body")}</span>
          </li>
        </ul>
        <p style={{ marginTop: 32 }}>
          <Link href="/meet-runie" className="arrow-link">
            {t("storyCta")}
          </Link>
        </p>
      </section>
    </>
  );
}
