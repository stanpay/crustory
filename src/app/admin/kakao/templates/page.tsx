import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { SIGNUP_TEMPLATE } from "@/lib/alimtalk";

export default async function AdminKakaoTemplatesPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  return (
    <div>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/admin/kakao" style={{ fontSize: "0.9rem" }}>
          ← 카카오톡
        </Link>
      </p>
      <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
        알림톡 템플릿
      </h1>
      <p className="section-text">
        현재는 회원가입 템플릿만 준비되어 있습니다. 실제 카카오 비즈메시지 검수·연동은 이후
        단계에서 연결합니다.
      </p>

      <article
        className="alimtalk-template-card"
        style={{
          marginTop: "1.25rem",
          maxWidth: 480,
          border: "1px solid var(--line)",
          borderRadius: 12,
          padding: "1.1rem 1.15rem",
          background: "#fff",
        }}
      >
        <p style={{ margin: 0, fontSize: "0.75rem", color: "#6b6560" }}>
          코드 · {SIGNUP_TEMPLATE.code}
        </p>
        <h2 style={{ margin: "6px 0 0", fontSize: "1.15rem" }}>{SIGNUP_TEMPLATE.name}</h2>
        <p style={{ margin: "8px 0 0", fontSize: "0.9rem", color: "#6b6560" }}>
          {SIGNUP_TEMPLATE.description}
        </p>
        <p style={{ margin: "12px 0 0", fontSize: "0.8rem" }}>
          변수: {SIGNUP_TEMPLATE.variables.join(", ")}
        </p>
        <pre
          style={{
            marginTop: 14,
            padding: "14px 16px",
            background: "#f7f5f0",
            borderRadius: 8,
            whiteSpace: "pre-wrap",
            fontFamily: "inherit",
            fontSize: "0.9rem",
            lineHeight: 1.55,
          }}
        >
          {SIGNUP_TEMPLATE.sampleBody}
        </pre>
      </article>
    </div>
  );
}
