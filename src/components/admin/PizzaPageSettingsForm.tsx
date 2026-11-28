"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LocalizedFields } from "@/components/admin/LocalizedFields";
import { ProductImageField } from "@/components/admin/ProductImageField";
import { VideoUploadField } from "@/components/admin/VideoUploadField";
import { stringifyLocalizedMap, type LocalizedMap } from "@/lib/i18n";

export type PizzaPageSettingsFormValues = {
  title: string;
  titleI18n: LocalizedMap;
  lead: string;
  leadI18n: LocalizedMap;
  menuTitle: string;
  menuTitleI18n: LocalizedMap;
  menuNote: string;
  menuNoteI18n: LocalizedMap;
  sauceTitle: string;
  sauceTitleI18n: LocalizedMap;
  sauceNote: string;
  sauceNoteI18n: LocalizedMap;
  sauceImage1: string;
  sauceImage2: string;
  teaserTitle: string;
  teaserTitleI18n: LocalizedMap;
  teaserVideoUrl: string;
  teaserPosterUrl: string;
  teaserCaption: string;
  pkgNo: string;
  pkgNoI18n: LocalizedMap;
  pkgTitle: string;
  pkgBody: string;
  pkgBodyI18n: LocalizedMap;
  storeNo: string;
  storeNoI18n: LocalizedMap;
  storeTitle: string;
  storeTitleI18n: LocalizedMap;
  storeBody: string;
  storeBodyI18n: LocalizedMap;
  storeCta: string;
  storeCtaI18n: LocalizedMap;
  storeCtaHref: string;
};

type Props = {
  initial: PizzaPageSettingsFormValues;
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section
      style={{
        marginBottom: "1.75rem",
        padding: "16px 16px 4px",
        border: "1px solid var(--line, #e5e1db)",
        borderRadius: 8,
        background: "var(--paper, #fff)",
      }}
    >
      <h2 style={{ margin: "0 0 1rem", fontSize: "1.05rem" }}>{title}</h2>
      {children}
    </section>
  );
}

