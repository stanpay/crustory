import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { maskPhone } from "@/lib/alimtalk";

const listSchema = z.object({
  kind: z.string().optional(),
  failedOnly: z
    .enum(["0", "1", "true", "false"])
    .optional()
    .transform((v) => v === "1" || v === "true"),
});

const createSchema = z.object({
  kind: z.literal("SIGNUP").default("SIGNUP"),
  phone: z.string().trim().min(9, "휴대폰 번호를 입력해 주세요."),
  customerName: z.string().trim().optional(),
  customerId: z.string().trim().optional(),
});

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const url = new URL(req.url);
    const q = listSchema.parse({
      kind: url.searchParams.get("kind") || undefined,
      failedOnly: url.searchParams.get("failedOnly") || undefined,
    });

    const logs = await prisma.alimtalkLog.findMany({
      where: {
        ...(q.kind ? { kind: q.kind } : { kind: "SIGNUP" }),
        ...(q.failedOnly ? { status: "FAILED" } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json({
      logs: logs.map((log) => ({
        ...log,
        phoneMasked: maskPhone(log.phone),
      })),
      connected: false,
    });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "입력값을 확인해 주세요." }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "알림톡 로그 조회 실패" }, { status: 500 });
  }
}

/** 수동 발송 — 연동 전이므로 로그만 PENDING으로 남김 */
export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = createSchema.parse(await req.json());
    const phone = body.phone.replace(/[^\d]/g, "");
    if (phone.length < 9) {
      return NextResponse.json(
        { error: "휴대폰 번호를 확인해 주세요." },
        { status: 400 },
      );
    }

    const log = await prisma.alimtalkLog.create({
      data: {
        kind: "SIGNUP",
        status: "PENDING",
        phone,
        customerName: body.customerName || null,
        customerId: body.customerId || null,
        manual: true,
        errorMessage: "알림톡 연동 전 — 실제 발송되지 않았습니다.",
        payload: JSON.stringify({ template: "signup", note: "manual" }),
      },
    });

    return NextResponse.json(
      {
        log: { ...log, phoneMasked: maskPhone(log.phone) },
        connected: false,
        message: "로그에 기록했습니다. 알림톡 연동 후 실제 발송됩니다.",
      },
      { status: 201 },
    );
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
    return NextResponse.json({ error: "수동 발송 기록 실패" }, { status: 500 });
  }
}
