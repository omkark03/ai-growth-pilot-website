import type { Metadata } from "next";
import { Outfit, Hanken_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { PreviewBar } from "@/components/PreviewBar";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { CookieBar } from "@/components/CookieBar";
import { ChatLauncher } from "@/components/ChatLauncher";
import "./globals.css";

// Fonts are not final either; swap here and every heading/body updates.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  title: "AI Growth Pilot | Websites and local marketing",
  description: "[Placeholder] Website design and local marketing for businesses in Canada and the US.",
};

const showPreviewBar = process.env.NEXT_PUBLIC_PREVIEW_BAR !== "0";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${hanken.variable}`}>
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
