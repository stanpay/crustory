import type { Metadata } from "next";
import { TermsContent } from "@/components/pages/TermsContent";

export const metadata: Metadata = { title: "이용약관" };

export default function TermsPage() {
  return <TermsContent />;
}
