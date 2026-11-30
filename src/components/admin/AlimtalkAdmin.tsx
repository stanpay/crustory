"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ALIMTALK_KIND_LABEL,
  ALIMTALK_RESULT_LABEL,
  type AlimtalkResult,
  maskPhone,
} from "@/lib/alimtalk";
import { AlimtalkSendDialog } from "@/components/admin/AlimtalkSendDialog";
import {
  AlimtalkTimeline,
  type TimelineProfile,
} from "@/components/admin/AlimtalkTimeline";

export type AlimtalkLogRow = {
  id: string;
  kind: string;
  result: string;
  phone: string;
  phoneMasked?: string;
  customerId: string | null;
  customerName: string | null;
  tplCode: string | null;
  message: string | null;
  mid: string | null;
  smid: string | null;
  atRslt: string | null;
  atRsltMessage: string | null;
  smsState: string | null;
  failReason: string | null;
  sentBy: string | null;
  resendOf: string | null;
  checkedAt: string | null;
  alertedAt: string | null;
  atReqAt: string | null;
  atSentAt: string | null;
  atResultAt: string | null;
  atReportAt: string | null;
  smsSentAt: string | null;
  createdAt: string;
};

type Props = {
  initialLogs: AlimtalkLogRow[];
  initialProfiles?: Record<string, TimelineProfile>;
  initialConnected?: boolean;
};

function resultClass(result: string) {
  const v = ALIMTALK_RESULT_LABEL[result as AlimtalkResult]?.variant;
  if (v === "ok") return "is-ok";
  if (v === "fail") return "is-fail";
  if (v === "sms") return "is-sms";
  return "is-pending";
}

