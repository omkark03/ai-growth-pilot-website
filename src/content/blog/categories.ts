import type { Category } from "./types";

/** Topics shown as filters on /blog. A topic with no posts is hidden automatically. */
export const categories: Category[] = [
  { id: "local-seo", name: "Local SEO", line: "Google Maps, your Business Profile and the local pack." },
  { id: "reviews", name: "Reviews", line: "Getting more reviews and answering them well." },
  { id: "seo-basics", name: "SEO basics", line: "How Google ranks pages, in plain English." },
];

export const getCategory = (id: string) => categories.find((c) => c.id === id) ?? categories[0];
