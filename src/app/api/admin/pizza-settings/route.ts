import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { ensurePizzaPageSettings } from "@/lib/pizza";
import { prisma } from "@/lib/prisma";

const patchSchema = z.object({
  title: z.string().optional(),
  titleI18n: z.string().optional(),
  lead: z.string().optional(),
  leadI18n: z.string().optional(),
  menuTitle: z.string().optional(),
  menuTitleI18n: z.string().optional(),
  menuNote: z.string().optional(),
  menuNoteI18n: z.string().optional(),
  sauceTitle: z.string().optional(),
  sauceTitleI18n: z.string().optional(),
  sauceNote: z.string().optional(),
  sauceNoteI18n: z.string().optional(),
  sauceImage1: z.string().optional(),
  sauceImage2: z.string().optional(),
  teaserTitle: z.string().optional(),
  teaserTitleI18n: z.string().optional(),
  teaserVideoUrl: z.string().optional(),
  teaserPosterUrl: z.string().optional(),
  teaserCaption: z.string().optional(),
  pkgNo: z.string().optional(),
  pkgNoI18n: z.string().optional(),
  pkgTitle: z.string().optional(),
  pkgBody: z.string().optional(),
  pkgBodyI18n: z.string().optional(),
  storeNo: z.string().optional(),
  storeNoI18n: z.string().optional(),
  storeTitle: z.string().optional(),
  storeTitleI18n: z.string().optional(),
  storeBody: z.string().optional(),
  storeBodyI18n: z.string().optional(),
  storeCta: z.string().optional(),
  storeCtaI18n: z.string().optional(),
  storeCtaHref: z.string().optional(),
});

export async function GET() {
  try {
    await requireAdmin();
    const settings = await ensurePizzaPageSettings();
    return NextResponse.json({ settings });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "피자 페이지 설정 조회 실패" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const body = patchSchema.parse(await req.json());
    await ensurePizzaPageSettings();

    const settings = await prisma.pizzaPageSettings.update({
      where: { id: "default" },
      data: {
        ...(body.title !== undefined ? { title: body.title.trim() } : {}),
        ...(body.titleI18n !== undefined ? { titleI18n: body.titleI18n.trim() || "{}" } : {}),
        ...(body.lead !== undefined ? { lead: body.lead.trim() } : {}),
        ...(body.leadI18n !== undefined ? { leadI18n: body.leadI18n.trim() || "{}" } : {}),
        ...(body.menuTitle !== undefined ? { menuTitle: body.menuTitle.trim() } : {}),
        ...(body.menuTitleI18n !== undefined
          ? { menuTitleI18n: body.menuTitleI18n.trim() || "{}" }
          : {}),
        ...(body.menuNote !== undefined ? { menuNote: body.menuNote.trim() } : {}),
        ...(body.menuNoteI18n !== undefined
          ? { menuNoteI18n: body.menuNoteI18n.trim() || "{}" }
          : {}),
        ...(body.sauceTitle !== undefined ? { sauceTitle: body.sauceTitle.trim() } : {}),
        ...(body.sauceTitleI18n !== undefined
          ? { sauceTitleI18n: body.sauceTitleI18n.trim() || "{}" }
          : {}),
        ...(body.sauceNote !== undefined ? { sauceNote: body.sauceNote.trim() } : {}),
        ...(body.sauceNoteI18n !== undefined
          ? { sauceNoteI18n: body.sauceNoteI18n.trim() || "{}" }
          : {}),
        ...(body.sauceImage1 !== undefined ? { sauceImage1: body.sauceImage1.trim() } : {}),
        ...(body.sauceImage2 !== undefined ? { sauceImage2: body.sauceImage2.trim() } : {}),
        ...(body.teaserTitle !== undefined ? { teaserTitle: body.teaserTitle.trim() } : {}),
        ...(body.teaserTitleI18n !== undefined
          ? { teaserTitleI18n: body.teaserTitleI18n.trim() || "{}" }
          : {}),
        ...(body.teaserVideoUrl !== undefined
          ? { teaserVideoUrl: body.teaserVideoUrl.trim() }
          : {}),
        ...(body.teaserPosterUrl !== undefined
          ? { teaserPosterUrl: body.teaserPosterUrl.trim() }
          : {}),
        ...(body.teaserCaption !== undefined ? { teaserCaption: body.teaserCaption.trim() } : {}),
        ...(body.pkgNo !== undefined ? { pkgNo: body.pkgNo.trim() } : {}),
        ...(body.pkgNoI18n !== undefined ? { pkgNoI18n: body.pkgNoI18n.trim() || "{}" } : {}),
        ...(body.pkgTitle !== undefined ? { pkgTitle: body.pkgTitle.trim() } : {}),
        ...(body.pkgBody !== undefined ? { pkgBody: body.pkgBody.trim() } : {}),
        ...(body.pkgBodyI18n !== undefined
          ? { pkgBodyI18n: body.pkgBodyI18n.trim() || "{}" }
          : {}),
        ...(body.storeNo !== undefined ? { storeNo: body.storeNo.trim() } : {}),
        ...(body.storeNoI18n !== undefined
          ? { storeNoI18n: body.storeNoI18n.trim() || "{}" }
          : {}),
        ...(body.storeTitle !== undefined ? { storeTitle: body.storeTitle.trim() } : {}),
        ...(body.storeTitleI18n !== undefined
          ? { storeTitleI18n: body.storeTitleI18n.trim() || "{}" }
          : {}),
        ...(body.storeBody !== undefined ? { storeBody: body.storeBody.trim() } : {}),
        ...(body.storeBodyI18n !== undefined
          ? { storeBodyI18n: body.storeBodyI18n.trim() || "{}" }
          : {}),
        ...(body.storeCta !== undefined ? { storeCta: body.storeCta.trim() } : {}),
        ...(body.storeCtaI18n !== undefined
          ? { storeCtaI18n: body.storeCtaI18n.trim() || "{}" }
          : {}),
        ...(body.storeCtaHref !== undefined ? { storeCtaHref: body.storeCtaHref.trim() } : {}),
      },
    });

    return NextResponse.json({ settings });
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
    return NextResponse.json({ error: "피자 페이지 설정 저장 실패" }, { status: 500 });
  }
}
