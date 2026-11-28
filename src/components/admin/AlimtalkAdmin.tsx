"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ALIMTALK_KIND_LABEL,
  ALIMTALK_STATUS_LABEL,
} from "@/lib/alimtalk";

export type AlimtalkLogRow = {
  id: string;
  kind: string;
  status: string;
  phone: string;
  phoneMasked: string;
  customerId: string | null;
  customerName: string | null;
  providerMsgId: string | null;
  manual: boolean;
  errorMessage: string | null;
  createdAt: string;
};

type Props = {
  logs: AlimtalkLogRow[];
};

function statusClass(status: string) {
  if (status === "DELIVERED") return "is-ok";
  if (status === "FAILED") return "is-fail";
  return "is-pending";
}

export function AlimtalkAdmin({ logs: initial }: Props) {
  const router = useRouter();
  const [failedOnly, setFailedOnly] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [resendingId, setResendingId] = useState<string | null>(null);

  const logs = useMemo(() => {
    if (!failedOnly) return initial;
    return initial.filter((l) => l.status === "FAILED");
  }, [initial, failedOnly]);

  async function onManualSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/alimtalk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "SIGNUP",
          phone,
          customerName: customerName.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "기록 실패");
      setMsg(data.message || "기록했습니다.");
      setPhone("");
      setCustomerName("");
      setManualOpen(false);
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "기록 실패");
    } finally {
      setBusy(false);
    }
  }

  async function onResend(id: string) {
    setResendingId(id);
    setMsg("");
    try {
      const res = await fetch(`/api/admin/alimtalk/${id}/resend`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "재전송 실패");
      setMsg(data.message || "재전송을 기록했습니다.");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "재전송 실패");
    } finally {
      setResendingId(null);
    }
  }

  return (
    <div className="alimtalk-admin">
      <div className="alimtalk-admin__head">
        <div>
          <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
            카카오톡
          </h1>
          <p className="section-text" style={{ marginBottom: 0 }}>
            알림톡 발송 로그 · 현재는 회원가입만
          </p>
        </div>
        <div className="alimtalk-admin__actions">
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => setManualOpen(true)}
          >
            수동 발송
          </button>
          <Link href="/admin/kakao/templates" className="btn btn-ghost">
            템플릿 보기 →
          </Link>
        </div>
      </div>

      <div className="alimtalk-admin__banner" role="status">
        알림톡 API는 아직 연동되지 않았습니다. 수동 발송·재전송·회원가입 시 로그만
        남깁니다. 연동 후 실제 발송으로 전환됩니다.
      </div>

      <div className="alimtalk-admin__tabs" role="tablist">
        <span className="alimtalk-admin__tab is-active" role="tab" aria-selected="true">
          알림톡 발송
        </span>
      </div>

      <label className="alimtalk-admin__filter">
        <input
          type="checkbox"
          checked={failedOnly}
          onChange={(e) => setFailedOnly(e.target.checked)}
        />
        실패만 보기
      </label>

      {msg && <p className="alimtalk-admin__toast">{msg}</p>}

      <ul className="alimtalk-log-list">
        {logs.map((log) => (
          <li key={log.id} className="alimtalk-log-card">
            <div className="alimtalk-log-card__top">
              <span className={`alimtalk-status ${statusClass(log.status)}`}>
                {ALIMTALK_STATUS_LABEL[log.status] || log.status}
              </span>
              {log.manual ? (
                <span className="alimtalk-manual">수동 발송</span>
              ) : null}
            </div>
            <p className="alimtalk-log-card__title">
              <strong>{ALIMTALK_KIND_LABEL[log.kind] || log.kind}</strong>
              {log.customerName ? (
                <span className="alimtalk-log-card__sub">{log.customerName}</span>
              ) : null}
            </p>
            {log.customerId ? (
              <p className="alimtalk-log-card__meta">회원 {log.customerId.slice(0, 8)}…</p>
            ) : null}
            <p className="alimtalk-log-card__meta">
              {new Date(log.createdAt).toLocaleString("ko-KR")}
            </p>
            <div className="alimtalk-log-card__foot">
              <span>
                {log.phoneMasked}
                {log.providerMsgId ? ` · ${log.providerMsgId}` : ""}
              </span>
              <button
                type="button"
                className="alimtalk-resend"
                disabled={resendingId === log.id}
                onClick={() => onResend(log.id)}
              >
                {resendingId === log.id ? "기록 중…" : "재전송"}
              </button>
            </div>
            {log.errorMessage ? (
              <p className="alimtalk-log-card__err">{log.errorMessage}</p>
            ) : null}
          </li>
        ))}
        {logs.length === 0 && (
          <li className="alimtalk-log-empty">표시할 알림톡 로그가 없습니다.</li>
        )}
      </ul>

      {manualOpen && (
        <div
          className="admin-crop-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="회원가입 알림톡 수동 발송"
          onClick={() => !busy && setManualOpen(false)}
        >
          <div
            className="admin-crop-modal"
            style={{ maxWidth: 420, padding: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ margin: "0 0 8px", fontSize: "1.15rem" }}>수동 발송</h2>
            <p style={{ margin: "0 0 16px", fontSize: "0.85rem", color: "#6b6560" }}>
              회원가입 템플릿 로그를 남깁니다. 연동 전이므로 실제 알림톡은 가지 않습니다.
            </p>
            <form onSubmit={onManualSubmit}>
              <div className="form-field">
                <label htmlFor="alimtalk-phone">휴대폰 번호</label>
                <input
                  id="alimtalk-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01012345678"
                  required
                  autoFocus
                />
              </div>
              <div className="form-field">
                <label htmlFor="alimtalk-name">이름 (선택)</label>
                <input
                  id="alimtalk-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="홍길동"
                />
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button type="submit" className="btn btn-dark" disabled={busy}>
                  {busy ? "기록 중…" : "기록하기"}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  disabled={busy}
                  onClick={() => setManualOpen(false)}
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
