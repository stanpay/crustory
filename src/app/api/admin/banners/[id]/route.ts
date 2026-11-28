import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { extractFirstImageSrc } from "@/lib/banner";
import { prisma } from "@/lib/prisma";

type Ctx = { params: Promise<{ id: string }> };

const patchSchema = z.object({
  imageUrl: z.string().optional(),
  alt: z.string().optional(),
  html: z.string().optional(),
  css: z.string().optional(),
  linkHref: z.string().nullable().optional(),
  active: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function PATCH(req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    const body = patchSchema.parse(await req.json());

    const existing = await prisma.banner.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "배너를 찾을 수 없습니다." }, { status: 404 });
    }

    const nextHtml = body.html !== undefined ? body.html.trim() : existing.html;
    if (!nextHtml) {
      return NextResponse.json({ error: "HTML이 필요합니다." }, { status: 400 });
    }

    const imageUrl =
      body.imageUrl !== undefined
        ? body.imageUrl.trim()
        : body.html !== undefined
          ? extractFirstImageSrc(nextHtml)
          : undefined;

    const banner = await prisma.$transaction(async (tx) => {
      if (body.active === true) {
        await tx.banner.updateMany({
          where: { slot: existing.slot, active: true, NOT: { id } },
          data: { active: false },
        });
      }
      return tx.banner.update({
        where: { id },
        data: {
          ...(imageUrl !== undefined ? { imageUrl } : {}),
          ...(body.alt !== undefined ? { alt: body.alt.trim() } : {}),
          ...(body.html !== undefined ? { html: body.html } : {}),
          ...(body.css !== undefined ? { css: body.css } : {}),
          ...(body.linkHref !== undefined
            ? { linkHref: body.linkHref?.trim() || null }
            : {}),
          ...(body.active !== undefined ? { active: body.active } : {}),
          ...(body.sortOrder !== undefined ? { sortOrder: body.sortOrder } : {}),
        },
      });
    });

    return NextResponse.json({ banner });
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
    return NextResponse.json({ error: "배너 수정 실패" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    await prisma.banner.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "배너 삭제 실패" }, { status: 500 });
  }
}
