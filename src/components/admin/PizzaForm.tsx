"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LocalizedFields } from "@/components/admin/LocalizedFields";
import { ProductImageField } from "@/components/admin/ProductImageField";
import {
  emptyLocalizedMap,
  stringifyLocalizedMap,
  type LocalizedMap,
} from "@/lib/i18n";

export type PizzaKindValue = "SIGNATURE" | "MENU";

export type PizzaFormValues = {
  kind: PizzaKindValue;
  name: string;
  nameI18n: LocalizedMap;
  meta: string;
  metaI18n: LocalizedMap;
  description: string;
  descriptionI18n: LocalizedMap;
  priceLabel: string;
  priceLabelI18n: LocalizedMap;
  imageUrl: string;
  published: boolean;
  sortOrder: number;
};

type Props = {
  mode: "create" | "edit";
  pizzaId?: string;
  initial: PizzaFormValues;
};

const KIND_LABEL: Record<PizzaKindValue, string> = {
  SIGNATURE: "시그니처",
  MENU: "메뉴",
};

export function PizzaForm({ mode, pizzaId, initial }: Props) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  function setField<K extends keyof PizzaFormValues>(key: K, value: PizzaFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const name = values.name.trim();
      if (!name) throw new Error("이름을 입력해 주세요.");
      if (values.kind === "SIGNATURE" && !values.imageUrl.trim()) {
        throw new Error("시그니처는 이미지를 올려 주세요.");
      }

      const payload = {
        kind: values.kind,
        name,
        nameI18n: stringifyLocalizedMap(values.nameI18n),
        meta: values.meta.trim(),
        metaI18n: stringifyLocalizedMap(values.metaI18n),
        description: values.description.trim(),
        descriptionI18n: stringifyLocalizedMap(values.descriptionI18n),
        priceLabel: values.priceLabel.trim(),
        priceLabelI18n: stringifyLocalizedMap(values.priceLabelI18n),
        imageUrl: values.imageUrl.trim(),
        published: values.published,
        sortOrder: Number.isFinite(values.sortOrder) ? values.sortOrder : 0,
      };

      const res =
        mode === "create"
          ? await fetch("/api/admin/pizzas", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            })
          : await fetch(`/api/admin/pizzas/${pizzaId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");

      setMsg("저장되었습니다.");
      router.push("/admin/pizza");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "저장 실패");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!pizzaId) return;
    if (!window.confirm(`「${values.name || "이 항목"}」을 삭제할까요?`)) return;
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch(`/api/admin/pizzas/${pizzaId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "삭제 실패");
      router.push("/admin/pizza");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "삭제 실패");
      setSaving(false);
    }
  }

  const isSignature = values.kind === "SIGNATURE";

  return (
    <form onSubmit={onSubmit} className="admin-product-form" style={{ marginTop: "1.25rem" }}>
      <div className="form-field" style={{ maxWidth: 560 }}>
        <label htmlFor="pizza-kind">구분</label>
        <select
          id="pizza-kind"
          value={values.kind}
          onChange={(e) => setField("kind", e.target.value as PizzaKindValue)}
        >
          <option value="SIGNATURE">{KIND_LABEL.SIGNATURE}</option>
          <option value="MENU">{KIND_LABEL.MENU}</option>
        </select>
        <p style={{ marginTop: 6, fontSize: "0.8rem", color: "#6b6560" }}>
          시그니처는 상단 타일(이미지 필수), 메뉴는 가격 목록에 표시됩니다.
        </p>
      </div>

      <div className="form-field" style={{ maxWidth: 560 }}>
        <label htmlFor="pizza-name">이름 (한국어)</label>
        <input
          id="pizza-name"
          type="text"
          value={values.name}
          onChange={(e) => setField("name", e.target.value)}
          required
          placeholder="대정 마농 흑돼지 피자"
        />
      </div>
      <LocalizedFields
        idPrefix="pizza-name"
        label="이름"
        values={values.nameI18n}
        onChange={(next) => setField("nameI18n", next)}
      />

      {isSignature ? (
        <>
          <div className="form-field" style={{ maxWidth: 560 }}>
            <label htmlFor="pizza-meta">상단 라벨 (한국어)</label>
            <input
              id="pizza-meta"
              type="text"
              value={values.meta}
              onChange={(e) => setField("meta", e.target.value)}
              placeholder="Signature · 12,900원"
            />
          </div>
          <LocalizedFields
            idPrefix="pizza-meta"
            label="상단 라벨"
            values={values.metaI18n}
            onChange={(next) => setField("metaI18n", next)}
          />
        </>
      ) : (
        <>
          <div className="form-field" style={{ maxWidth: 560 }}>
            <label htmlFor="pizza-price">가격 표기 (한국어)</label>
            <input
              id="pizza-price"
              type="text"
              value={values.priceLabel}
              onChange={(e) => setField("priceLabel", e.target.value)}
              placeholder="12,900원"
            />
            <p style={{ marginTop: 6, fontSize: "0.8rem", color: "#6b6560" }}>
              비워 두면 가격 없이 이름·설명만 표시됩니다.
            </p>
          </div>
          <LocalizedFields
            idPrefix="pizza-price"
            label="가격 표기"
            values={values.priceLabelI18n}
            onChange={(next) => setField("priceLabelI18n", next)}
          />
        </>
      )}

      <div className="form-field" style={{ maxWidth: 560 }}>
        <label htmlFor="pizza-desc">설명 (한국어)</label>
        <textarea
          id="pizza-desc"
          rows={3}
          value={values.description}
          onChange={(e) => setField("description", e.target.value)}
          placeholder="제주 흑돼지와 대정 마농"
        />
      </div>
      <LocalizedFields
        idPrefix="pizza-desc"
        label="설명"
        multiline
        rows={2}
        values={values.descriptionI18n}
        onChange={(next) => setField("descriptionI18n", next)}
      />

      <ProductImageField
        title={isSignature ? "시그니처 이미지" : "이미지 (선택)"}
        folder="pizza"
        maxImages={1}
        images={values.imageUrl ? [values.imageUrl] : []}
        onChange={(imgs) => setField("imageUrl", imgs[0] ?? "")}
      />

      <div
        style={{
          display: "grid",
          gap: 12,
          maxWidth: 560,
          gridTemplateColumns: "1fr 1fr",
          marginBottom: "1rem",
        }}
      >
        <div className="form-field" style={{ marginBottom: 0 }}>
          <label htmlFor="pizza-sort">정렬 순서</label>
          <input
            id="pizza-sort"
            type="number"
            value={values.sortOrder}
            onChange={(e) => setField("sortOrder", Number(e.target.value) || 0)}
          />
        </div>
        <div className="form-field" style={{ marginBottom: 0 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 28 }}>
            <input
              type="checkbox"
              checked={values.published}
              onChange={(e) => setField("published", e.target.checked)}
            />
            피자 페이지에 노출
          </label>
        </div>
      </div>

      <div className="admin-product-form__footer">
        <div className="admin-product-form__footer-inner">
          <button type="submit" className="btn btn-dark admin-product-form__footer-btn" disabled={saving}>
            {saving ? "저장 중…" : "저장"}
          </button>
          <Link href="/admin/pizza" className="btn btn-ghost">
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
        {msg ? <p className="admin-product-form__footer-msg is-ok">{msg}</p> : null}
      </div>
    </form>
  );
}

export function emptyPizzaForm(kind: PizzaKindValue = "SIGNATURE"): PizzaFormValues {
  return {
    kind,
    name: "",
    nameI18n: emptyLocalizedMap(),
    meta: "",
    metaI18n: emptyLocalizedMap(),
    description: "",
    descriptionI18n: emptyLocalizedMap(),
    priceLabel: "",
    priceLabelI18n: emptyLocalizedMap(),
    imageUrl: "",
    published: true,
    sortOrder: 0,
  };
}
