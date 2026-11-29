"use client";

import Link from "next/link";
import { useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";

export function GuideContent() {
  const t = useT();

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{t("guideTitle")}</h1>
      </header>
      <div className="panel">
        <section>
          <h2>{t("guideShopTitle")}</h2>
          <p>
            {t("guideShopBodyBefore")}{" "}
            <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
              {t("contactUs")}
            </a>
            {t("guideShopBodyAfter")}
          </p>
        </section>
        <section>
          <h2>{t("guidePizzaTitle")}</h2>
          <p>
            {t("guidePizzaBodyBefore")}{" "}
            <Link href="/pizza">Pizza</Link> {t("guidePizzaBodyAfter")}
          </p>
        </section>
        <section>
          <h2>{t("guideAccountTitle")}</h2>
          <p>
            {t("guideAccountBodyBefore")}{" "}
            <Link href="/account">{t("account")}</Link>{" "}
            {t("guideAccountBodyAfter")}
          </p>
        </section>
      </div>
    </div>
  );
}
