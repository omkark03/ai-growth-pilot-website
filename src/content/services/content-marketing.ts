import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Content marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "content-marketing",
  name: "Content marketing",
  group: "get-found",
  line: "Helpful articles and pages that answer what your customers ask.",
  reel: { title: "Why content still wins customers", href: defaultReel },
  intro: "[[Two or three sentences on what content marketing is, who it helps and the result a local business can expect.]]",
  includes: ["Content plan from real customer questions", "Blog posts and guides", "Service and FAQ pages", "Repurposed for social"],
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
