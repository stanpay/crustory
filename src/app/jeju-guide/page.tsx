import type { Metadata } from "next";
import { JejuGuideContent } from "@/components/pages/JejuGuideContent";

export const metadata: Metadata = {
  title: "Jeju Guide",
  description: "혼행객을 위한 제주 가이드 — 준비 중",
};

export default function JejuGuidePage() {
  return <JejuGuideContent />;
}
