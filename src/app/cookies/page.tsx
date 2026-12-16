import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookie Policy | AI Growth Pilot" };

export default function Page() {
  return <LegalPage doc="cookies" />;
}
