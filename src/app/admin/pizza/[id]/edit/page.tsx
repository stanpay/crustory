import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PizzaForm } from "@/components/admin/PizzaForm";
import { getAdminSession } from "@/lib/auth";
import { toFormLocalizedMap } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export default async function AdminEditPizzaPage({ params }: Props) {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const { id } = await params;
  const pizza = await prisma.pizzaItem.findUnique({ where: { id } });
  if (!pizza) notFound();

  return (
    <div>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/admin/pizza" style={{ fontSize: "0.9rem" }}>
          ← 피자 목록
        </Link>
      </p>
      <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
        피자 수정
      </h1>
      <PizzaForm
        mode="edit"
        pizzaId={pizza.id}
        initial={{
          kind: pizza.kind,
          name: pizza.name,
          nameI18n: toFormLocalizedMap(pizza.nameI18n),
          meta: pizza.meta,
          metaI18n: toFormLocalizedMap(pizza.metaI18n),
          description: pizza.description,
          descriptionI18n: toFormLocalizedMap(pizza.descriptionI18n),
          priceLabel: pizza.priceLabel,
          priceLabelI18n: toFormLocalizedMap(pizza.priceLabelI18n),
          imageUrl: pizza.imageUrl,
          published: pizza.published,
          sortOrder: pizza.sortOrder,
        }}
      />
    </div>
  );
}
