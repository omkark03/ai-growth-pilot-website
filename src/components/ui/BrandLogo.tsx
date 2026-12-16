/* eslint-disable @next/next/no-img-element */

/**
 * Logo that follows the active palette.
 * Files: public/brand/logo-{neutral|premium|coral}[dark].png (cut from Omkar's two logos;
 * neutral is a mono version until Amit picks a palette).
 * `tone="dark"` = for dark backgrounds (footer CTA band).
 * Replace PNGs with SVGs when vector files arrive; nothing else changes.
 */
export function BrandLogo({ tone = "light", height = 36, className = "" }: { tone?: "light" | "dark"; height?: number; className?: string }) {
  const suffix = tone === "dark" ? "dark" : "";
  const files: [string, string][] = [
    ["neutral", tone === "dark" ? "premiumdark" : "neutral"],
    ["premium", `premium${suffix}`],
    ["coral", `coral${suffix}`],
  ];
  return (
    <span className={`inline-flex items-center ${className}`} style={{ height }}>
      {files.map(([theme, file]) => (
        <img
          key={theme}
          src={`/brand/logo-${file}.png`}
          alt={theme === "neutral" ? "AI Growth Pilot" : ""}
          aria-hidden={theme === "neutral" ? undefined : true}
          className={`logo-${theme} h-full w-auto`}
          width={Math.round(height * 6.57)}
          height={height}
        />
      ))}
    </span>
  );
}
