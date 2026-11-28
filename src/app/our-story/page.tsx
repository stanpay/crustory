import type { Metadata } from "next";
import { OurStoryContent } from "@/components/pages/OurStoryContent";
import { pageSocialMeta } from "@/lib/seo";

const title = "Our Story";
const description =
  "혼자 온 제주 여행을 더 잘 즐기도록 — 크러스토리 브랜드 스토리와 핵심 가치.";

export const metadata: Metadata = {
  title,
  ...pageSocialMeta({ title, description, path: "/our-story" }),
};

export default function OurStoryPage() {
  return <OurStoryContent />;
}
