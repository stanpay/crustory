import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AlimtalkTemplatesAdmin } from "@/components/admin/AlimtalkTemplatesAdmin";
import { isAlimtalkConfigured } from "@/lib/alimtalk";

export default async function AdminKakaoTemplatesPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  return <AlimtalkTemplatesAdmin initialConnected={isAlimtalkConfigured()} />;
}
