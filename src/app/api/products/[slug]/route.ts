import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import {
  productPublicDetailSelect,
  toPublicProductDetail,
} from "@/lib/product-public";
import { revalidateProductCaches } from "@/lib/revalidate-products";
import { z } from "zod";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  const { slug } = await ctx.params;
  const row = await prisma.product.findFirst({
    where: { slug, published: true },
    select: productPublicDetailSelect,
  });
  if (!row) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ product: toPublicProductDetail(row) });
}

const patchSchema = z.object({
  name: z.string().min(1).optional(),
  nameI18n: z.string().optional(),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "슬러그 형식이 올바르지 않습니다.")
    .optional(),
  description: z.string().min(1).optional(),
  descriptionI18n: z.string().optional(),
  detailHtml: z.string().optional(),
  detailHtmlI18n: z.string().optional(),
  detailCss: z.string().optional(),
  price: z.number().int().nonnegative().optional(),
  stock: z.number().int().nonnegative().optional(),
  images: z.array(z.string()).optional(),
  saleType: z.enum(["NORMAL", "PREORDER"]).optional(),
  options: z
    .array(z.object({ name: z.string(), values: z.array(z.string()) }))
    .optional(),
  category: z.string().min(1).optional(),
  published: z.boolean().optional(),
  featured: z.boolean().optional(),
});

export async function PATCH(req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { slug } = await ctx.params;
    const body = patchSchema.parse(await req.json());
    const { images, options, slug: nextSlug, ...rest } = body;

    if (nextSlug && nextSlug !== slug) {
      const taken = await prisma.product.findUnique({ where: { slug: nextSlug } });
      if (taken) {
        return NextResponse.json({ error: "이미 사용 중인 슬러그입니다." }, { status: 409 });
      }
    }

    const product = await prisma.product.update({
      where: { slug },
      data: {
        ...rest,
        ...(nextSlug ? { slug: nextSlug } : {}),
        ...(images ? { images: JSON.stringify(images) } : {}),
        ...(options ? { options: JSON.stringify(options) } : {}),
      },
    });
    revalidateProductCaches(slug);
    if (nextSlug && nextSlug !== slug) {
      revalidateProductCaches(nextSlug);
    }
    return NextResponse.json({ product });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (e instanceof z.ZodError) {
      return NextResponse.json(
        { error: e.issues[0]?.message || "입력값이 올바르지 않습니다." },
        { status: 400 },
      );
    }
    console.error(e);
    return NextResponse.json({ error: "상품 수정 실패" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { slug } = await ctx.params;

    const product = await prisma.product.findUnique({
      where: { slug },
      select: { id: true, _count: { select: { orderItems: true } } },
    });
    if (!product) {
      return NextResponse.json({ error: "상품을 찾을 수 없습니다." }, { status: 404 });
    }
    if (product._count.orderItems > 0) {
      return NextResponse.json(
        {
          error:
            "주문 이력이 있는 상품은 삭제할 수 없습니다. 비공개로 전환해 주세요.",
        },
        { status: 409 },
      );
    }

    await prisma.product.delete({ where: { slug } });
    revalidateProductCaches(slug);
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "상품 삭제 실패" }, { status: 500 });
  }
}
