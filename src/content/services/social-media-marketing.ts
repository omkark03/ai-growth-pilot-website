import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Social media marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "social-media-marketing",
  name: "Social media marketing",
  group: "social",
  line: "Paid reach on Facebook, Instagram, LinkedIn, X, YouTube and Pinterest.",
  reel: { title: "Organic vs paid social, explained", href: defaultReel },
  intro: "[[Two or three sentences on what social media marketing is, who it helps and the result a local business can expect.]]",
  includes: ["Campaigns on Facebook and Instagram", "LinkedIn, X, YouTube and Pinterest", "Audience and retargeting setup", "Creative testing"],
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
