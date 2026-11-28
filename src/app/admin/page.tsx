import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type DashboardRow = {
  productCount: number;
  pizzaCount: number;
  memberCount: number;
  bannerCount: number;
  noticeCount: number;
};

export default async function AdminDashboardPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const [row] = await prisma.$queryRaw<DashboardRow[]>`
    SELECT
      (SELECT COUNT(*)::int FROM "Product") AS "productCount",
      (SELECT COUNT(*)::int FROM "PizzaItem") AS "pizzaCount",
      (SELECT COUNT(*)::int FROM "Customer") AS "memberCount",
      (SELECT COUNT(*)::int FROM "Banner") AS "bannerCount",
      (SELECT COUNT(*)::int FROM "Notice") AS "noticeCount"
  `;

  const productCount = row?.productCount ?? 0;
  const pizzaCount = row?.pizzaCount ?? 0;
  const memberCount = row?.memberCount ?? 0;
  const bannerCount = row?.bannerCount ?? 0;
  const noticeCount = row?.noticeCount ?? 0;

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: "1.75rem" }}>대시보드</h1>
      <div className="values-grid" style={{ marginTop: "1.5rem" }}>
        <article className="value-card">
          <h3>상품</h3>
          <p style={{ fontSize: "1.75rem", fontWeight: 800, color: "#111" }}>{productCount}</p>
        </article>
        <article className="value-card">
          <h3>피자</h3>
          <p style={{ fontSize: "1.75rem", fontWeight: 800, color: "#111" }}>{pizzaCount}</p>
        </article>
        <article className="value-card">
          <h3>회원</h3>
          <p style={{ fontSize: "1.75rem", fontWeight: 800, color: "#111" }}>{memberCount}</p>
        </article>
        <article className="value-card">
          <h3>배너</h3>
          <p style={{ fontSize: "1.75rem", fontWeight: 800, color: "#111" }}>{bannerCount}</p>
        </article>
        <article className="value-card">
          <h3>공지</h3>
          <p style={{ fontSize: "1.75rem", fontWeight: 800, color: "#111" }}>{noticeCount}</p>
        </article>
      </div>

      <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/admin/visitors" className="btn btn-dark">방문객</Link>
        <Link href="/admin/products" className="btn btn-primary">상품 관리</Link>
        <Link href="/admin/pizza" className="btn btn-ghost">피자 관리</Link>
        <Link href="/admin/members" className="btn btn-ghost">회원 관리</Link>
        <Link href="/admin/banners" className="btn btn-ghost">배너 관리</Link>
        <Link href="/admin/notices" className="btn btn-ghost">공지 관리</Link>
        <Link href="/admin/kakao" className="btn btn-ghost">카카오톡</Link>
      </div>
    </div>
  );
}
