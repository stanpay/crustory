import type { Metadata } from "next";
import { OurStoryContent } from "@/components/pages/OurStoryContent";

export const metadata: Metadata = {
  title: "Our Story",
  description: "크러스토리 브랜드 스토리와 핵심 가치",
};

export default function OurStoryPage() {
  return <OurStoryContent />;
}
