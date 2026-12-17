import { Fragment } from "react";

/**
 * Renders content text.
 * [[part]] = dummy text to replace before launch (shown as normal text; search the content files for "[[").
 * {{part}} = accent words (blue to cyan gradient).
 */
export function T({ children }: { children: string }) {
  const parts = children.split(/(\[\[.*?\]\]|\{\{.*?\}\})/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[[") ? (
          <Fragment key={i}>{p.slice(2, -2)}</Fragment>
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
