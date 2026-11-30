import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AlimtalkAdmin, type AlimtalkLogRow } from "@/components/admin/AlimtalkAdmin";
import { isAlimtalkConfigured, maskPhone } from "@/lib/alimtalk";
import { prisma } from "@/lib/prisma";

export default async function AdminKakaoPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const rows = await prisma.alimtalkLog.findMany({
    where: { kind: "signup" },
    orderBy: { createdAt: "desc" },
    take: 300,
  });

  const customerIds = [
    ...new Set(rows.filter((r) => r.customerId).map((r) => r.customerId as string)),
  ];
  const customers =
    customerIds.length > 0
      ? await prisma.customer.findMany({
          where: { id: { in: customerIds } },
          select: { id: true, createdAt: true, phone: true },
        })
      : [];

  const profiles = Object.fromEntries(
    customers.map((c) => [
      c.id,
      { createdAt: c.createdAt.toISOString(), phone: c.phone },
    ]),
  );

  const logs: AlimtalkLogRow[] = rows.map((log) => ({
    id: log.id,
    kind: log.kind,
    result: log.result,
    phone: log.phone,
    phoneMasked: maskPhone(log.phone),
    customerId: log.customerId,
    customerName: log.customerName,
    tplCode: log.tplCode,
    message: log.message,
    mid: log.mid,
    smid: log.smid,
    atRslt: log.atRslt,
    atRsltMessage: log.atRsltMessage,
    smsState: log.smsState,
    failReason: log.failReason,
    sentBy: log.sentBy,
    resendOf: log.resendOf,
    checkedAt: log.checkedAt?.toISOString() ?? null,
    alertedAt: log.alertedAt?.toISOString() ?? null,
    atReqAt: log.atReqAt?.toISOString() ?? null,
    atSentAt: log.atSentAt?.toISOString() ?? null,
    atResultAt: log.atResultAt?.toISOString() ?? null,
    atReportAt: log.atReportAt?.toISOString() ?? null,
    smsSentAt: log.smsSentAt?.toISOString() ?? null,
    createdAt: log.createdAt.toISOString(),
  }));

  return (
    <AlimtalkAdmin
      initialLogs={logs}
      initialProfiles={profiles}
      initialConnected={isAlimtalkConfigured()}
    />
  );
}
