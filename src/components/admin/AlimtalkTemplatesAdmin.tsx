"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SIGNUP_TEMPLATE } from "@/lib/alimtalk";

type InspStatus = "REG" | "REQ" | "APR" | "REJ" | string;

type TemplateButton = {
  name: string;
  linkType: string;
  linkMo: string;
  linkPc: string;
};

type AlimTemplate = {
  code: string;
  name: string;
  content: string;
  status: string;
  inspStatus: InspStatus;
  createdAt: string;
  comments: unknown[];
  buttons: TemplateButton[];
  shared: boolean;
  editable: boolean;
  deletable: boolean;
  requestable: boolean;
};

type Draft = {
  mode: "add" | "modify";
  code: string;
  name: string;
  content: string;
  buttons: TemplateButton[];
};

const INSP_LABEL: Record<string, string> = {
  REG: "등록 (검수 전)",
  REQ: "검수 중",
  APR: "승인",
  REJ: "반려",
};

const BUTTON_TYPES = [
  { value: "WL", label: "웹링크" },
  { value: "AC", label: "채널 추가" },
  { value: "DS", label: "배송 조회" },
  { value: "MD", label: "메시지 전달" },
  { value: "BK", label: "봇 키워드" },
];

const emptyButton = (): TemplateButton => ({
  name: "",
  linkType: "WL",
  linkMo: "https://",
  linkPc: "",
});

