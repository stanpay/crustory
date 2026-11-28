"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useT } from "@/components/i18n/LocaleProvider";

export function AccountContent({ loggedIn }: { loggedIn: boolean }) {
  const t = useT();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function deleteAccount() {
    if (!confirm(t("accountConfirm"))) {
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/account", { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("accountDeleteFail"));
      router.replace("/");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : t("accountDeleteFail"));
      setBusy(false);
    }
  }

  if (!loggedIn) {
    return (
      <div className="wrap section narrow">
        <header className="page-head" style={{ paddingTop: 0 }}>
          <h1>{t("accountTitle")}</h1>
          <p>{t("accountLoginRequired")}</p>
        </header>
        <div className="panel">
          <Link
            href="/login?next=%2Faccount"
            className="btn btn-primary btn-block"
          >
            {t("accountGoLogin")}
          </Link>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/policies/privacy">{t("privacy")}</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{t("accountTitle")}</h1>
        <p>{t("accountLead")}</p>
      </header>
      <div className="panel">
        <p className="muted" style={{ marginBottom: "1rem" }}>
          {t("accountBody")}
        </p>
        {error && <p className="toast-error">{error}</p>}
        <button
          type="button"
          className="btn btn-ghost btn-block"
          disabled={busy}
          onClick={deleteAccount}
        >
          {busy ? t("accountDeleting") : t("accountDelete")}
        </button>
        <p style={{ marginTop: "1rem" }}>
          <Link href="/policies/privacy">{t("privacy")}</Link>
        </p>
      </div>
    </div>
  );
}
