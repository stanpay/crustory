import Link from "next/link";
import { redirect } from "next/navigation";
import { PizzaForm, type PizzaKindValue } from "@/components/admin/PizzaForm";
import { getAdminSession } from "@/lib/auth";
import { emptyLocalizedMap } from "@/lib/i18n";

type Props = { searchParams: Promise<{ kind?: string }> };

export default async function AdminNewPizzaPage({ searchParams }: Props) {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const params = await searchParams;
  const kind: PizzaKindValue = params.kind === "MENU" ? "MENU" : "SIGNATURE";

  return (
    <div>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/admin/pizza" style={{ fontSize: "0.9rem" }}>
          ← 피자 목록
        </Link>
      </p>
      <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
        피자 추가
      </h1>
      <p className="section-text">
        시그니처는 이미지와 함께, 메뉴는 이름·가격·설명으로 `/pizza`에 표시됩니다.
      </p>
      <PizzaForm
        mode="create"
        initial={{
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
        }}
      />
    </div>
  );
}
