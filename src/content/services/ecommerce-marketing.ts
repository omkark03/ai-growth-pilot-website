import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Ecommerce marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "ecommerce-marketing",
  name: "Ecommerce marketing",
  group: "ads-leads",
  line: "More sales on Amazon, Flipkart and your own store.",
  reel: { title: "How to sell more on Amazon", href: defaultReel },
  intro: "[[Two or three sentences on what ecommerce marketing is, who it helps and the result a local business can expect.]]",
  includes: ["Listing optimisation", "Marketplace ads", "Product photos and A+ content", "Store and sales reporting"],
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