function variablesOf(text: string) {
  return Array.from(new Set(text.match(/#\{[^}]+\}/g) ?? []));
}

function commentText(comment: unknown) {
  if (typeof comment === "string") return comment;
  if (comment && typeof comment === "object") {
    const c = comment as Record<string, unknown>;
    return String(c.content ?? c.comment ?? c.message ?? JSON.stringify(c));
  }
  return String(comment);
}

export function AlimtalkTemplatesAdmin({
  initialConnected = false,
}: {
  initialConnected?: boolean;
}) {
  const [templates, setTemplates] = useState<AlimTemplate[] | null>(null);
  const [connected, setConnected] = useState(initialConnected);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [viewing, setViewing] = useState<AlimTemplate | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<AlimTemplate | null>(null);

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const res = await fetch("/api/admin/aligo/templates");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "템플릿을 불러오지 못했습니다.");
      setTemplates(data.templates || []);
      setConnected(Boolean(data.connected));
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "템플릿을 불러오지 못했습니다.");
      setTemplates([]);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return templates ?? [];
    return (templates ?? []).filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.content.toLowerCase().includes(q),
    );
  }, [templates, query]);

  async function saveDraft() {
    if (!draft) return;
    setPending(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/admin/aligo/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: draft.mode,
          code: draft.code || undefined,
          name: draft.name,
          content: draft.content,
          buttons: draft.buttons,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");
      setNotice(String(data.message || "저장했습니다."));
      setDraft(null);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "저장 실패");
    } finally {
      setPending(false);
    }
  }

  async function requestReview(t: AlimTemplate) {
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/admin/aligo/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", code: t.code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "검수 요청 실패");
      setNotice(String(data.message || "검수를 요청했습니다."));
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "검수 요청 실패");
    } finally {
      setPending(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/admin/aligo/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", code: deleteTarget.code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "삭제 실패");
      setNotice(String(data.message || "삭제했습니다."));
      setDeleteTarget(null);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "삭제 실패");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="alimtalk-templates">
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/admin/kakao" style={{ fontSize: "0.9rem" }}>
          ← 카카오톡
        </Link>
      </p>
      <div className="alimtalk-admin__head">
        <div>
          <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
            알림톡 템플릿
          </h1>
          <p className="section-text" style={{ marginBottom: 0 }}>
            알리고에 등록된 템플릿을 관리합니다. 발송 본문은 알리고 등록 문구와 글자 단위로
            일치해야 합니다.
          </p>
        </div>
        {connected && (
          <button
            type="button"
            className="btn btn-dark"
            onClick={() =>
              setDraft({
                mode: "add",
                code: "",
                name: "",
                content: SIGNUP_TEMPLATE.content,
                buttons: [{ name: "채널 추가", linkType: "AC", linkMo: "", linkPc: "" }],
              })
            }
          >
            새 템플릿
          </button>
        )}
      </div>

      <div
        className={`alimtalk-admin__banner ${connected ? "is-ok" : ""}`}
        role="status"
      >
        {connected
          ? "알리고 연결됨 — 목록·등록·검수 요청이 가능합니다."
          : "알리고 미연결 — 로컬 회원가입 초안만 표시합니다. API 키를 넣으면 실제 템플릿이 보입니다."}
      </div>

      <div className="alimtalk-templates__toolbar">
        <input
          type="search"
          placeholder="이름·코드·본문 검색"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="alimtalk-send-dialog__input"
          style={{ maxWidth: 280 }}
        />
        <button type="button" className="btn btn-ghost" onClick={() => void load()}>
          새로고침
        </button>
      </div>

      {loadError && <p className="alimtalk-send-dialog__error">{loadError}</p>}
      {error && <p className="alimtalk-send-dialog__error">{error}</p>}
      {notice && <p className="alimtalk-send-dialog__ok">{notice}</p>}

      {templates === null ? (
        <p className="section-text">불러오는 중…</p>
      ) : (
        <ul className="alimtalk-template-list">
          {filtered.map((t) => (
            <li key={t.code} className="alimtalk-template-card">
              <div className="alimtalk-template-card__top">
                <span className="alimtalk-status is-pending">
                  {INSP_LABEL[t.inspStatus] || t.inspStatus || "상태 없음"}
                </span>
                {t.shared && <span className="alimtalk-manual">공유</span>}
                <span className="alimtalk-muted" style={{ fontSize: "0.75rem" }}>
                  {t.code}
                </span>
              </div>
              <h2>{t.name}</h2>
              <p className="alimtalk-muted" style={{ fontSize: "0.8rem", margin: "4px 0 0" }}>
                변수: {variablesOf(t.content).join(", ") || "없음"}
              </p>
              <pre className="alimtalk-template-card__body">{t.content}</pre>
              <div className="alimtalk-kakao-preview" aria-hidden>
                <div className="alimtalk-kakao-preview__bar">알림톡 도착</div>
                <div className="alimtalk-kakao-preview__bubble">{t.content}</div>
              </div>
              <div className="alimtalk-template-card__actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setViewing(t)}
                >
                  상세
                </button>
                {t.editable && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() =>
                      setDraft({
                        mode: "modify",
                        code: t.code,
                        name: t.name,
                        content: t.content,
                        buttons: t.buttons.length
                          ? t.buttons
                          : [emptyButton()],
                      })
                    }
                  >
                    수정
                  </button>
                )}
                {t.requestable && (
                  <button
                    type="button"
                    className="btn btn-dark"
                    disabled={pending}
                    onClick={() => void requestReview(t)}
                  >
                    검수 요청
                  </button>
                )}
                {t.deletable && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setDeleteTarget(t)}
                  >
                    삭제
                  </button>
                )}
              </div>
              {t.comments?.length > 0 && (
                <ul className="alimtalk-template-comments">
                  {t.comments.map((c, i) => (
                    <li key={i}>{commentText(c)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="alimtalk-log-empty">표시할 템플릿이 없습니다.</li>
          )}
        </ul>
      )}

      {draft && (
        <div
          className="admin-crop-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => !pending && setDraft(null)}
        >
          <div
            className="admin-crop-modal alimtalk-send-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="alimtalk-send-dialog__head">
              <h2>{draft.mode === "add" ? "템플릿 등록" : "템플릿 수정"}</h2>
            </div>
            <div className="alimtalk-send-dialog__body">
              <label className="alimtalk-send-dialog__field">
                <span>이름</span>
                <input
                  className="alimtalk-send-dialog__input"
                  value={draft.name}
                  maxLength={30}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              </label>
              <label className="alimtalk-send-dialog__field">
                <span>본문</span>
                <textarea
                  className="alimtalk-send-dialog__input"
                  rows={10}
                  value={draft.content}
                  maxLength={1000}
                  onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                />
              </label>
              <div className="alimtalk-send-dialog__section">
                <span className="alimtalk-send-dialog__label">버튼</span>
                {draft.buttons.map((b, i) => (
                  <div key={i} className="alimtalk-button-row">
                    <input
                      className="alimtalk-send-dialog__input"
                      placeholder="버튼명"
                      value={b.name}
                      onChange={(e) => {
                        const buttons = [...draft.buttons];
                        buttons[i] = { ...b, name: e.target.value };
                        setDraft({ ...draft, buttons });
                      }}
                    />
                    <select
                      className="alimtalk-send-dialog__input"
                      value={b.linkType}
                      onChange={(e) => {
                        const buttons = [...draft.buttons];
                        buttons[i] = { ...b, linkType: e.target.value };
                        setDraft({ ...draft, buttons });
                      }}
                    >
                      {BUTTON_TYPES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {b.linkType === "WL" && (
                      <input
                        className="alimtalk-send-dialog__input"
                        placeholder="https://"
                        value={b.linkMo}
                        onChange={(e) => {
                          const buttons = [...draft.buttons];
                          buttons[i] = { ...b, linkMo: e.target.value };
                          setDraft({ ...draft, buttons });
                        }}
                      />
                    )}
                  </div>
                ))}
                {draft.buttons.length < 5 && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        buttons: [...draft.buttons, emptyButton()],
                      })
                    }
                  >
                    버튼 추가
                  </button>
                )}
              </div>
              {error && <p className="alimtalk-send-dialog__error">{error}</p>}
            </div>
            <div className="alimtalk-send-dialog__foot">
              <button
                type="button"
                className="btn btn-ghost"
                disabled={pending}
                onClick={() => setDraft(null)}
              >
                취소
              </button>
              <button
                type="button"
                className="btn btn-dark"
                disabled={pending}
                onClick={() => void saveDraft()}
              >
                {pending ? "저장 중…" : "저장"}
              </button>
            </div>
          </div>
        </div>
      )}

      {viewing && (
        <div
          className="admin-crop-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setViewing(null)}
        >
          <div
            className="admin-crop-modal alimtalk-send-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="alimtalk-send-dialog__head">
              <h2>{viewing.name}</h2>
              <p>{viewing.code}</p>
            </div>
            <div className="alimtalk-send-dialog__body">
              <pre className="alimtalk-template-card__body">{viewing.content}</pre>
            </div>
            <div className="alimtalk-send-dialog__foot">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setViewing(null)}
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="admin-crop-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => !pending && setDeleteTarget(null)}
        >
          <div
            className="admin-crop-modal"
            style={{ maxWidth: 400, padding: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ margin: "0 0 8px", fontSize: "1.1rem" }}>템플릿 삭제</h2>
            <p style={{ margin: "0 0 16px", fontSize: "0.9rem" }}>
              {deleteTarget.name} ({deleteTarget.code}) 을(를) 삭제할까요?
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                className="btn btn-dark"
                disabled={pending}
                onClick={() => void confirmDelete()}
              >
                삭제
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                disabled={pending}
                onClick={() => setDeleteTarget(null)}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
