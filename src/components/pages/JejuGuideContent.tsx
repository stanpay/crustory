"use client";

import Link from "next/link";
import { Runie } from "@/components/brand/Runie";
import { useT } from "@/components/i18n/LocaleProvider";

export function JejuGuideContent() {
  const t = useT();

  return (
    <section className="wrap narrow center section">
      <Runie pose="rest" className="note-band__runie" title="" eager />
      <header className="page-head" style={{ paddingTop: 24 }}>
        <h1>{t("jejuTitle")}</h1>
        <p>{t("jejuLead")}</p>
      </header>
      <div className="actions-row">
        <Link href="/shop" className="btn btn-dark">
          {t("jejuCtaGoods")}
        </Link>
        <Link href="/meet-runie" className="btn btn-ghost">
          {t("jejuCtaMeet")}
        </Link>
      </div>
    </section>
  );
}
