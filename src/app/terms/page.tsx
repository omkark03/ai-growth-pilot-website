import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { seo } from "@/content/seo";

export const metadata: Metadata = seo.terms;

export default function Page() {
  return <LegalPage doc="terms" />;
}
