import type { Metadata } from "next";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { ShopContent } from "@/components/pages/ShopContent";
import {
  productListSelect,
  toPublicProductListItem,
} from "@/lib/product-public";
import { pageSocialMeta } from "@/lib/seo";
import type { SaleType } from "@prisma/client";

const title = "Shop";
const description =
  "제주 경주마 러니 굿즈와 크러스토리 온라인 샵. 혼자 떠나는 여행을 위한 기념품.";

export const metadata: Metadata = {
  title,
  ...pageSocialMeta({ title, description, path: "/shop" }),
};

type Props = {
  searchParams: Promise<{ type?: string; category?: string }>;
};

export default async function ShopPage({ searchParams }: Props) {
  await connection();
  const params = await searchParams;
  const type =
    params.type === "NORMAL" || params.type === "PREORDER"
      ? (params.type as SaleType)
      : undefined;

  const rows = await prisma.product.findMany({
    where: { published: true, ...(type ? { saleType: type } : {}) },
    orderBy: { createdAt: "asc" },
    select: productListSelect,
  });

  return (
    <ShopContent products={rows.map(toPublicProductListItem)} type={type} />
  );
}
