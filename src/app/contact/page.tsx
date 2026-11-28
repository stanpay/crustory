import { redirect } from "next/navigation";
import { business } from "@/lib/business";

/** 문의하기는 카카오 채널로 연결합니다. */
export default function ContactPage() {
  redirect(business.kakaoChannel);
}
