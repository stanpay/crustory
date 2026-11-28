import { redirect } from "next/navigation";
import { business } from "@/lib/business";

/** Online ordering is disabled — send users to Kakao channel. */
export default function OrderLookupPage() {
  redirect(business.kakaoChannel);
}
