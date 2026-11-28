"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ProductDetailEditor } from "@/components/admin/ProductDetailEditor";
import { extractFirstImageSrc } from "@/lib/banner";

export type BannerFormValues = {
  alt: string;
  html: string;
  css: string;
  linkHref: string;
  active: boolean;
};

type Props = {
  mode: "create" | "edit";
  bannerId?: string;
  initial: BannerFormValues;
};

export function BannerForm({ mode, bannerId, initial }: Props) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  function setField<K extends keyof BannerFormValues>(key: K, value: BannerFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      if (!values.html.trim()) {
        throw new Error("HTML을 입력해 주세요. 이미지만 쓰려면 업로드 후 HTML에 넣으면 됩니다.");
      }

      const payload = {
        slot: "home_intro",
        imageUrl: extractFirstImageSrc(values.html),
        alt: values.alt.trim(),
        html: values.html,
        css: values.css,
        linkHref: values.linkHref.trim() || null,
        active: values.active,
      };

      const res =
        mode === "create"
          ? await fetch("/api/admin/banners", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            })
          : await fetch(`/api/admin/banners/${bannerId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");

      setMsg("저장되었습니다.");
      router.push("/admin/banners");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "저장 실패");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!bannerId) return;
    if (!window.confirm("이 배너를 삭제할까요?")) return;
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch(`/api/admin/banners/${bannerId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "삭제 실패");
      router.push("/admin/banners");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "삭제 실패");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="admin-product-form" style={{ marginTop: "1.25rem" }}>
      <div className="form-field" style={{ maxWidth: 560 }}>
        <label htmlFor="banner-alt">배너 이름 (선택)</label>
        <input
          id="banner-alt"
          type="text"
          value={values.alt}
          onChange={(e) => setField("alt", e.target.value)}
          placeholder="홈 intro"
        />
      </div>

      <ProductDetailEditor
        html={values.html}
        css={values.css}
        onHtmlChange={(html) => setField("html", html)}
        onCssChange={(css) => setField("css", css)}
        productName={values.alt || "홈 intro 배너"}
        title="배너 (HTML / CSS)"
        hint={
          <>
            상품 상세와 같습니다. 이미지를 올리면 HTML에 넣고, 레이아웃은 CSS로 잡으면 됩니다.
            다국어는 <code>data-locale=&quot;ko|en|zh|ja&quot;</code> 블록으로 구분하세요.
          </>
        }
        uploadFolder="banners"
        promptKind="banner"
      />

      <div className="form-field" style={{ maxWidth: 560 }}>
        <label htmlFor="banner-link">영역 전체 클릭 시 이동 (선택)</label>
        <input
          id="banner-link"
          type="text"
          value={values.linkHref}
          onChange={(e) => setField("linkHref", e.target.value)}
          placeholder="/shop"
        />
        <p style={{ marginTop: 6, fontSize: "0.8rem", color: "#6b6560" }}>
          내부 링크는 HTML에 넣는 편이 낫습니다. 여기 값이 있으면 intro 영역 전체를 감쌉니다.
        </p>
      </div>

      <div className="form-field" style={{ maxWidth: 560 }}>
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            checked={values.active}
            onChange={(e) => setField("active", e.target.checked)}
          />
          홈에 노출
        </label>
        <p style={{ marginTop: 6, fontSize: "0.8rem", color: "#6b6560" }}>
          노출로 저장하면 같은 슬롯의 다른 배너 노출은 해제됩니다. 활성 배너가 없으면 기본 러니
          아트가 보입니다.
        </p>
      </div>

      <div className="admin-product-form__footer">
        <div className="admin-product-form__footer-inner">
          <button type="submit" className="btn btn-dark admin-product-form__footer-btn" disabled={saving}>
            {saving ? "저장 중…" : "저장"}
          </button>
          <Link href="/admin/banners" className="btn btn-ghost">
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
        {msg ? (
          <p className="admin-product-form__footer-msg is-ok">{msg}</p>
        ) : null}
      </div>
    </form>
  );
}
