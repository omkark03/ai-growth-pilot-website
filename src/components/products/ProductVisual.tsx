import Image from "next/image";
import type { Product } from "@/content/products";
import { ProductShot } from "@/components/ProductShot";

/**
 * Real screenshots: desktop in a browser frame + phone. On the home cards (size "sm") a product's
 * own `card` screenshot is used when set. Products with no screenshots show a drawn mock.
 */
export function ProductVisual({ p, size = "lg", priority = false }: { p: Product; size?: "lg" | "sm"; priority?: boolean }) {
  const card = size === "sm" ? p.card : undefined;
  const desktop = card?.desktop ?? p.images?.desktop;
  if (!desktop) return <ProductShot shot={p.shot} />;
  const mobile = p.images?.mobile;
  const dark = card?.dark;
  return (
    <div className={`relative ${mobile ? (size === "lg" ? "pb-10 pr-6 sm:pr-10" : "pb-6 pr-6") : ""}`}>
      <div className={`overflow-hidden rounded-lg border shadow-[0_30px_60px_-30px_rgba(10,26,44,0.35)] ${dark ? "border-[#1e2a3b] bg-[#111827]" : "border-line bg-surface"}`}>
        <div aria-hidden className={`flex items-center gap-1.5 border-b px-3 py-2 ${dark ? "border-[#1e2a3b] bg-[#0b1220]" : "border-line bg-bg"}`}>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <Image src={desktop.src} alt={desktop.alt} width={desktop.w} height={desktop.h} priority={priority} sizes={size === "lg" ? "(min-width: 1024px) 640px, 95vw" : "(min-width: 768px) 560px, 95vw"} className="block h-auto w-full" />
      </div>
      {mobile && (
        <div className={`absolute bottom-0 right-0 overflow-hidden rounded-[18px] border-[5px] border-ink bg-ink shadow-xl ${size === "lg" ? "w-[24%]" : "w-[22%]"}`}>
          <Image src={mobile.src} alt={mobile.alt} width={mobile.w} height={mobile.h} sizes="200px" className="block h-auto w-full" />
        </div>
      )}
    </div>
  );
}