export function AlimtalkAdmin({
  initialLogs,
  initialProfiles = {},
  initialConnected = false,
}: Props) {
  const [logs, setLogs] = useState(initialLogs);
  const [profiles, setProfiles] = useState(initialProfiles);
  const [connected, setConnected] = useState(initialConnected);
  const [failedOnly, setFailedOnly] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [sending, setSending] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    try {
      if (connected) {
        await fetch("/api/admin/alimtalk/check-results", { method: "POST" }).catch(
          () => undefined,
        );
      }
      const res = await fetch("/api/admin/alimtalk");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "로그 조회 실패");
      setLogs(data.logs || []);
      setProfiles(data.profiles || {});
      setConnected(Boolean(data.connected));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "로그를 다시 읽지 못했습니다.");
    }
  }, [connected]);

  useEffect(() => {
    setLogs(initialLogs);
    setProfiles(initialProfiles);
    setConnected(initialConnected);
  }, [initialLogs, initialProfiles, initialConnected]);

  useEffect(() => {
    const timer = window.setInterval(() => void load(), 60_000);
    return () => window.clearInterval(timer);
  }, [load]);

  const visible = useMemo(
    () => (failedOnly ? logs.filter((l) => l.result === "failed") : logs),
    [logs, failedOnly],
  );
  const failedCount = logs.filter((l) => l.result === "failed").length;

  return (
    <div className="alimtalk-admin">
      <div className="alimtalk-admin__head">
        <div>
          <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
            카카오톡
          </h1>
          <p className="section-text" style={{ marginBottom: 0 }}>
            알림톡 발송 로그 · 회원가입
          </p>
        </div>
        <div className="alimtalk-admin__actions">
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => setSending("new")}
          >
            수동 발송
          </button>
          <Link href="/admin/kakao/templates" className="btn btn-ghost">
            템플릿 보기 →
          </Link>
        </div>
      </div>

      <div
        className={`alimtalk-admin__banner ${connected ? "is-ok" : ""}`}
        role="status"
      >
        {connected
          ? "알리고가 연결되어 있습니다. 발송·결과 확인이 동작합니다."
          : "알리고 API 키가 없습니다. ALIGO_API_KEY · ALIGO_USER_ID · ALIGO_SENDER_KEY 를 설정하면 실발송됩니다."}
      </div>

      <div className="alimtalk-admin__tabs" role="tablist">
        <span className="alimtalk-admin__tab is-active" role="tab" aria-selected="true">
          알림톡 발송
        </span>
      </div>

      <div className="alimtalk-admin__filter-row">
        <label className="alimtalk-admin__filter">
          <input
            type="checkbox"
            checked={failedOnly}
            onChange={(e) => setFailedOnly(e.target.checked)}
          />
          실패만 보기
          {failedCount > 0 ? (
            <span className="alimtalk-fail-badge">{failedCount}</span>
          ) : null}
        </label>
        <button type="button" className="btn btn-ghost" onClick={() => void load()}>
          새로고침
        </button>
      </div>

      <p className="alimtalk-admin__hint">
        알림톡이 실패하면 같은 내용이 문자로 갑니다(ALIGO_SENDER 설정 시). 서버가 1분마다
        결과를 확인합니다.
      </p>

      {error && (
        <div className="alimtalk-admin__alert" role="alert">
          <span>{error}</span>
          <button type="button" className="btn btn-ghost" onClick={() => void load()}>
            다시 시도
          </button>
        </div>
      )}
      {msg && <p className="alimtalk-admin__toast">{msg}</p>}

      <ul className="alimtalk-log-list">
        {visible.map((log) => {
          const resultMeta =
            ALIMTALK_RESULT_LABEL[log.result as AlimtalkResult] ||
            ALIMTALK_RESULT_LABEL.pending;
          const expanded = openId === log.id;
          return (
            <li key={log.id} className="alimtalk-log-card">
              <button
                type="button"
                className="alimtalk-log-card__toggle"
                onClick={() => setOpenId(expanded ? null : log.id)}
              >
                <div className="alimtalk-log-card__top">
                  <span className={`alimtalk-status ${resultClass(log.result)}`}>
                    {resultMeta.label}
                  </span>
                  <strong>{ALIMTALK_KIND_LABEL[log.kind] || log.kind}</strong>
                  {log.customerName ? (
                    <span className="alimtalk-log-card__sub">{log.customerName}</span>
                  ) : null}
                  {log.sentBy ? (
                    <span className="alimtalk-manual">
                      {log.resendOf ? "재전송" : "수동 발송"}
                    </span>
                  ) : null}
                </div>
                <p className="alimtalk-log-card__meta">
                  {new Date(log.createdAt).toLocaleString("ko-KR")}
                  {" · "}
                  {log.phoneMasked || maskPhone(log.phone)}
                  {log.tplCode ? ` · ${log.tplCode}` : ""}
                </p>
                {log.failReason ? (
                  <p className="alimtalk-log-card__err">{log.failReason}</p>
                ) : null}
              </button>

              {(log.phone || log.mid) && (
                <div className="alimtalk-log-card__foot">
                  <span>{log.mid ? `mid ${log.mid}` : ""}</span>
                  <button
                    type="button"
                    className={`alimtalk-resend ${log.result === "failed" ? "is-primary" : ""}`}
                    onClick={() => setSending(log.id)}
                  >
                    재전송
                  </button>
                </div>
              )}

              {expanded && (
                <dl className="alimtalk-log-card__detail">
                  <dt>시간 (초)</dt>
                  <dd>
                    <AlimtalkTimeline
                      log={log}
                      profile={
                        log.customerId ? profiles[log.customerId] : null
                      }
                    />
                  </dd>
                  <dt>알림톡 결과</dt>
                  <dd>
                    {log.atRslt
                      ? `${log.atRslt} · ${log.atRsltMessage ?? ""}`
                      : "아직 없음"}
                  </dd>
                  <dt>대체문자</dt>
                  <dd>
                    {log.smid
                      ? `${log.smsState ?? "확인 중"} (smid ${log.smid})`
                      : "없음"}
                  </dd>
                  <dt>마지막 확인</dt>
                  <dd>
                    {log.checkedAt
                      ? new Date(log.checkedAt).toLocaleString("ko-KR")
                      : "-"}
                  </dd>
                  <dt>보낸 내용</dt>
                  <dd className="alimtalk-log-card__message">
                    {log.message || "-"}
                  </dd>
                </dl>
              )}
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="alimtalk-log-empty">
            {failedOnly ? "실패한 발송이 없습니다." : "표시할 알림톡 로그가 없습니다."}
          </li>
        )}
      </ul>

      <AlimtalkSendDialog
        open={sending !== null}
        logId={sending && sending !== "new" ? sending : null}
        onClose={() => setSending(null)}
        onSent={() => {
          setMsg("발송 요청을 접수했습니다.");
          setSending(null);
          void load();
        }}
      />
    </div>
  );
}
