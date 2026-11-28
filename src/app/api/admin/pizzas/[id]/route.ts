import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Ctx = { params: Promise<{ id: string }> };

const patchSchema = z.object({
  kind: z.enum(["SIGNATURE", "MENU"]).optional(),
  name: z.string().trim().min(1).optional(),
  nameI18n: z.string().optional(),
  meta: z.string().optional(),
  metaI18n: z.string().optional(),
  description: z.string().optional(),
  descriptionI18n: z.string().optional(),
  priceLabel: z.string().optional(),
  priceLabelI18n: z.string().optional(),
  imageUrl: z.string().optional(),
  published: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function PATCH(req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    const body = patchSchema.parse(await req.json());

    const existing = await prisma.pizzaItem.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "피자를 찾을 수 없습니다." }, { status: 404 });
    }

    const pizza = await prisma.pizzaItem.update({
      where: { id },
      data: {
        ...(body.kind !== undefined ? { kind: body.kind } : {}),
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.nameI18n !== undefined ? { nameI18n: body.nameI18n.trim() || "{}" } : {}),
        ...(body.meta !== undefined ? { meta: body.meta.trim() } : {}),
        ...(body.metaI18n !== undefined ? { metaI18n: body.metaI18n.trim() || "{}" } : {}),
        ...(body.description !== undefined ? { description: body.description.trim() } : {}),
        ...(body.descriptionI18n !== undefined
          ? { descriptionI18n: body.descriptionI18n.trim() || "{}" }
          : {}),
        ...(body.priceLabel !== undefined ? { priceLabel: body.priceLabel.trim() } : {}),
        ...(body.priceLabelI18n !== undefined
          ? { priceLabelI18n: body.priceLabelI18n.trim() || "{}" }
          : {}),
        ...(body.imageUrl !== undefined ? { imageUrl: body.imageUrl.trim() } : {}),
        ...(body.published !== undefined ? { published: body.published } : {}),
        ...(body.sortOrder !== undefined ? { sortOrder: body.sortOrder } : {}),
      },
    });

    return NextResponse.json({ pizza });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (e instanceof z.ZodError) {
      return NextResponse.json(
        { error: e.issues[0]?.message || "입력값을 확인해 주세요." },
        { status: 400 },
      );
    }
    console.error(e);
    return NextResponse.json({ error: "피자 수정 실패" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    await prisma.pizzaItem.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "피자 삭제 실패" }, { status: 500 });
  }
}
