import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductDetailContent } from "@/components/pages/ProductDetailContent";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: "Product" };
  return { title: product.name, description: product.description };
}

export default async function ProductDetailPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product || !product.published) notFound();

  const related = await prisma.product.findMany({
    where: { published: true, NOT: { id: product.id } },
    orderBy: { createdAt: "asc" },
    take: 4,
  });

  return (
    <ProductDetailContent
      product={{
        name: product.name,
        nameI18n: product.nameI18n,
        price: product.price,
        description: product.description,
        descriptionI18n: product.descriptionI18n,
        images: product.images,
        saleType: product.saleType,
        detailHtml: product.detailHtml,
        detailCss: product.detailCss,
      }}
      related={related}
    />
  );
}
