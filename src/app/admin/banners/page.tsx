import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const SLOT_LABEL: Record<string, string> = {
  home_intro: "홈 intro",
};

export default async function AdminBannersPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const banners = await prisma.banner.findMany({
    orderBy: [{ slot: "asc" }, { updatedAt: "desc" }],
  });

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "0.75rem",
          alignItems: "flex-end",
        }}
      >
        <div>
          <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
            배너
          </h1>
          <p className="section-text">
            홈 intro를 상품 상세처럼 HTML/CSS로 구성합니다. 이미지는 올려서 HTML에 배치하면
            됩니다.
          </p>
        </div>
        <Link href="/admin/banners/new" className="btn btn-dark">
          배너 추가
        </Link>
      </div>

      <div className="admin-banner-grid" style={{ marginTop: "1.25rem" }}>
        {banners.map((b) => (
          <article key={b.id} className="admin-banner-card">
            <div className="admin-banner-card__art">
              {b.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.imageUrl} alt={b.alt || "배너"} />
              ) : (
                <div className="admin-banner-card__html-preview">
                  <span>HTML / CSS</span>
                </div>
              )}
            </div>
            <div className="admin-banner-card__meta">
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <span className={`status-pill ${b.active ? "PAID" : "PENDING"}`}>
                  {b.active ? "노출" : "숨김"}
                </span>
                <span style={{ fontSize: "0.85rem", color: "#6b6560" }}>
                  {SLOT_LABEL[b.slot] || b.slot}
                  {b.alt ? ` · ${b.alt}` : ""}
                </span>
              </div>
              <p style={{ margin: "6px 0 0", fontSize: "0.8rem", color: "#6b6560" }}>
                {b.updatedAt.toLocaleString("ko-KR")}
              </p>
              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <Link
                  href={`/admin/banners/${b.id}/edit`}
                  className="btn btn-ghost"
                  style={{ display: "inline-flex" }}
                >
                  수정
                </Link>
                <AdminDeleteButton
                  endpoint={`/api/admin/banners/${b.id}`}
                  confirmMessage={`「${b.alt || SLOT_LABEL[b.slot] || "배너"}」를 삭제할까요?`}
                />
              </div>
            </div>
          </article>
        ))}
        {banners.length === 0 && (
          <p className="section-text" style={{ margin: 0 }}>
            등록된 배너가 없습니다. 배너를 추가하면 홈 intro에 표시됩니다.
          </p>
        )}
      </div>
    </div>
  );
}
