// Blog content model. Kept as plain data so a CMS can replace these files later
// without touching the page components.

/**
 * Inline text in any block supports a tiny markup:
 * **bold**, `code`, [link text](/path or https://...). {{...}} and [[...]] work as everywhere else.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string } // becomes a section in "On this page"
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] } // numbered list with bold lead-ins
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; title: string; text: string }; // highlighted tip box

export type CategoryId = "seo-basics" | "local-seo" | "reviews";

export type Category = { id: CategoryId; name: string; line: string };

export type Author = { id: string; name: string; role: string; bio: string; initials: string };

/** Cover: a drawn illustration (until real photos arrive) or an image in /public/images/blog. */
export type Cover = { art: "backlinks" | "maps" | "reviews" } | { src: string; alt: string };

export type Post = {
  slug: string;
  title: string;
  /** One or two lines: card text, page intro and meta description. */
  description: string;
  category: CategoryId;
  author: string;
  /** ISO date, e.g. "2026-12-15" */
  date: string;
  cover: Cover;
  /** Short answer shown in a box at the top of the post. */
  summary: string[];
  body: Block[];
  faq: { q: string; a: string }[];
};
