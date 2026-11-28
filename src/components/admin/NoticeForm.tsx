"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LocalizedFields } from "@/components/admin/LocalizedFields";
import { MarkdownInline } from "@/components/MarkdownInline";
import {
  CONTENT_LOCALES,
  CONTENT_LOCALE_LABELS,
  pickLocalized,
  stringifyLocalizedMap,
  type LocalizedMap,
} from "@/lib/i18n";

export type NoticeFormValues = {
  title: string;
  titleI18n: LocalizedMap;
  active: boolean;
};

type Props = {
  mode: "create" | "edit";
  noticeId?: string;
  initial: NoticeFormValues;
};

export function NoticeForm({ mode, noticeId, initial }: Props) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [previewLocale, setPreviewLocale] = useState<"ko" | "en" | "zh" | "ja">("ko");

  function setField<K extends keyof NoticeFormValues>(key: K, value: NoticeFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const title = values.title.trim();
      if (!title) {
        throw new Error("상단 공지 문구를 입력해 주세요.");
      }

      const payload = {
        title,
        titleI18n: stringifyLocalizedMap(values.titleI18n),
        active: values.active,
      };

      const res =
        mode === "create"
          ? await fetch("/api/admin/notices", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            })
          : await fetch(`/api/admin/notices/${noticeId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");

      setMsg("저장되었습니다.");
      router.push("/admin/notices");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "저장 실패");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!noticeId) return;
    if (!window.confirm("이 공지를 삭제할까요?")) return;
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch(`/api/admin/notices/${noticeId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "삭제 실패");
      router.push("/admin/notices");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "삭제 실패");
      setSaving(false);
    }
  }

  const previewTitle = pickLocalized(
    values.title.trim(),
    values.titleI18n,
    previewLocale,
  );

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 720, marginTop: "1.25rem" }}>
      <div className="form-field">
        <label htmlFor="notice-title">상단 공지 문구 (한국어)</label>
        <textarea
          id="notice-title"
          rows={4}
          value={values.title}
          onChange={(e) => setField("title", e.target.value)}
          required
          placeholder="러니 여행노트 예약판매 중 · [보러 가기](/shop?type=PREORDER)"
        />
        <p style={{ marginTop: 6, fontSize: "0.8rem", color: "#6b6560" }}>
          마크다운으로 작성합니다. 예: <code>**굵게**</code>,{" "}
          <code>[링크 문구](/shop)</code>
        </p>
      </div>

      <LocalizedFields
        idPrefix="notice-title-i18n"
        label="상단 공지"
        multiline
        rows={3}
        values={values.titleI18n}
        onChange={(titleI18n) => setField("titleI18n", titleI18n)}
        hint="언어별로 마크다운을 넣을 수 있습니다. 비워 두면 한국어 공지를 그대로 씁니다."
        placeholder={{
          en: "Pre-order open · [Shop now](/shop?type=PREORDER)",
          zh: "预售进行中 · [去看看](/shop?type=PREORDER)",
          ja: "予約販売中 · [見に行く](/shop?type=PREORDER)",
        }}
      />

      <div className="form-field">
        <label>미리보기</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6, marginBottom: 8 }}>
          {(
            [
              { code: "ko" as const, label: "한국어" },
              ...CONTENT_LOCALES.map((code) => ({
                code,
                label: CONTENT_LOCALE_LABELS[code],
              })),
            ] as const
          ).map((tab) => (
            <button
              key={tab.code}
              type="button"
              className="btn btn-ghost"
              onClick={() => setPreviewLocale(tab.code)}
              style={{
                minHeight: 32,
                height: 32,
                padding: "0 10px",
                fontSize: "0.8rem",
                fontWeight: previewLocale === tab.code ? 700 : 500,
                borderColor: previewLocale === tab.code ? "var(--ink)" : undefined,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="announce" style={{ borderRadius: 4 }}>
          {previewTitle ? (
            <MarkdownInline source={previewTitle} />
          ) : (
            <span style={{ opacity: 0.55 }}>공지 문구를 입력하면 여기에 표시됩니다.</span>
          )}
        </div>
      </div>

      <div className="form-field">
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            checked={values.active}
            onChange={(e) => setField("active", e.target.checked)}
          />
          상단에 노출
        </label>
        <p style={{ marginTop: 6, fontSize: "0.8rem", color: "#6b6560" }}>
          노출로 저장하면 다른 공지의 상단 노출은 자동으로 해제됩니다.
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "1.25rem" }}>
        <button type="submit" className="btn btn-dark" disabled={saving}>
          {saving ? "저장 중…" : "저장"}
        </button>
        <Link href="/admin/notices" className="btn btn-ghost">
          목록
        </Link>
        {mode === "edit" && (
          <button
            type="button"
            className="btn btn-ghost"
            disabled={saving}
            onClick={onDelete}
            style={{ color: "#c62828" }}
          >
            삭제
          </button>
        )}
      </div>
      {msg && (
        <p style={{ marginTop: 12, fontSize: "0.9rem", color: "#6b6560" }}>{msg}</p>
      )}
    </form>
  );
}
