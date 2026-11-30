import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isAlimtalkConfigured } from "@/lib/alimtalk";
import { checkPendingAlimtalk } from "@/lib/alimtalk-results";

export async function POST() {
  try {
    await requireAdmin();
    if (!isAlimtalkConfigured()) {
      return NextResponse.json({
        connected: false,
        counts: { checked: 0, alimtalk: 0, sms: 0, failed: 0, pending: 0 },
      });
    }
    const counts = await checkPendingAlimtalk(50);
    return NextResponse.json({ connected: true, counts });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "결과 확인 실패" }, { status: 500 });
  }
}
