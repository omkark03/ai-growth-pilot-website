import { InstagramLogo, ArrowUpRight, Play } from "@phosphor-icons/react/dist/ssr";
import type { Service } from "@/content/services";
import { ExternalLink } from "@/components/ui/ExternalLink";

/**
 * Link to the service's Instagram reel. Never embedded: it opens Instagram in a new tab.
 * - card: reel-shaped tile for service pages
 * - inline: one line for lists
 */
export function ReelLink({ reel, variant = "inline" }: { reel: Service["reel"]; variant?: "card" | "inline" }) {
  if (variant === "inline")
    return (
      <ExternalLink href={reel.href} className="group inline-flex items-center gap-2 text-small font-medium text-ink-2 hover:text-ink">
        <InstagramLogo className="size-4 shrink-0" aria-hidden />
        <span className="underline decoration-line underline-offset-4 group-hover:decoration-ink-3">Watch: {reel.title}</span>
        <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
      </ExternalLink>
    );

  return (
    <ExternalLink
      href={reel.href}
      className="group flex items-center gap-5 rounded-lg border border-line bg-surface p-3 pr-6 transition-shadow duration-300 hover:shadow-md"
    >
      <span aria-hidden className="relative grid aspect-[9/16] w-24 shrink-0 place-items-center overflow-hidden rounded-md bg-brand-deep text-brand-ink">
        <span className="absolute inset-x-2 top-2.5 font-display text-[11px] font-semibold leading-tight opacity-90">{reel.title}</span>
        <span className="grid size-9 place-items-center rounded-full bg-white/20 backdrop-blur transition-transform duration-300 group-hover:scale-110">
          <Play className="size-4" weight="fill" />
        </span>
        <InstagramLogo className="absolute bottom-2 right-2 size-3.5 opacity-80" />
      </span>
      <span className="flex-1">
        <span className="text-tiny text-ink-3">60-second explainer</span>
        <span className="mt-1 block font-display text-[18px] font-semibold leading-snug">{reel.title}</span>
        <span className="mt-2 inline-flex items-center gap-1.5 text-small font-semibold text-brand">
          Watch on Instagram <ArrowUpRight className="size-3.5" aria-hidden />
        </span>
      </span>
    </ExternalLink>
  );
}
