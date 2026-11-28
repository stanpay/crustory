"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";
import {
  LOGIN_ERROR_MESSAGE_KEYS,
  resolveLoginErrorCode,
} from "@/lib/login-errors";
import { safeNextPath } from "@/lib/safe-next-path";

function LoginInner() {
  const t = useT();
  const params = useSearchParams();
  const errorCode = resolveLoginErrorCode(params.get("error"));
  const errorMessage = errorCode
    ? t(LOGIN_ERROR_MESSAGE_KEYS[errorCode])
    : null;
  const next = safeNextPath(params.get("next"));
  const href = `/api/auth/kakao?next=${encodeURIComponent(next)}`;

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{t("loginTitle")}</h1>
        <p>{t("loginLead")}</p>
      </header>

      <div className="panel">
        {errorMessage && <p className="toast-error">{errorMessage}</p>}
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
        <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "var(--muted, #666)" }}>
          {t("loginWithdrawHint")}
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
