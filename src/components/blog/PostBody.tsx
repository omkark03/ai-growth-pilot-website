import type { Block } from "@/content/blog";
import { headingId } from "@/content/blog";
import { Inline } from "./Inline";

/** Renders a post's blocks. One switch, one look per block type. */
export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[17px] leading-[1.75] text-ink-2">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="mt-5">
                <Inline text={b.text} />
              </p>
            );
          case "h2":
            return (
              <h2 key={i} id={headingId(b.text)} className="anchor mt-14 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-tight tracking-[-0.025em] text-ink">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-9 font-display text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">
                {b.text}
              </h3>
            );
          case "list":
            return (
              <ul key={i} className="mt-5 grid gap-2.5">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-signal" />
                    <span>
                      <Inline text={it} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "steps":
            return (
              <ol key={i} className="mt-6 grid gap-3">
                {b.items.map((it, n) => (
                  <li key={it.title} className="flex gap-4 rounded-md border border-line bg-surface px-5 py-4">
                    <span aria-hidden className="font-display text-[15px] font-semibold tabular-nums text-accent-text">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <strong className="font-semibold text-ink">{it.title}</strong> <Inline text={it.text} />
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={i} className="mt-7 overflow-x-auto rounded-md border border-line bg-surface">
                <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-normal">
                  <thead>
                    <tr className="bg-bg-alt">
                      {b.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold text-ink">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r.join()} className="border-t border-line align-top">
                        {r.map((c, k) => (
                          <td key={k} className={`px-4 py-3 ${k === 0 ? "font-medium text-ink" : ""}`}>
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            return (
              <aside key={i} className="mt-7 rounded-md border-l-[3px] border-accent bg-tint/60 px-5 py-4">
                <p className="font-semibold text-ink">{b.title}</p>
                <p className="mt-1">
                  <Inline text={b.text} />
                </p>
              </aside>
            );
        }
      })}
    </div>
  );
}
