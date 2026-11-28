"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";

function LoginInner() {
  const t = useT();
  const params = useSearchParams();
  const error = params.get("error");
  const next = params.get("next") || "/";
  const href = `/api/auth/kakao?next=${encodeURIComponent(next)}`;

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{t("loginTitle")}</h1>
        <p>{t("loginLead")}</p>
      </header>

      <div className="panel">
        {error && <p className="toast-error">{error}</p>}
        <a href={href} className="btn btn-kakao btn-block">
          {t("loginKakao")}
        </a>
        <p style={{ marginTop: "1rem", fontSize: "0.875rem", color: "var(--muted, #666)" }}>
          {t("loginContactBefore")}
          <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
            {t("contactUs")}
          </a>
          {t("loginContactAfter")}
        </p>
        <p style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>
          <Link href="/account">{t("loginWithdrawLink")}</Link>
        </p>
      </div>
    </div>
  );
}

function LoginFallback() {
  const t = useT();
  return <div className="wrap section">{t("loading")}</div>;
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginInner />
    </Suspense>
  );
}
