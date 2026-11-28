"use client";

import Link from "next/link";
import { useT } from "@/components/i18n/LocaleProvider";

export function PrivacyContent() {
  const t = useT();

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{t("privacyTitle")}</h1>
      </header>
      <div className="panel">
        <p>{t("privacyP1")}</p>
        <p style={{ marginTop: "1rem" }}>
          {t("privacyP2")}{" "}
          <Link href="/account">{t("account")}</Link>
          {t("privacyP2After")}
        </p>
      </div>
    </div>
  );
}
