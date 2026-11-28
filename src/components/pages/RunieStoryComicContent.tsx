"use client";

import Image from "next/image";
import Link from "next/link";
import { useT } from "@/components/i18n/LocaleProvider";

export function RunieStoryComicContent() {
  const t = useT();

  return (
    <section className="wrap">
      <header className="page-head">
        <p className="story-tile__meta">{t("runieComicMeta")}</p>
        <h1>{t("runieComicTitle")}</h1>
        <p>{t("runieComicLead")}</p>
      </header>

      <figure className="runie-comic">
        <Image
          src="/images/story/runie-story-comic.webp"
          alt={t("runieComicAlt")}
          width={1400}
          height={1980}
          priority
          sizes="(max-width: 900px) 100vw, 840px"
        />
        <figcaption>{t("runieComicCaption")}</figcaption>
      </figure>

      <p className="runie-comic__back">
        <Link href="/meet-runie" className="arrow-link">
          {t("runieComicBack")}
        </Link>
      </p>
    </section>
  );
}
