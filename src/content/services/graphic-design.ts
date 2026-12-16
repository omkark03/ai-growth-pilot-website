import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Graphic design: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "graphic-design",
  name: "Graphic design",
  group: "brand",
  line: "Flyers, menus, posts and signs that look professional.",
  reel: { title: "Good design vs. cheap design", href: defaultReel },
  intro: "[[Two or three sentences on what graphic design is, who it helps and the result a local business can expect.]]",
  includes: ["Social media graphics", "Flyers and menus", "Signage and banners", "Ad creatives"],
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
