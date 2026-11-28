"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";

export function ProductInquiry() {
  const t = useT();
  return (
    <div className="panel" style={{ marginTop: "1.25rem", padding: "1.25rem" }}>
      <p className="muted" style={{ marginBottom: "1rem" }}>
        {t("pdpInquiryLead")}
      </p>
      <a
        href={business.kakaoChannel}
        className="btn btn-dark btn-block"
        target="_blank"
        rel="noreferrer"
      >
        {t("contactUs")}
      </a>
    </div>
  );
}
