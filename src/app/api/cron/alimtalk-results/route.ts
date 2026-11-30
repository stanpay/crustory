import { NextResponse } from "next/server";
import { isAlimtalkConfigured } from "@/lib/alimtalk";
import { checkPendingAlimtalk } from "@/lib/alimtalk-results";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  const auth = req.headers.get("authorization");
  if (secret) {
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  } else if (process.env.NODE_ENV === "production") {
    // 프로덕션에서 CRON_SECRET 없으면 거부
    return NextResponse.json({ error: "CRON_SECRET not configured" }, { status: 401 });
  }

  if (!isAlimtalkConfigured()) {
    return NextResponse.json({
      ok: true,
      skipped: "aligo not configured",
      counts: { checked: 0 },
    });
  }

  try {
    const counts = await checkPendingAlimtalk(50);
    return NextResponse.json({ ok: true, counts });
  } catch (e) {
    console.error("cron alimtalk-results", e);
    return NextResponse.json({ error: "check failed" }, { status: 500 });
  }
}
