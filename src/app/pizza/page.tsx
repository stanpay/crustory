import type { Metadata } from "next";
import { PizzaContent } from "@/components/pages/PizzaContent";

export const metadata: Metadata = {
  title: "Pizza",
  description: "제주 8인치 1인 피자 및 매장 안내",
};

export default function PizzaPage() {
  return <PizzaContent />;
}
