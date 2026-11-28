import type { Prisma, SaleType } from "@prisma/client";

/** Prisma select for storefront product cards / list APIs. */
export const productListSelect = {
  id: true,
  slug: true,
  name: true,
  nameI18n: true,
  price: true,
  images: true,
  saleType: true,
  stock: true,
  category: true,
  featured: true,
  createdAt: true,
} satisfies Prisma.ProductSelect;

export type ProductListRow = Prisma.ProductGetPayload<{
  select: typeof productListSelect;
}>;

/** Public list item — no stock count, published, or detail HTML. */
export type PublicProductListItem = {
  id: string;
  slug: string;
  name: string;
  nameI18n: string;
  price: number;
  images: string;
  saleType: SaleType;
  category: string;
  featured: boolean;
  createdAt: Date;
  soldOut: boolean;
};

export function toPublicProductListItem(
  row: ProductListRow,
): PublicProductListItem {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    nameI18n: row.nameI18n,
    price: row.price,
    images: row.images,
    saleType: row.saleType,
    category: row.category,
    featured: row.featured,
    createdAt: row.createdAt,
    soldOut: row.stock <= 0,
  };
}

/** Prisma select for public PDP / slug API (excludes published & raw stock). */
export const productPublicDetailSelect = {
  id: true,
  slug: true,
  name: true,
  nameI18n: true,
  description: true,
  descriptionI18n: true,
  detailHtml: true,
  detailHtmlI18n: true,
  detailCss: true,
  price: true,
  images: true,
  saleType: true,
  options: true,
  category: true,
  featured: true,
  stock: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ProductSelect;

export type ProductPublicDetailRow = Prisma.ProductGetPayload<{
  select: typeof productPublicDetailSelect;
}>;

export type PublicProductDetail = Omit<
  ProductPublicDetailRow,
  "stock"
> & { soldOut: boolean };

export function toPublicProductDetail(
  row: ProductPublicDetailRow,
): PublicProductDetail {
  const { stock, ...rest } = row;
  return {
    ...rest,
    soldOut: stock <= 0,
  };
}
