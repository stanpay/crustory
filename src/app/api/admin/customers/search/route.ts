import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { maskPhone } from "@/lib/alimtalk";
import { prisma } from "@/lib/prisma";

/** 알림톡 수동 발송용 회원 검색 */
export async function GET(req: Request) {
  try {
    await requireAdmin();
    const url = new URL(req.url);
    const q = (url.searchParams.get("q") || "").trim();
    const take = Math.min(Number(url.searchParams.get("take") || 30), 50);

    const customers = await prisma.customer.findMany({
      where: q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" } },
              { email: { contains: q, mode: "insensitive" } },
              { phone: { contains: q.replace(/\D/g, "") } },
            ],
          }
        : undefined,
      orderBy: { createdAt: "desc" },
      take,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      customers: customers.map((c) => ({
        ...c,
        phoneMasked: maskPhone(c.phone),
        createdAt: c.createdAt.toISOString(),
      })),
    });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "회원 검색 실패" }, { status: 500 });
  }
}
