import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Local SEO: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "local-seo",
  name: "Local SEO",
  group: "get-found",
  line: "Show up in Google Maps when people nearby search for what you do.",
  reel: { title: "What is Local SEO and why it matters", href: defaultReel },
  intro: "[[Two or three sentences on what local seo is, who it helps and the result a local business can expect.]]",
  includes: ["Google Business Profile set up and managed", "Service-area pages", "Local citations and listings", "Monthly ranking report"],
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
