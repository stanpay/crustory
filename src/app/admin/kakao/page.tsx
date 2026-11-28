import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AlimtalkAdmin, type AlimtalkLogRow } from "@/components/admin/AlimtalkAdmin";
import { maskPhone } from "@/lib/alimtalk";
import { prisma } from "@/lib/prisma";

export default async function AdminKakaoPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const rows = await prisma.alimtalkLog.findMany({
    where: { kind: "SIGNUP" },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const logs: AlimtalkLogRow[] = rows.map((log) => ({
    id: log.id,
    kind: log.kind,
    status: log.status,
    phone: log.phone,
    phoneMasked: maskPhone(log.phone),
    customerId: log.customerId,
    customerName: log.customerName,
    providerMsgId: log.providerMsgId,
    manual: log.manual,
    errorMessage: log.errorMessage,
    createdAt: log.createdAt.toISOString(),
  }));

  return <AlimtalkAdmin logs={logs} />;
}
