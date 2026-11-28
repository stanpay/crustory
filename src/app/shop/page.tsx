import type { Metadata } from "next";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { ShopContent } from "@/components/pages/ShopContent";
import type { SaleType } from "@prisma/client";

export const metadata: Metadata = {
  title: "Shop",
  description: "러니 굿즈 온라인 샵",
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

  const products = await prisma.product.findMany({
    where: { published: true, ...(type ? { saleType: type } : {}) },
    orderBy: { createdAt: "asc" },
  });

  return <ShopContent products={products} type={type} />;
}
