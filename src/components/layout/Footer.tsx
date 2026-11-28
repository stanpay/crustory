"use client";

import Link from "next/link";
import { Runie } from "@/components/brand/Runie";
import { Wordmark } from "@/components/brand/Wordmark";
import { useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";

export function Footer() {
  const t = useT();

  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__grid">
          <div className="ft__brand">
            <div className="wordmark">
              <Wordmark decorative={false} />
            </div>
            <p>
              For solo travelers, from Jeju.
              <br />
              {t("ftTagline")}
            </p>
          </div>
          <div>
            <h2>{t("ftExplore")}</h2>
            <ul>
              <li><Link href="/shop">{t("navShop")}</Link></li>
              <li><Link href="/meet-runie">{t("navMeetRunie")}</Link></li>
              <li><Link href="/our-story">{t("navOurStory")}</Link></li>
              <li><Link href="/jeju-guide">{t("navJejuGuide")}</Link></li>
              <li><Link href="/pizza">{t("navPizza")}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t("ftSupport")}</h2>
            <ul>
              <li>
                <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
                  {t("contactUs")}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li><Link href="/account">{t("account")}</Link></li>
              <li><Link href="/policies/guide">{t("guide")}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t("ftNews")}</h2>
            <ul>
              <li>
                <a href="https://www.instagram.com/crustory_jeju/" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ft__legal">
          <div className="ft__biz">
            <span>
              {business.brand} ({business.brandEn}) · {t("ftCeo")} {business.ceo}
            </span>
            <span>
              {t("ftBizNo")} {business.registrationNumber}
            </span>
            <span>{business.address}</span>
            <span>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </span>
          </div>
          <div className="ft__legal-links">
            <span>© {new Date().getFullYear()} {business.brandEn}</span>
            <span>
              <Link href="/policies/terms">{t("terms")}</Link>
              {" · "}
              <Link href="/policies/privacy">
                <b>{t("privacy")}</b>
              </Link>
            </span>
          </div>
        </div>
      </div>
      <Runie pose="peek" className="ft__runie" title="" />
    </footer>
  );
}
