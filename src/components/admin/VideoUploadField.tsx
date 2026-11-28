"use client";

import { useRef, useState, type ChangeEvent } from "react";

type Props = {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: "pizza";
  accept?: string;
  hint?: string;
};

export function VideoUploadField({
  label,
  value,
  onChange,
  folder = "pizza",
  accept = "video/mp4,.mp4",
  hint = "mp4 · 최대 40MB",
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");

  async function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploading(true);
    setMsg("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      formData.append("kind", "video");

      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error((data as { error?: string }).error || "업로드 실패");
      const url = (data as { url?: string }).url;
      if (!url) throw new Error("업로드 응답에 URL이 없습니다.");
      onChange(url);
      setMsg("업로드됨 · 저장을 눌러 반영하세요.");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "업로드 실패");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="form-field" style={{ maxWidth: 560 }}>
      <label>{label}</label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/videos/example.mp4"
          style={{ flex: "1 1 220px" }}
        />
        <button
          type="button"
          className="btn btn-ghost"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? "업로드 중…" : "파일 업로드"}
        </button>
        {value ? (
          <button type="button" className="btn btn-ghost" onClick={() => onChange("")}>
            지우기
          </button>
        ) : null}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={onFileChange}
      />
      <p style={{ marginTop: 6, fontSize: "0.8rem", color: "#6b6560" }}>{hint}</p>
      {msg ? (
        <p
          style={{
            marginTop: 4,
            fontSize: "0.8rem",
            color: msg.includes("업로드됨") ? "#2f6b3a" : "#b45309",
          }}
        >
          {msg}
        </p>
      ) : null}
      {value?.endsWith(".mp4") || value.includes("video") ? (
        <video
          src={value}
          controls
          playsInline
          preload="metadata"
          style={{ marginTop: 10, width: "100%", maxWidth: 420, borderRadius: 6 }}
        />
      ) : null}
    </div>
  );
}
