import Link from "next/link";
import { Fragment } from "react";
import { T } from "@/components/ui/T";
import { extProps } from "@/content/links";

/** Renders blog inline markup: **bold**, `code`, [text](href). Everything else goes through <T>. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>;
        if (p.startsWith("`") && p.endsWith("`"))
          return (
            <code key={i} className="rounded-xs bg-bg-alt px-1.5 py-0.5 font-mono text-[0.88em] text-ink">
              {p.slice(1, -1)}
            </code>
          );
        const link = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "font-medium text-accent-text underline decoration-accent-text/30 underline-offset-4 transition-colors hover:decoration-accent-text";
          return href.startsWith("http") ? (
            <a key={i} href={href} {...extProps(href)} className={cls}>
              {label}
            </a>
          ) : (
            <Link key={i} href={href} className={cls}>
              {label}
            </Link>
          );
        }
        return p ? (
          <Fragment key={i}>
            <T>{p}</T>
          </Fragment>
        ) : null;
      })}
    </>
  );
}
