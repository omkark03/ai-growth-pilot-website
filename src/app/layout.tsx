import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { CookieBar } from "@/components/CookieBar";
import { LazyChat } from "@/components/LazyChat";
import { features } from "@/content/features";
import { domain } from "@/content/links";
import { Motion } from "@/components/motion/Motion";
import { PageTransition, introScript } from "@/components/motion/PageTransition";
import "./globals.css";
import { seo } from "@/content/seo";

// Fonts (same pair as altostudio.in): Syne = headings + footer wordmark, Inter = body. Swap here, everything follows.
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Mono: small uppercase labels (header email), as on altostudio.in.
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
// Sign: Amit's handwritten signature line (About/Meet section).
const sign = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-sign", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(domain),
  ...seo.home,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${syne.variable} ${inter.variable} ${mono.variable} ${sign.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {features.site.chat && <LazyChat />}
        <CookieBar />
        <PageTransition />
        <Motion />
      </body>
    </html>
  );
}
