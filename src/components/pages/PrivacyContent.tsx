"use client";

import Link from "next/link";
import { useLocale, useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";
import { interpolate } from "@/lib/i18n";

function Multiline({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i}>
          {i > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </>
  );
}

export function PrivacyContent() {
  const t = useT();
  const { locale } = useLocale();
  const legalNote = t("privacyLegalNote");
  const contactBody = interpolate(t("privacyS6Body"), {
    ceo: business.ceo,
    email: business.email,
    instagram: business.instagramHandle,
  });

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{t("privacyTitle")}</h1>
        <p className="muted">{t("privacyEffective")}</p>
        {locale !== "ko" && legalNote ? (
          <p className="muted" style={{ marginTop: 8 }}>
            {legalNote}
          </p>
        ) : null}
      </header>

      <div className="panel">
        <p>{t("privacyIntro")}</p>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyS1Title")}</h2>
          <p>
            <Multiline text={t("privacyS1Body")} />
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyS2Title")}</h2>
          <p>{t("privacyS2Body")}</p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyS3Title")}</h2>
          <p>
            <Multiline text={t("privacyS3Body")} />
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyS4Title")}</h2>
          <p>{t("privacyS4Body")}</p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyOverseasTitle")}</h2>
          <p>
            <Multiline text={t("privacyOverseasBody")} />
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyS5Title")}</h2>
          <p>
            {t("privacyS5BodyBefore")}{" "}
            <Link href="/account">{t("account")}</Link>
            {t("privacyS5BodyAfter")}
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyS6Title")}</h2>
          <p>
            <Multiline text={contactBody} />
          </p>
          <p style={{ marginTop: "0.75rem" }}>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            {" · "}
            <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
              {t("contactUs")}
            </a>
            {" · "}
            <a href={business.instagram} target="_blank" rel="noreferrer">
              {business.instagramHandle}
            </a>
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>{t("privacyS7Title")}</h2>
          <p>{t("privacyS7Body")}</p>
        </section>
      </div>
    </div>
  );
}
