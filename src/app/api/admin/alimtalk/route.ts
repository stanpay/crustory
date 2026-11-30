import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import {
  checkVariables,
  isAlimtalkConfigured,
  maskPhone,
  normalizePhone,
} from "@/lib/alimtalk";
import {
  listManualTemplates,
  prepareSignup,
  sendSignupAlimtalk,
} from "@/lib/alimtalk-send";
import { prisma } from "@/lib/prisma";

const listSchema = z.object({
  kind: z.string().optional(),
  failedOnly: z
    .enum(["0", "1", "true", "false"])
    .optional()
    .transform((v) => v === "1" || v === "true"),
});

function serializeLog(
  log: Awaited<ReturnType<typeof prisma.alimtalkLog.findMany>>[number],
) {
  return {
    ...log,
    phoneMasked: maskPhone(log.phone),
    createdAt: log.createdAt.toISOString(),
    updatedAt: log.updatedAt.toISOString(),
    checkedAt: log.checkedAt?.toISOString() ?? null,
    alertedAt: log.alertedAt?.toISOString() ?? null,
    atReqAt: log.atReqAt?.toISOString() ?? null,
    atSentAt: log.atSentAt?.toISOString() ?? null,
    atResultAt: log.atResultAt?.toISOString() ?? null,
    atReportAt: log.atReportAt?.toISOString() ?? null,
    smsSentAt: log.smsSentAt?.toISOString() ?? null,
  };
}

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
        ...(q.kind ? { kind: q.kind } : { kind: "signup" }),
        ...(q.failedOnly ? { result: "failed" } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 300,
    });

    const customerIds = [
      ...new Set(
        logs
          .filter((l) => l.kind === "signup" && l.customerId)
          .map((l) => l.customerId as string),
      ),
    ];
    const customers =
      customerIds.length > 0
        ? await prisma.customer.findMany({
            where: { id: { in: customerIds } },
            select: { id: true, createdAt: true, phone: true, name: true },
          })
        : [];
    const profiles = Object.fromEntries(
      customers.map((c) => [
        c.id,
        {
          id: c.id,
          createdAt: c.createdAt.toISOString(),
          phone: c.phone,
          name: c.name,
        },
      ]),
    );

    return NextResponse.json({
      logs: logs.map(serializeLog),
      profiles,
      connected: isAlimtalkConfigured(),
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

/** 수동 발송 · prepare · templates (farmassi alimtalk-manual) */
export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = (await req.json()) as Record<string, unknown>;
    const action = typeof body.action === "string" ? body.action : undefined;

    if (action === "templates") {
      return NextResponse.json({
        templates: listManualTemplates(),
        connected: isAlimtalkConfigured(),
      });
    }

    if (action === "prepare") {
      const prepared = await prepareSignup({
        customerId:
          (typeof body.customerId === "string" && body.customerId) ||
          (typeof body.userId === "string" && body.userId) ||
          null,
        logId: typeof body.logId === "string" ? body.logId : null,
        phone: typeof body.phone === "string" ? body.phone : null,
        name: typeof body.name === "string" ? body.name : null,
      });
      if ("skipped" in prepared && prepared.skipped) {
        return NextResponse.json({ skipped: prepared.skipped }, { status: 400 });
      }
      return NextResponse.json(prepared);
    }

    if (action === "send") {
      const customerId =
        (typeof body.customerId === "string" && body.customerId) ||
        (typeof body.userId === "string" && body.userId) ||
        null;
      let variables =
        body.variables && typeof body.variables === "object"
          ? (body.variables as Record<string, string>)
          : undefined;
      if (variables) {
        variables = checkVariables("signup", variables);
      }
      const result = await sendSignupAlimtalk({
        customerId,
        phone: typeof body.phone === "string" ? body.phone : null,
        name: typeof body.name === "string" ? body.name : null,
        variables,
        force: true,
        sentBy: admin.id,
        resendOf: typeof body.resendOf === "string" ? body.resendOf : null,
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
        message: "발송 요청을 접수했습니다. 1분쯤 뒤 로그에 결과가 반영됩니다.",
      });
    }

    // legacy: { phone, customerName }
    const phoneRaw = typeof body.phone === "string" ? body.phone : "";
    const phone = normalizePhone(phoneRaw);
    if (!phone) {
      return NextResponse.json(
        { error: "휴대폰 번호를 확인해 주세요." },
        { status: 400 },
      );
    }
    const result = await sendSignupAlimtalk({
      customerId: typeof body.customerId === "string" ? body.customerId : null,
      phone,
      name: typeof body.customerName === "string" ? body.customerName : null,
      force: true,
      sentBy: admin.id,
    });
    if (result.skipped) {
      return NextResponse.json(
        {
          sent: false,
          skipped: result.skipped,
          connected: isAlimtalkConfigured(),
          message: result.skipped,
        },
        { status: 201 },
      );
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
    return NextResponse.json(
      {
        sent: true,
        mid: result.mid,
        logId: result.logId,
        connected: isAlimtalkConfigured(),
        message: "발송 요청을 접수했습니다. 1분쯤 뒤 로그에 결과가 반영됩니다.",
      },
      { status: 201 },
    );
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (e instanceof Error) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "수동 발송 실패" }, { status: 500 });
  }
}
