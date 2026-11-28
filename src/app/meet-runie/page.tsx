import type { Metadata } from "next";
import { MeetRunieContent } from "@/components/pages/MeetRunieContent";

export const metadata: Metadata = {
  title: "Meet Runie",
  description: "7연승 후 은퇴한 제주 경주마, 러니",
};

export default function MeetRuniePage() {
  return <MeetRunieContent />;
}
