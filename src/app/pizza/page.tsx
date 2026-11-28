import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PizzaContent } from "@/components/pages/PizzaContent";
import { getPizzaPageSettings, getPublishedPizzaItems } from "@/lib/pizza";
import { buildFoodEstablishmentJsonLd, pageSocialMeta } from "@/lib/seo";

const title = "Pizza";
const description =
  "제주 용담, 혼자 먹기 좋은 8인치 1인 피자. 흑돼지·당근·러니피자와 매장 안내 — 크러스토리.";

export const metadata: Metadata = {
  title,
  ...pageSocialMeta({ title, description, path: "/pizza" }),
};

export default async function PizzaPage() {
  const [items, settings] = await Promise.all([
    getPublishedPizzaItems(),
    getPizzaPageSettings(),
  ]);
  const signatures = items.filter((i) => i.kind === "SIGNATURE");
  const menus = items.filter((i) => i.kind === "MENU");

  return (
    <>
      <JsonLd data={buildFoodEstablishmentJsonLd()} />
      <PizzaContent signatures={signatures} menus={menus} settings={settings} />
    </>
  );
}
