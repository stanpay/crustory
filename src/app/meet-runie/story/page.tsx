import type { Metadata } from "next";
import { RunieStoryComicContent } from "@/components/pages/RunieStoryComicContent";
import { pageSocialMeta } from "@/lib/seo";

const title = "러니 이야기";
const description =
  "제주 경주마 러니가 결승선 대신 피자를 고른 이야기. CRUSTORY × Runie.";

export const metadata: Metadata = {
  title,
  ...pageSocialMeta({ title, description, path: "/meet-runie/story" }),
};

export default function RunieStoryComicPage() {
  return <RunieStoryComicContent />;
}
