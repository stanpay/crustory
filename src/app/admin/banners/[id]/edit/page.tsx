import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { BannerForm } from "@/components/admin/BannerForm";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export default async function AdminEditBannerPage({ params }: Props) {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const { id } = await params;
  const banner = await prisma.banner.findUnique({ where: { id } });
  if (!banner) notFound();

  return (
    <div>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/admin/banners" style={{ fontSize: "0.9rem" }}>
          ← 배너 목록
        </Link>
      </p>
      <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
        배너 수정
      </h1>
      <BannerForm
        mode="edit"
        bannerId={banner.id}
        initial={{
          alt: banner.alt,
          html: banner.html,
          css: banner.css,
          linkHref: banner.linkHref || "",
          active: banner.active,
        }}
      />
    </div>
  );
}
