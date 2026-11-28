import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PizzaContent } from "@/components/pages/PizzaContent";
import { buildFoodEstablishmentJsonLd, pageSocialMeta } from "@/lib/seo";

const title = "Pizza";
const description =
  "제주 용담, 혼자 먹기 좋은 8인치 1인 피자. 흑돼지·당근·러니피자와 매장 안내 — 크러스토리.";

export const metadata: Metadata = {
  title,
  ...pageSocialMeta({ title, description, path: "/pizza" }),
};

export default function PizzaPage() {
  return (
    <>
      <JsonLd data={buildFoodEstablishmentJsonLd()} />
      <PizzaContent />
    </>
  );
}
