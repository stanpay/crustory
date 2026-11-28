import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { extractFirstImageSrc } from "@/lib/banner";
import { prisma } from "@/lib/prisma";

const SLOT_HOME_INTRO = "home_intro";

const createSchema = z.object({
  slot: z.string().trim().min(1).default(SLOT_HOME_INTRO),
  imageUrl: z.string().optional(),
  alt: z.string().optional(),
  html: z.string().trim().min(1, "HTML이 필요합니다."),
  css: z.string().optional(),
  linkHref: z.string().nullable().optional(),
  active: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function GET() {
  try {
    await requireAdmin();
    const banners = await prisma.banner.findMany({
      orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
    });
    return NextResponse.json({ banners });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "배너 목록 조회 실패" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = createSchema.parse(await req.json());
    const slot = body.slot || SLOT_HOME_INTRO;
    const active = body.active ?? true;
    const html = body.html.trim();
    const imageUrl = body.imageUrl?.trim() || extractFirstImageSrc(html);

    const banner = await prisma.$transaction(async (tx) => {
      if (active) {
        await tx.banner.updateMany({
          where: { slot, active: true },
          data: { active: false },
        });
      }
      return tx.banner.create({
        data: {
          slot,
          imageUrl,
          alt: body.alt?.trim() || "",
          html,
          css: body.css?.trim() || "",
          linkHref: body.linkHref?.trim() || null,
          active,
          sortOrder: body.sortOrder ?? 0,
        },
      });
    });

    return NextResponse.json({ banner }, { status: 201 });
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
    return NextResponse.json({ error: "배너 등록 실패" }, { status: 500 });
  }
}
