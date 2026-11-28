import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { maskPhone } from "@/lib/alimtalk";

type Ctx = { params: Promise<{ id: string }> };

/** 재전송 — 연동 전이므로 새 PENDING 로그만 생성 */
export async function POST(_req: Request, ctx: Ctx) {
  try {
    await requireAdmin();
    const { id } = await ctx.params;
    const existing = await prisma.alimtalkLog.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "로그를 찾을 수 없습니다." }, { status: 404 });
    }

    const log = await prisma.alimtalkLog.create({
      data: {
        kind: existing.kind,
        status: "PENDING",
        phone: existing.phone,
        customerId: existing.customerId,
        customerName: existing.customerName,
        manual: true,
        errorMessage: "알림톡 연동 전 — 재전송 요청만 기록되었습니다.",
        payload: JSON.stringify({
          template: existing.kind.toLowerCase(),
          note: "resend",
          fromLogId: existing.id,
        }),
      },
    });

    return NextResponse.json({
      log: { ...log, phoneMasked: maskPhone(log.phone) },
      connected: false,
      message: "재전송 요청을 기록했습니다. 알림톡 연동 후 실제 발송됩니다.",
    });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "재전송 기록 실패" }, { status: 500 });
  }
}
