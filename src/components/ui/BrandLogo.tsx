/* eslint-disable @next/next/no-img-element */

/**
 * AI Growth Pilot logo (eagle + wordmark), vector files from the logo kit.
 * Files: public/brand/logo.svg (light backgrounds), logo-dark.svg (dark backgrounds).
 */
const RATIO = 1910.07 / 280; // width / height of the horizontal lockup

export function BrandLogo({ tone = "light", height = 36, className = "" }: { tone?: "light" | "dark"; height?: number; className?: string }) {
  return (
    <img
      src={tone === "dark" ? "/brand/logo-dark.svg" : "/brand/logo.svg"}
      alt="AI Growth Pilot"
      width={Math.round(height * RATIO)}
      height={height}
      className={`h-auto w-auto shrink-0 ${className}`}
      style={{ height }}
    />
  );
}
