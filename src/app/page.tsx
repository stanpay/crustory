import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { HomeContent } from "@/components/pages/HomeContent";

export default async function HomePage() {
  await connection();
  const [products, banner] = await Promise.all([
    prisma.product.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
      take: 4,
    }),
    prisma.banner.findFirst({
      where: { slot: "home_intro", active: true },
      orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
    }),
  ]);

  return (
    <HomeContent
      products={products}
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
