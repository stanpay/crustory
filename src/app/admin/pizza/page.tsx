import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const KIND_LABEL = {
  SIGNATURE: "시그니처",
  MENU: "메뉴",
} as const;

export default async function AdminPizzaPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const pizzas = await prisma.pizzaItem.findMany({
    orderBy: [{ kind: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });

  const signatures = pizzas.filter((p) => p.kind === "SIGNATURE");
  const menus = pizzas.filter((p) => p.kind === "MENU");

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1 className="section-title" style={{ fontSize: "clamp(1.35rem, 4vw, 1.75rem)" }}>
            피자 관리
          </h1>
          <p className="section-text">
            `/pizza` 페이지의 시그니처·메뉴와 페이지 문구·소스·티저·매장 안내를 관리합니다.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <Link href="/admin/pizza/settings" className="btn btn-ghost">
            페이지 설정
          </Link>
          <Link href="/admin/pizza/new" className="btn btn-dark">
            피자 추가
          </Link>
        </div>
      </div>

      <section style={{ marginTop: "1.5rem" }}>
        <h2 className="section-title" style={{ fontSize: "1.15rem", marginBottom: "0.75rem" }}>
          시그니처 ({signatures.length})
        </h2>
        <div className="admin-banner-grid">
          {signatures.map((p) => (
            <PizzaCard key={p.id} item={p} />
          ))}
          {signatures.length === 0 && (
            <p className="section-text" style={{ margin: 0 }}>
              등록된 시그니처가 없습니다.{" "}
              <Link href="/admin/pizza/new?kind=SIGNATURE">시그니처 추가</Link>
            </p>
          )}
        </div>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2 className="section-title" style={{ fontSize: "1.15rem", marginBottom: "0.75rem" }}>
          메뉴 ({menus.length})
        </h2>
        <div className="admin-banner-grid">
          {menus.map((p) => (
            <PizzaCard key={p.id} item={p} />
          ))}
          {menus.length === 0 && (
            <p className="section-text" style={{ margin: 0 }}>
              등록된 메뉴가 없습니다.{" "}
              <Link href="/admin/pizza/new?kind=MENU">메뉴 추가</Link>
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function PizzaCard({
  item,
}: {
  item: {
    id: string;
    kind: keyof typeof KIND_LABEL;
    name: string;
    meta: string;
    priceLabel: string;
    imageUrl: string;
    published: boolean;
    sortOrder: number;
    updatedAt: Date;
  };
}) {
  return (
    <article className="admin-banner-card">
      <div className="admin-banner-card__art">
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.imageUrl} alt={item.name} />
        ) : (
          <div className="admin-banner-card__html-preview">
            <span>{KIND_LABEL[item.kind]}</span>
          </div>
        )}
      </div>
      <div className="admin-banner-card__meta">
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <span className={`status-pill ${item.published ? "PAID" : "PENDING"}`}>
            {item.published ? "노출" : "숨김"}
          </span>
          <span style={{ fontSize: "0.85rem", color: "#6b6560" }}>
            {KIND_LABEL[item.kind]} · #{item.sortOrder}
          </span>
        </div>
        <h3 style={{ margin: "8px 0 0", fontSize: "1rem" }}>{item.name}</h3>
        {(item.meta || item.priceLabel) && (
          <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "#6b6560" }}>
            {item.meta || item.priceLabel}
          </p>
        )}
        <p style={{ margin: "6px 0 0", fontSize: "0.8rem", color: "#6b6560" }}>
          {item.updatedAt.toLocaleString("ko-KR")}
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
            href={`/admin/pizza/${item.id}/edit`}
            className="btn btn-ghost"
            style={{ display: "inline-flex" }}
          >
            수정
          </Link>
          <AdminDeleteButton
            endpoint={`/api/admin/pizzas/${item.id}`}
            confirmMessage={`「${item.name}」을 삭제할까요?`}
          />
        </div>
      </div>
    </article>
  );
}
