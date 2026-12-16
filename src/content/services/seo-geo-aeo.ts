import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// SEO, GEO, AEO, AIO and SXO: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "seo-geo-aeo",
  name: "SEO, GEO, AEO, AIO and SXO",
  group: "get-found",
  line: "Get found on Google and in AI answers like ChatGPT and Gemini.",
  reel: { title: "What are GEO and AEO? SEO for AI search", href: defaultReel },
  intro: "[[Two or three sentences on what seo, geo, aeo, aio and sxo is, who it helps and the result a local business can expect.]]",
  includes: ["Technical SEO fixes", "Content built for Google and AI answers", "Schema and structured data", "Search experience (SXO) improvements"],
  forWho: "[[Who this is for: the kind of business and the problem they have before working with us.]]",
  steps: [
    { name: "We look at where you are", body: "[[What we check first and what you get from that review.]]" },
    { name: "We set it up", body: "[[What we build or change, and how long it takes.]]" },
    { name: "We run and report", body: "[[What happens every month and how you see results.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Answer.]]" },
    { q: "[[How much does it cost?]]", a: "[[Answer.]]" },
    { q: "[[Do I need a contract?]]", a: "[[Answer.]]" },
  ],
};

export default service;
