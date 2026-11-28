"use client";

import {
  CONTENT_LOCALES,
  CONTENT_LOCALE_LABELS,
  type ContentLocale,
  type LocalizedMap,
} from "@/lib/i18n";

type Props = {
  idPrefix: string;
  label: string;
  hint?: string;
  multiline?: boolean;
  rows?: number;
  values: LocalizedMap;
  onChange: (next: LocalizedMap) => void;
  placeholder?: Partial<Record<ContentLocale, string>>;
};

export function LocalizedFields({
  idPrefix,
  label,
  hint,
  multiline = false,
  rows = 3,
  values,
  onChange,
  placeholder,
}: Props) {
  function setLocale(locale: ContentLocale, value: string) {
    onChange({ ...values, [locale]: value });
  }

  return (
    <fieldset
      style={{
        margin: "0 0 1rem",
        padding: "12px 14px",
        border: "1px solid var(--line, #ddd)",
        borderRadius: 6,
        background: "var(--paper-2, #faf9f7)",
      }}
    >
      <legend style={{ padding: "0 6px", fontSize: "0.85rem", fontWeight: 700 }}>
        {label} · 번역 (선택)
      </legend>
      {hint ? (
        <p style={{ margin: "0 0 10px", fontSize: "0.8rem", color: "#6b6560" }}>{hint}</p>
      ) : (
        <p style={{ margin: "0 0 10px", fontSize: "0.8rem", color: "#6b6560" }}>
          비워 두면 사이트에서 한국어 문구를 그대로 씁니다.
        </p>
      )}
      <div style={{ display: "grid", gap: 10 }}>
        {CONTENT_LOCALES.map((locale) => {
          const fieldId = `${idPrefix}-${locale}`;
          return (
            <div key={locale} className="form-field" style={{ marginBottom: 0 }}>
              <label htmlFor={fieldId}>{CONTENT_LOCALE_LABELS[locale]}</label>
              {multiline ? (
                <textarea
                  id={fieldId}
                  rows={rows}
                  value={values[locale] ?? ""}
                  placeholder={placeholder?.[locale]}
                  onChange={(e) => setLocale(locale, e.target.value)}
                />
              ) : (
                <input
                  id={fieldId}
                  value={values[locale] ?? ""}
                  placeholder={placeholder?.[locale]}
                  onChange={(e) => setLocale(locale, e.target.value)}
                />
              )}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
