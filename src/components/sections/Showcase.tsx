import { work as showcase } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T, plain } from "@/components/ui/T";

type Item = (typeof showcase.rowA)[number];

const toneBg: Record<string, string> = {
  tint: "bg-tint",
  alt: "bg-bg-alt",
  brand: "bg-brand",
};

/** Placeholder project card: a browser frame with a fake page layout.
 *  Swap the inner mock for <Image src=... /> when real screenshots exist. */
function Card({ item, hidden }: { item: Item; hidden?: boolean }) {
  const dark = item.tone === "brand";
  return (
    <li className="w-[300px] shrink-0 sm:w-[400px]" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : plain(item.name)}>
      <div className={`overflow-hidden rounded-[22px] ${toneBg[item.tone]} p-4 sm:p-5`}>
        <div className="overflow-hidden rounded-xl bg-surface shadow-[0_18px_40px_-24px_rgb(0_0_0/0.45)]">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <i className="size-2 rounded-full bg-line" />
            <i className="size-2 rounded-full bg-line" />
            <i className="size-2 rounded-full bg-line" />
          </div>
          <div aria-hidden className="grid aspect-[16/9] grid-cols-[1.2fr_1fr] gap-3 p-4">
            <div className="flex flex-col justify-center gap-2">
              <span className="h-2.5 w-4/5 rounded bg-ink/80" />
              <span className="h-2.5 w-3/5 rounded bg-ink/80" />
              <span className="mt-1 h-1.5 w-full rounded bg-line" />
              <span className="h-1.5 w-5/6 rounded bg-line" />
              <span className="mt-2 h-4 w-16 rounded-full bg-brand" />
            </div>
            <div className="rounded-lg bg-bg-alt" />
          </div>
          <p className="border-t border-line px-4 py-3 font-display text-[17px] font-semibold tracking-[-0.01em]">
            <T>{item.result}</T>
          </p>
        </div>
        <div className={`mt-3.5 flex items-baseline justify-between gap-3 text-sm ${dark ? "text-brand-ink" : ""}`}>
          <span className="font-semibold">
            <T>{item.name}</T>
          </span>
          <span className={dark ? "text-brand-ink/75" : "text-ink-2"}>{item.type}</span>
        </div>
      </div>
    </li>
  );
}

function Row({ items, reverse, dur }: { items: Item[]; reverse?: boolean; dur: string }) {
  // Items are rendered twice so the loop is seamless; the copy is hidden from screen readers.
  return (
    <div className="marquee-wrap overflow-hidden">
      <ul
        className="marquee flex w-max gap-4"
        data-reverse={reverse ? "" : undefined}
        style={{ ["--dur" as string]: dur }}
      >
        {items.map((it, i) => (
          <Card key={`a${i}`} item={it} />
        ))}
        {items.map((it, i) => (
          <Card key={`b${i}`} item={it} hidden />
        ))}
      </ul>
    </div>
  );
}

export function Showcase() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24 py-16 sm:py-24">
      <div className="container-site mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="work-title" strong={showcase.title} quiet={showcase.quiet} />
        <p className="max-w-xs text-small text-ink-3">{showcase.note}</p>
      </div>
      <div className="flex flex-col gap-4 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <Row items={showcase.rowA} dur="70s" />
        <Row items={showcase.rowB} dur="80s" reverse />
      </div>
    </section>
  );
}
