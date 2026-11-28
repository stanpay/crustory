import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { BannerForm } from "@/components/admin/BannerForm";
import {
  DEFAULT_HOME_BANNER_CSS,
  DEFAULT_HOME_BANNER_HTML,
} from "@/lib/banner";

export default async function AdminNewBannerPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  return (
    <div>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/admin/banners" style={{ fontSize: "0.9rem" }}>
          ← 배너 목록
        </Link>
      </p>
      <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
        배너 추가
      </h1>
      <p className="section-text">
        HTML/CSS로 홈 intro를 구성합니다. 이미지만 쓰려면 업로드 후 HTML에 넣으면 됩니다.
      </p>
      <BannerForm
        mode="create"
        initial={{
          alt: "",
          html: DEFAULT_HOME_BANNER_HTML,
          css: DEFAULT_HOME_BANNER_CSS,
          linkHref: "",
          active: true,
        }}
      />
    </div>
  );
}
