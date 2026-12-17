import { Fragment } from "react";

/**
 * Renders content text.
 * [[part]] = placeholder (highlighted in preview). {{part}} = accent words (blue to cyan gradient).
 */
export function T({ children }: { children: string }) {
  const parts = children.split(/(\[\[.*?\]\]|\{\{.*?\}\})/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[[") ? (
          <span key={i} className="ph" title="Placeholder: replace before launch">
            {p.slice(2, -2)}
          </span>
        ) : p.startsWith("{{") ? (
          <span key={i} className="text-grad">
            {p.slice(2, -2)}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** Plain text without placeholder or accent markers (for attributes like href, alt). */
export const plain = (s: string) => s.replace(/\[\[|\]\]|\{\{|\}\}/g, "");
