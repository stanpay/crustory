import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { HomeContent } from "@/components/pages/HomeContent";
import {
  productListSelect,
  toPublicProductListItem,
} from "@/lib/product-public";

export default async function HomePage() {
  await connection();
  const [productRows, banner] = await Promise.all([
    prisma.product.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
      take: 4,
      select: productListSelect,
    }),
    prisma.banner.findFirst({
      where: { slot: "home_intro", active: true },
      orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
    }),
  ]);

  return (
    <HomeContent
      products={productRows.map(toPublicProductListItem)}
      banner={
        banner
          ? {
              html: banner.html,
              css: banner.css,
              linkHref: banner.linkHref,
            }
          : null
      }
    />
  );
}
