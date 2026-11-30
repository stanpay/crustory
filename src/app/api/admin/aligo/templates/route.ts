import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { AligoError, aligoTemplateList, aligoTemplateMutate } from "@/lib/aligo";
import { isAlimtalkConfigured } from "@/lib/alimtalk";

const bodySchema = z.object({
  action: z.enum(["list", "add", "modify", "delete", "request"]).default("list"),
  code: z.string().optional(),
  name: z.string().optional(),
  content: z.string().optional(),
  buttons: z
    .array(
      z.object({
        name: z.string(),
        linkType: z.string(),
        linkMo: z.string().optional(),
        linkPc: z.string().optional(),
      }),
    )
    .optional(),
});

export async function GET() {
  try {
    await requireAdmin();
    const data = await aligoTemplateList();
    return NextResponse.json({
      ...data,
      connected: isAlimtalkConfigured(),
    });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (e instanceof AligoError) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "템플릿 조회 실패" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = bodySchema.parse(await req.json());

    if (body.action === "list") {
      const data = await aligoTemplateList();
      return NextResponse.json({
        ...data,
        connected: isAlimtalkConfigured(),
      });
    }

    const result = await aligoTemplateMutate({
      action: body.action,
      code: body.code,
      name: body.name,
      content: body.content,
      buttons: body.buttons,
    });
    return NextResponse.json({
      ...result,
      connected: isAlimtalkConfigured(),
    });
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
    if (e instanceof AligoError) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "템플릿 요청 실패" }, { status: 500 });
  }
}
