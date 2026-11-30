import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isAlimtalkConfigured } from "@/lib/alimtalk";
import { prepareSignup, sendSignupAlimtalk } from "@/lib/alimtalk-send";
import { prisma } from "@/lib/prisma";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;

    const existing = await prisma.alimtalkLog.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "로그를 찾을 수 없습니다." }, { status: 404 });
    }

    const prepared = await prepareSignup({ logId: id });
    if ("skipped" in prepared && prepared.skipped) {
      return NextResponse.json({ error: prepared.skipped }, { status: 400 });
    }
    if (!("recipientPhone" in prepared) || !prepared.recipientPhone) {
      return NextResponse.json(
        { error: "받는 번호가 없어 다시 보낼 수 없습니다." },
        { status: 400 },
      );
    }

    const result = await sendSignupAlimtalk({
      customerId: prepared.customerId,
      phone: prepared.recipientPhone,
      name: prepared.recipientName,
      variables: prepared.variables,
      force: true,
      sentBy: admin.id,
      resendOf: id,
    });

    if (result.skipped) {
      return NextResponse.json({
        sent: false,
        skipped: result.skipped,
        connected: isAlimtalkConfigured(),
        message: result.skipped,
      });
    }
    if (!result.sent) {
      return NextResponse.json(
        {
          sent: false,
          error: result.error,
          logId: result.logId,
          connected: isAlimtalkConfigured(),
        },
        { status: 400 },
      );
    }

    return NextResponse.json({
      sent: true,
      mid: result.mid,
      logId: result.logId,
      connected: isAlimtalkConfigured(),
      message: "재전송 요청을 접수했습니다. 1분쯤 뒤 로그에 결과가 반영됩니다.",
    });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "재전송 실패" }, { status: 500 });
  }
}
