import type { Metadata } from "next";
import { Syne, Inter, Mrs_Saint_Delafield } from "next/font/google";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { PreviewBar } from "@/components/PreviewBar";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { CookieBar } from "@/components/CookieBar";
import { ChatLauncher } from "@/components/ChatLauncher";
import "./globals.css";

// Fonts (same pair as altostudio.in): Syne = headings + footer wordmark, Inter = body. Swap here, everything follows.
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Sign: Amit's handwritten signature line (About/Meet section).
const sign = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-sign", display: "swap" });

export const metadata: Metadata = {
  title: "AI Growth Pilot | Websites and local marketing",
  description: "[Placeholder] Website design and local marketing for businesses in Canada and the US.",
};

const showPreviewBar = process.env.NEXT_PUBLIC_PREVIEW_BAR !== "0";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable} ${sign.variable}`}>
      <body>
        {showPreviewBar && <PreviewBar />}
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ChatLauncher />
        <CookieBar />
      </body>
    </html>
  );
}
