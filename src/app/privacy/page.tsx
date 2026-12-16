import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | AI Growth Pilot" };

export default function Page() {
  return <LegalPage doc="privacy" />;
}
