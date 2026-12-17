import Image from "next/image";
import type { Product } from "@/content/products";
import { ProductShot } from "@/components/ProductShot";

/** Real screenshots (desktop in a browser frame + phone) for live products, drawn mock for coming-soon ones. */
export function ProductVisual({ p, size = "lg", priority = false }: { p: Product; size?: "lg" | "sm"; priority?: boolean }) {
  if (!p.images) return <ProductShot shot={p.shot} />;
  const { desktop, mobile } = p.images;
  return (
    <div className={`relative ${size === "lg" ? "pb-10 pr-6 sm:pr-10" : "pb-6 pr-6"}`}>
      <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-[0_30px_60px_-30px_rgba(10,26,44,0.35)]">
        <div aria-hidden className="flex items-center gap-1.5 border-b border-line bg-bg px-3 py-2">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <Image src={desktop.src} alt={desktop.alt} width={desktop.w} height={desktop.h} priority={priority} sizes={size === "lg" ? "(min-width: 1024px) 640px, 95vw" : "(min-width: 768px) 560px, 95vw"} className="block h-auto w-full" />
      </div>
      <div className={`absolute bottom-0 right-0 overflow-hidden rounded-[18px] border-[5px] border-ink bg-ink shadow-xl ${size === "lg" ? "w-[24%]" : "w-[22%]"}`}>
        <Image src={mobile.src} alt={mobile.alt} width={mobile.w} height={mobile.h} sizes="200px" className="block h-auto w-full" />
      </div>
    </div>
  );
}
