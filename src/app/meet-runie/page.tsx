import type { Metadata } from "next";
import { MeetRunieContent } from "@/components/pages/MeetRunieContent";
import { pageSocialMeta } from "@/lib/seo";

const title = "Meet Runie";
const description =
  "7연승 후 은퇴한 제주 경주마 러니. 크러스토리의 마스코트와 굿즈 이야기.";

export const metadata: Metadata = {
  title,
  ...pageSocialMeta({ title, description, path: "/meet-runie" }),
};

export default function MeetRuniePage() {
  return <MeetRunieContent />;
}
