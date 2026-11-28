import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { HomeContent } from "@/components/pages/HomeContent";

export default async function HomePage() {
  await connection();
  const products = await prisma.product.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
    take: 4,
  });

  return <HomeContent products={products} />;
}
