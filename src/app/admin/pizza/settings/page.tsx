import Link from "next/link";
import { redirect } from "next/navigation";
import { PizzaPageSettingsForm } from "@/components/admin/PizzaPageSettingsForm";
import { getAdminSession } from "@/lib/auth";
import { toFormLocalizedMap } from "@/lib/i18n";
import { ensurePizzaPageSettings } from "@/lib/pizza";

export default async function AdminPizzaSettingsPage() {
  const user = await getAdminSession();
  if (!user) redirect("/admin/login");

  const settings = await ensurePizzaPageSettings();

  return (
    <div>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/admin/pizza" style={{ fontSize: "0.9rem" }}>
          ← 피자 목록
        </Link>
      </p>
      <h1 className="section-title" style={{ fontSize: "1.75rem" }}>
        피자 페이지 설정
      </h1>
      <p className="section-text">
        상단 문구, 메뉴 안내, 소스 이미지, 티저 영상, 패키지·매장 안내를 수정합니다.
      </p>
      <PizzaPageSettingsForm
        initial={{
          title: settings.title,
          titleI18n: toFormLocalizedMap(settings.titleI18n),
          lead: settings.lead,
          leadI18n: toFormLocalizedMap(settings.leadI18n),
          menuTitle: settings.menuTitle,
          menuTitleI18n: toFormLocalizedMap(settings.menuTitleI18n),
          menuNote: settings.menuNote,
          menuNoteI18n: toFormLocalizedMap(settings.menuNoteI18n),
          sauceTitle: settings.sauceTitle,
          sauceTitleI18n: toFormLocalizedMap(settings.sauceTitleI18n),
          sauceNote: settings.sauceNote,
          sauceNoteI18n: toFormLocalizedMap(settings.sauceNoteI18n),
          sauceImage1: settings.sauceImage1,
          sauceImage2: settings.sauceImage2,
          teaserTitle: settings.teaserTitle,
          teaserTitleI18n: toFormLocalizedMap(settings.teaserTitleI18n),
          teaserVideoUrl: settings.teaserVideoUrl,
          teaserPosterUrl: settings.teaserPosterUrl,
          teaserCaption: settings.teaserCaption,
          pkgNo: settings.pkgNo,
          pkgNoI18n: toFormLocalizedMap(settings.pkgNoI18n),
          pkgTitle: settings.pkgTitle,
          pkgBody: settings.pkgBody,
          pkgBodyI18n: toFormLocalizedMap(settings.pkgBodyI18n),
          storeNo: settings.storeNo,
          storeNoI18n: toFormLocalizedMap(settings.storeNoI18n),
          storeTitle: settings.storeTitle,
          storeTitleI18n: toFormLocalizedMap(settings.storeTitleI18n),
          storeBody: settings.storeBody,
          storeBodyI18n: toFormLocalizedMap(settings.storeBodyI18n),
          storeCta: settings.storeCta,
          storeCtaI18n: toFormLocalizedMap(settings.storeCtaI18n),
          storeCtaHref: settings.storeCtaHref,
        }}
      />
    </div>
  );
}