export function PizzaPageSettingsForm({ initial }: Props) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  function setField<K extends keyof PizzaPageSettingsFormValues>(
    key: K,
    value: PizzaPageSettingsFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const payload = {
        title: values.title.trim(),
        titleI18n: stringifyLocalizedMap(values.titleI18n),
        lead: values.lead.trim(),
        leadI18n: stringifyLocalizedMap(values.leadI18n),
        menuTitle: values.menuTitle.trim(),
        menuTitleI18n: stringifyLocalizedMap(values.menuTitleI18n),
        menuNote: values.menuNote.trim(),
        menuNoteI18n: stringifyLocalizedMap(values.menuNoteI18n),
        sauceTitle: values.sauceTitle.trim(),
        sauceTitleI18n: stringifyLocalizedMap(values.sauceTitleI18n),
        sauceNote: values.sauceNote.trim(),
        sauceNoteI18n: stringifyLocalizedMap(values.sauceNoteI18n),
        sauceImage1: values.sauceImage1.trim(),
        sauceImage2: values.sauceImage2.trim(),
        teaserTitle: values.teaserTitle.trim(),
        teaserTitleI18n: stringifyLocalizedMap(values.teaserTitleI18n),
        teaserVideoUrl: values.teaserVideoUrl.trim(),
        teaserPosterUrl: values.teaserPosterUrl.trim(),
        teaserCaption: values.teaserCaption.trim(),
        pkgNo: values.pkgNo.trim(),
        pkgNoI18n: stringifyLocalizedMap(values.pkgNoI18n),
        pkgTitle: values.pkgTitle.trim(),
        pkgBody: values.pkgBody.trim(),
        pkgBodyI18n: stringifyLocalizedMap(values.pkgBodyI18n),
        storeNo: values.storeNo.trim(),
        storeNoI18n: stringifyLocalizedMap(values.storeNoI18n),
        storeTitle: values.storeTitle.trim(),
        storeTitleI18n: stringifyLocalizedMap(values.storeTitleI18n),
        storeBody: values.storeBody.trim(),
        storeBodyI18n: stringifyLocalizedMap(values.storeBodyI18n),
        storeCta: values.storeCta.trim(),
        storeCtaI18n: stringifyLocalizedMap(values.storeCtaI18n),
        storeCtaHref: values.storeCtaHref.trim(),
      };

      const res = await fetch("/api/admin/pizza-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");

      setMsg("저장되었습니다.");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "저장 실패");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="admin-product-form" style={{ marginTop: "1.25rem" }}>
      <Section title="상단 헤더">
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-page-title">제목 (한국어)</label>
          <input
            id="pizza-page-title"
            value={values.title}
            onChange={(e) => setField("title", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-page-title"
          label="제목"
          values={values.titleI18n}
          onChange={(next) => setField("titleI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-page-lead">리드 (한국어)</label>
          <textarea
            id="pizza-page-lead"
            rows={2}
            value={values.lead}
            onChange={(e) => setField("lead", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-page-lead"
          label="리드"
          multiline
          rows={2}
          values={values.leadI18n}
          onChange={(next) => setField("leadI18n", next)}
        />
      </Section>

      <Section title="메뉴 섹션">
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-menu-title">메뉴 제목 (한국어)</label>
          <input
            id="pizza-menu-title"
            value={values.menuTitle}
            onChange={(e) => setField("menuTitle", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-menu-title"
          label="메뉴 제목"
          values={values.menuTitleI18n}
          onChange={(next) => setField("menuTitleI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-menu-note">메뉴 안내 문구 (한국어)</label>
          <textarea
            id="pizza-menu-note"
            rows={3}
            value={values.menuNote}
            onChange={(e) => setField("menuNote", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-menu-note"
          label="메뉴 안내"
          multiline
          rows={2}
          values={values.menuNoteI18n}
          onChange={(next) => setField("menuNoteI18n", next)}
        />
      </Section>

      <Section title="소스 섹션">
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-sauce-title">소스 제목 (한국어)</label>
          <input
            id="pizza-sauce-title"
            value={values.sauceTitle}
            onChange={(e) => setField("sauceTitle", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-sauce-title"
          label="소스 제목"
          values={values.sauceTitleI18n}
          onChange={(next) => setField("sauceTitleI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-sauce-note">소스 설명 (한국어)</label>
          <textarea
            id="pizza-sauce-note"
            rows={3}
            value={values.sauceNote}
            onChange={(e) => setField("sauceNote", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-sauce-note"
          label="소스 설명"
          multiline
          rows={2}
          values={values.sauceNoteI18n}
          onChange={(next) => setField("sauceNoteI18n", next)}
        />
        <ProductImageField
          title="소스 이미지 1 (왼쪽)"
          folder="pizza"
          maxImages={1}
          images={values.sauceImage1 ? [values.sauceImage1] : []}
          onChange={(imgs) => setField("sauceImage1", imgs[0] ?? "")}
        />
        <ProductImageField
          title="소스 이미지 2 (오른쪽)"
          folder="pizza"
          maxImages={1}
          images={values.sauceImage2 ? [values.sauceImage2] : []}
          onChange={(imgs) => setField("sauceImage2", imgs[0] ?? "")}
        />
      </Section>

      <Section title="티저 필름">
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-teaser-title">섹션 제목 (한국어)</label>
          <input
            id="pizza-teaser-title"
            value={values.teaserTitle}
            onChange={(e) => setField("teaserTitle", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-teaser-title"
          label="섹션 제목"
          values={values.teaserTitleI18n}
          onChange={(next) => setField("teaserTitleI18n", next)}
        />
        <VideoUploadField
          label="영상 URL / 업로드"
          value={values.teaserVideoUrl}
          onChange={(url) => setField("teaserVideoUrl", url)}
        />
        <ProductImageField
          title="포스터 이미지"
          folder="pizza"
          maxImages={1}
          images={values.teaserPosterUrl ? [values.teaserPosterUrl] : []}
          onChange={(imgs) => setField("teaserPosterUrl", imgs[0] ?? "")}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-teaser-caption">캡션</label>
          <input
            id="pizza-teaser-caption"
            value={values.teaserCaption}
            onChange={(e) => setField("teaserCaption", e.target.value)}
            placeholder="THE SECRET IS SERVED."
          />
        </div>
      </Section>

      <Section title="패키지">
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-pkg-no">번호 라벨 (한국어)</label>
          <input
            id="pizza-pkg-no"
            value={values.pkgNo}
            onChange={(e) => setField("pkgNo", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-pkg-no"
          label="번호 라벨"
          values={values.pkgNoI18n}
          onChange={(next) => setField("pkgNoI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-pkg-title">제목</label>
          <input
            id="pizza-pkg-title"
            value={values.pkgTitle}
            onChange={(e) => setField("pkgTitle", e.target.value)}
          />
        </div>
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-pkg-body">본문 (한국어)</label>
          <textarea
            id="pizza-pkg-body"
            rows={3}
            value={values.pkgBody}
            onChange={(e) => setField("pkgBody", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-pkg-body"
          label="본문"
          multiline
          rows={2}
          values={values.pkgBodyI18n}
          onChange={(next) => setField("pkgBodyI18n", next)}
        />
      </Section>

      <Section title="매장 안내">
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-store-no">번호 라벨 (한국어)</label>
          <input
            id="pizza-store-no"
            value={values.storeNo}
            onChange={(e) => setField("storeNo", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-store-no"
          label="번호 라벨"
          values={values.storeNoI18n}
          onChange={(next) => setField("storeNoI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-store-title">제목 (한국어)</label>
          <input
            id="pizza-store-title"
            value={values.storeTitle}
            onChange={(e) => setField("storeTitle", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-store-title"
          label="제목"
          values={values.storeTitleI18n}
          onChange={(next) => setField("storeTitleI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-store-body">본문 (한국어)</label>
          <textarea
            id="pizza-store-body"
            rows={3}
            value={values.storeBody}
            onChange={(e) => setField("storeBody", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-store-body"
          label="본문"
          multiline
          rows={2}
          values={values.storeBodyI18n}
          onChange={(next) => setField("storeBodyI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-store-cta">CTA 문구 (한국어)</label>
          <input
            id="pizza-store-cta"
            value={values.storeCta}
            onChange={(e) => setField("storeCta", e.target.value)}
          />
        </div>
        <LocalizedFields
          idPrefix="pizza-store-cta"
          label="CTA 문구"
          values={values.storeCtaI18n}
          onChange={(next) => setField("storeCtaI18n", next)}
        />
        <div className="form-field" style={{ maxWidth: 560 }}>
          <label htmlFor="pizza-store-href">CTA 링크</label>
          <input
            id="pizza-store-href"
            value={values.storeCtaHref}
            onChange={(e) => setField("storeCtaHref", e.target.value)}
            placeholder="https://pf.kakao.com/..."
          />
        </div>
      </Section>

      <div className="admin-product-form__footer">
        <div className="admin-product-form__footer-inner">
          <button type="submit" className="btn btn-dark admin-product-form__footer-btn" disabled={saving}>
            {saving ? "저장 중…" : "페이지 설정 저장"}
          </button>
          <Link href="/admin/pizza" className="btn btn-ghost">
            목록
          </Link>
          <Link href="/pizza" className="btn btn-ghost" target="_blank">
            페이지 보기
          </Link>
        </div>
        {msg ? <p className="admin-product-form__footer-msg is-ok">{msg}</p> : null}
      </div>
    </form>
  );
}
