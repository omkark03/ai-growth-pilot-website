// Blog: one file per post in ./posts. Add a post = add a file + one line below.
import type { Block, Post } from "./types";
import { categories } from "./categories";
import backlinks from "./posts/types-of-backlinks";
import googleMaps from "./posts/not-showing-on-google-maps";
import reviews from "./posts/get-more-google-reviews";

export type { Block, Post };
export { categories, getCategory } from "./categories";
export { getAuthor } from "./authors";

/** Page text for /blog. */
export const blogPage = {
  label: "AI Growth Pilot blog",
  title: "Guides to {{getting found.}}",
  intro: "Plain-English guides on Google, reviews and winning more customers. Written for people who run a business.",
  searchPlaceholder: "Search guides",
  latest: "Latest",
  all: "All posts",
  topics: "Browse by topic",
  empty: "No guides match that yet.",
  cta: {
    label: "Put this into practice",
    title: "Want this done for your {{business?}}",
    body: "Book a free call and we'll look at your website and Google profile with you. You get a short plan, with or without us.",
    primary: "Get your free 2027 growth plan",
    secondary: "Check your growth",
  },
};

/** All posts, newest first. */
export const posts: Post[] = [backlinks, googleMaps, reviews].sort((a, b) => b.date.localeCompare(a.date));

export const postHref = (slug: string) => `/blog/${slug}`;
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Topics that have at least one post, with their posts. */
export const topics = categories.map((c) => ({ ...c, posts: posts.filter((p) => p.category === c.id) })).filter((t) => t.posts.length);

/** Words per minute for the read time shown on cards. */
const WPM = 230;
const blockText = (b: Block): string =>
  b.type === "list" ? b.items.join(" ") : b.type === "steps" ? b.items.map((i) => `${i.title} ${i.text}`).join(" ") : b.type === "table" ? [b.head, ...b.rows].flat().join(" ") : b.type === "note" ? `${b.title} ${b.text}` : b.text;
export const readMinutes = (p: Post) => {
  const words = [p.summary.join(" "), ...p.body.map(blockText), ...p.faq.map((f) => `${f.q} ${f.a}`)].join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / WPM));
};

export const formatDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Heading id used for "On this page" links. */
export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/\{\{|\}\}|\[\[|\]\]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
