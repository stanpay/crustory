import type { Metadata } from "next";
import { JejuGuideContent } from "@/components/pages/JejuGuideContent";
import { pageSocialMeta } from "@/lib/seo";

const title = "Jeju Guide";
const description =
  "혼자 여행하는 사람을 위한 제주 가이드. 크러스토리가 준비 중인 혼행 팁.";

export const metadata: Metadata = {
  title,
  ...pageSocialMeta({ title, description, path: "/jeju-guide" }),
};

export default function JejuGuidePage() {
  return <JejuGuideContent />;
}
