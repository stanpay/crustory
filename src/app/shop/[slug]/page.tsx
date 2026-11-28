import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductDetailContent } from "@/components/pages/ProductDetailContent";
import { parseImages, PRODUCT_IMAGE_FALLBACK } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import {
  productListSelect,
  toPublicProductListItem,
} from "@/lib/product-public";
import {
  buildProductJsonLd,
  DEFAULT_OG_IMAGE,
  pageSocialMeta,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: "Product" };

  const images = parseImages(product.images);
  const ogImage = images[0] || PRODUCT_IMAGE_FALLBACK || DEFAULT_OG_IMAGE;
  const description =
    product.description?.trim() ||
    `${product.name} — 크러스토리 온라인 샵`;

  return {
    title: product.name,
    ...pageSocialMeta({
      title: product.name,
      description,
      path: `/shop/${slug}`,
      image: ogImage,
    }),
  };
}

export default async function ProductDetailPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product || !product.published) notFound();

  const relatedRows = await prisma.product.findMany({
    where: { published: true, NOT: { id: product.id } },
    orderBy: { createdAt: "asc" },
    take: 4,
    select: productListSelect,
  });

  const images = parseImages(product.images);

  return (
    <>
      <JsonLd
        data={buildProductJsonLd({
          name: product.name,
          description: product.description,
          slug: product.slug,
          price: product.price,
          stock: product.stock,
          images,
        })}
      />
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
        related={relatedRows.map(toPublicProductListItem)}
      />
    </>
  );
}
