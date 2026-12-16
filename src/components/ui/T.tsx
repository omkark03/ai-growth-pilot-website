import { Fragment } from "react";

/** Renders text; any [[part]] becomes a highlighted placeholder. */
export function T({ children }: { children: string }) {
  const parts = children.split(/(\[\[.*?\]\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[[") ? (
          <span key={i} className="ph" title="Placeholder: replace before launch">
            {p.slice(2, -2)}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** Plain text without placeholder markers (for attributes like href, alt). */
export const plain = (s: string) => s.replace(/\[\[|\]\]/g, "");
