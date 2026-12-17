import Image from "next/image";

/**
 * Every photo/screenshot goes through this frame so treatment is consistent:
 * rounded, hairline border, no filters. Without `src` it renders a labelled placeholder
 * that names the asset id from docs/ASSETS.md.
 */
export function PhotoFrame({
  src,
  alt,
  assetId,
  ratio = "4/3",
  radius = "xl",
  priority,
  className = "",
}: {
  src?: string;
  alt: string;
  assetId?: string;
  ratio?: string;
  radius?: "md" | "lg" | "xl";
  priority?: boolean;
  className?: string;
}) {
  const r = radius === "md" ? "rounded-md" : radius === "lg" ? "rounded-lg" : "rounded-xl";
  return (
    <figure className={`media-reveal parallax relative overflow-hidden border border-line bg-bg-alt ${r} ${className}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority={priority} />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <div>
            <svg viewBox="0 0 24 24" className="mx-auto size-7 text-ink-3" fill="none" aria-hidden>
              <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="9" cy="10" r="1.8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M4 17l5-4 4 3 3-2 4 3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <p className="mt-2 text-small font-medium text-ink-2">{alt}</p>
            {assetId && <p className="mt-1 text-tiny text-ink-3">Asset {assetId} · see docs/ASSETS.md</p>}
          </div>
        </div>
      )}
    </figure>
  );
}
