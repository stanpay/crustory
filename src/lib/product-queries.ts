import { unstable_cache } from "next/cache";
import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { productListSelect } from "@/lib/product-public";

/** PDP page + metadata — published 포함, options/i18n HTML 등 불필요 컬럼 제외 */
export const productPdpSelect = {
  id: true,
  slug: true,
  name: true,
  nameI18n: true,
  description: true,
  descriptionI18n: true,
  detailHtml: true,
  detailCss: true,
  price: true,
  images: true,
  saleType: true,
  stock: true,
  published: true,
} satisfies Prisma.ProductSelect;

export type ProductPdpRow = Prisma.ProductGetPayload<{
  select: typeof productPdpSelect;
}>;

const PRODUCT_CACHE_REVALIDATE = 60;

function cachedProductBySlug(slug: string) {
  return unstable_cache(
    async () =>
      prisma.product.findUnique({
        where: { slug },
        select: productPdpSelect,
      }),
    ["product-pdp", slug],
    {
      revalidate: PRODUCT_CACHE_REVALIDATE,
      tags: ["products", `product:${slug}`],
    },
  )();
}

function cachedRelatedProducts(excludeId: string) {
  return unstable_cache(
    async () =>
      prisma.product.findMany({
        where: { published: true, NOT: { id: excludeId } },
        orderBy: { createdAt: "asc" },
        take: 4,
        select: productListSelect,
      }),
    ["product-related", excludeId],
    {
      revalidate: PRODUCT_CACHE_REVALIDATE,
      tags: ["products"],
    },
  )();
}

/** 요청 내 metadata + page 중복 조회를 한 번으로 합친다. */
export const getProductForPdp = cache(async (slug: string) =>
  cachedProductBySlug(slug),
);

export const getRelatedProducts = cache(async (excludeId: string) =>
  cachedRelatedProducts(excludeId),
);
