"use client";

import { useEffect, useMemo, useState } from "react";

type Template = {
  kind: string;
  name: string;
  code: string;
  content: string;
  buttons: string[];
  variables: string[];
  target: "user" | "order";
};

type Prepared = {
  kind: string;
  customerId: string | null;
  recipientName: string | null;
  recipientPhone: string | null;
  variables: Record<string, string>;
  fromLog?: boolean;
  skipped?: string;
};

type CustomerOption = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  phoneMasked: string;
};

type SendResult = {
  sent: boolean;
  skipped?: string;
  error?: string;
  message?: string;
};

function Preview({
  content,
  values,
}: {
  content: string;
  values: Record<string, string>;
}) {
  const parts = content.split(/(#\{[^}]+\})/g);
  return (
    <div className="alimtalk-preview">
      {parts.map((part, i) => {
        const m = /^#\{([^}]+)\}$/.exec(part);
        if (!m) return <span key={i}>{part}</span>;
        const value = (values[m[1]] ?? "").trim();
        return value ? (
          <strong key={i}>{value}</strong>
        ) : (
          <span key={i} className="alimtalk-preview__missing">
            {part}
          </span>
        );
      })}
    </div>
  );
}

export function AlimtalkSendDialog({
  open,
  logId,
  onClose,
  onSent,
}: {
  open: boolean;
  logId: string | null;
  onClose: () => void;
  onSent: () => void;
}) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [kind, setKind] = useState("signup");
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [customerQuery, setCustomerQuery] = useState("");
  const [phoneOverride, setPhoneOverride] = useState("");
  const [prepared, setPrepared] = useState<Prepared | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);

  const resend = Boolean(logId);
  const template = templates.find((t) => t.kind === kind) ?? templates[0];

  useEffect(() => {
    if (!open) return;
    setKind("signup");
    setCustomerId(null);
    setPrepared(null);
    setValues({});
    setError("");
    setResult(null);
    setPhoneOverride("");
    setCustomerQuery("");
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/admin/alimtalk", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "templates" }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "템플릿 로드 실패");
        if (cancelled) return;
        setTemplates(data.templates || []);
        if (logId) {
          const prepRes = await fetch("/api/admin/alimtalk", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "prepare", logId }),
          });
          const prep = await prepRes.json();
          if (!prepRes.ok) throw new Error(prep.error || prep.skipped || "준비 실패");
          if (cancelled) return;
          setKind(prep.kind || "signup");
          setPrepared(prep);
          setValues(prep.variables || {});
          setCustomerId(prep.customerId || null);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, logId]);

  useEffect(() => {
    if (!open || resend) return;
    let cancelled = false;
    const t = window.setTimeout(() => {
      void (async () => {
        try {
          const res = await fetch(
            `/api/admin/customers/search?q=${encodeURIComponent(customerQuery)}&take=30`,
          );
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "회원 검색 실패");
          if (!cancelled) setCustomers(data.customers || []);
        } catch {
          if (!cancelled) setCustomers([]);
        }
      })();
    }, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [open, resend, customerQuery]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !pending) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, pending, onClose]);

  async function prepare(target: {
    customerId?: string;
    phone?: string;
    name?: string;
  }) {
    setError("");
    setResult(null);
    setPrepared(null);
    try {
      const res = await fetch("/api/admin/alimtalk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "prepare",
          kind,
          customerId: target.customerId,
          phone: target.phone || phoneOverride || undefined,
          name: target.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.skipped || "준비 실패");
      setPrepared(data);
      setValues(data.variables || {});
      if (data.customerId) setCustomerId(data.customerId);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  async function send() {
    if (!prepared) return;
    setPending(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/admin/alimtalk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send",
          kind: "signup",
          customerId: prepared.customerId,
          phone: phoneOverride || prepared.recipientPhone,
          name: prepared.recipientName,
          variables: values,
          resendOf: logId || undefined,
        }),
      });
      const data = (await res.json()) as SendResult & { error?: string };
      if (!res.ok && !data.skipped) {
        throw new Error(data.error || "발송 실패");
      }
      setResult(data);
      if (data.sent) onSent();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setPending(false);
    }
  }

  const missing = useMemo(
    () => (template?.variables ?? []).filter((name) => !(values[name] ?? "").trim()),
    [template, values],
  );

  const canSendPhone = Boolean(
    (phoneOverride || prepared?.recipientPhone || "").replace(/\D/g, "").length >= 10,
  );

  if (!open) return null;

  return (
    <div
      className="admin-crop-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="alimtalk-send-title"
      onClick={() => !pending && onClose()}
    >
      <div
        className="admin-crop-modal alimtalk-send-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="alimtalk-send-dialog__head">
          <h2 id="alimtalk-send-title">
            {resend ? "알림톡 재전송" : "알림톡 수동 발송"}
          </h2>
          <p>템플릿 문구는 고칠 수 없고, 변수 값만 바꿔 보낼 수 있습니다.</p>
        </div>

        <div className="alimtalk-send-dialog__body">
          {!resend && (
            <div className="alimtalk-send-dialog__section">
              <span className="alimtalk-send-dialog__label">템플릿</span>
              <div className="alimtalk-chip-row">
                {templates.map((t) => (
                  <button
                    key={t.kind}
                    type="button"
                    className={`alimtalk-chip ${kind === t.kind ? "is-active" : ""}`}
                    onClick={() => {
                      setKind(t.kind);
                      setPrepared(null);
                      setValues({});
                      setResult(null);
                      setError("");
                    }}
                  >
                    {t.name}{" "}
                    <span className="alimtalk-chip__code">{t.code}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {!resend && (
            <div className="alimtalk-send-dialog__section">
              <span className="alimtalk-send-dialog__label">받을 회원</span>
              <input
                type="search"
                className="alimtalk-send-dialog__input"
                placeholder="이름·이메일·전화 검색"
                value={customerQuery}
                onChange={(e) => setCustomerQuery(e.target.value)}
              />
              <ul className="alimtalk-customer-list">
                {customers.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={`alimtalk-customer-item ${customerId === c.id ? "is-active" : ""}`}
                      onClick={() => {
                        setCustomerId(c.id);
                        void prepare({
                          customerId: c.id,
                          phone: c.phone || undefined,
                          name: c.name || undefined,
                        });
                      }}
                    >
                      <strong>{c.name || "이름 없음"}</strong>
                      <span>
                        {c.phoneMasked}
                        {c.email ? ` · ${c.email}` : ""}
                      </span>
                    </button>
                  </li>
                ))}
                {customers.length === 0 && (
                  <li className="alimtalk-customer-empty">회원이 없습니다.</li>
                )}
              </ul>
              <label className="alimtalk-send-dialog__field">
                <span>휴대폰 번호 (회원에 없으면 직접 입력)</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  className="alimtalk-send-dialog__input"
                  placeholder="01012345678"
                  value={phoneOverride}
                  onChange={(e) => setPhoneOverride(e.target.value)}
                />
              </label>
              {!prepared && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ marginTop: 8 }}
                  onClick={() =>
                    void prepare({
                      customerId: customerId || undefined,
                      phone: phoneOverride || undefined,
                      name: values["고객명"],
                    })
                  }
                >
                  불러오기
                </button>
              )}
            </div>
          )}

          {prepared && template && (
            <>
              <dl className="alimtalk-prepared">
                <dt>템플릿</dt>
                <dd>
                  {template.name}{" "}
                  <span className="alimtalk-muted">{template.code}</span>
                </dd>
                <dt>받는 사람</dt>
                <dd>
                  {prepared.recipientName ? `${prepared.recipientName} · ` : ""}
                  {phoneOverride || prepared.recipientPhone || "휴대폰 번호 없음"}
                  {prepared.fromLog ? (
                    <span className="alimtalk-muted" style={{ display: "block" }}>
                      주문·회원 정보가 없는 기록이라 처음 보냈던 번호로 보냅니다.
                    </span>
                  ) : null}
                </dd>
              </dl>

              <div className="alimtalk-send-dialog__section">
                <span className="alimtalk-send-dialog__label">
                  변수 (자동으로 채움, 고칠 수 있음)
                </span>
                {template.variables.map((name) => (
                  <label key={name} className="alimtalk-send-dialog__field">
                    <span>{name}</span>
                    <input
                      className="alimtalk-send-dialog__input"
                      maxLength={200}
                      value={values[name] ?? ""}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, [name]: e.target.value }))
                      }
                    />
                  </label>
                ))}
              </div>

              <div className="alimtalk-send-dialog__section">
                <span className="alimtalk-send-dialog__label">보낼 내용 미리보기</span>
                <Preview content={template.content} values={values} />
                <p className="alimtalk-muted" style={{ margin: "6px 0 0", fontSize: "0.75rem" }}>
                  버튼: {template.buttons.join(", ")}
                </p>
              </div>
            </>
          )}

          {error && <p className="alimtalk-send-dialog__error">{error}</p>}
          {result && (
            <p
              className={
                result.sent
                  ? "alimtalk-send-dialog__ok"
                  : "alimtalk-send-dialog__error"
              }
              role="status"
            >
              {result.sent
                ? "발송을 요청했습니다. 도착 결과는 1분쯤 뒤 로그에 나옵니다."
                : `보내지 않았습니다: ${result.skipped ?? result.error ?? result.message ?? "알 수 없는 이유"}`}
            </p>
          )}
        </div>

        <div className="alimtalk-send-dialog__foot">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={pending}
            onClick={onClose}
          >
            닫기
          </button>
          <button
            type="button"
            className="btn btn-dark"
            disabled={
              pending ||
              !prepared ||
              missing.length > 0 ||
              !canSendPhone ||
              Boolean(result?.sent)
            }
            onClick={() => void send()}
          >
            {pending
              ? "보내는 중…"
              : result?.sent
                ? "보냄"
                : resend
                  ? "다시 보내기"
                  : "보내기"}
          </button>
        </div>
      </div>
    </div>
  );
}
