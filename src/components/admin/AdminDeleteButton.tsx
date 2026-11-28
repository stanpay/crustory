"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { useRouter } from "next/navigation";

type Props = {
  endpoint: string;
  confirmMessage: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
};

export function AdminDeleteButton({
  endpoint,
  confirmMessage,
  label = "삭제",
  className = "btn btn-ghost",
  style,
}: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function onDelete(e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    if (!window.confirm(confirmMessage)) return;

    setBusy(true);
    setMsg("");
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error((data as { error?: string }).error || "삭제 실패");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "삭제 실패");
      setBusy(false);
    }
  }

  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
      <button
        type="button"
        className={className}
        disabled={busy}
        onClick={onDelete}
        style={{ color: "#c62828", ...style }}
      >
        {busy ? "삭제 중…" : label}
      </button>
      {msg ? (
        <span style={{ fontSize: "0.8rem", color: "#c62828", maxWidth: 220 }}>{msg}</span>
      ) : null}
    </span>
  );
}
