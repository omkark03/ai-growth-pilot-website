import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Social media management: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "social-media-management",
  name: "Social media management",
  group: "social",
  line: "Regular posts that look like you, not a template.",
  reel: { title: "What good social media looks like for a local business", href: defaultReel },
  intro: "[[Two or three sentences on what social media management is, who it helps and the result a local business can expect.]]",
  includes: ["Monthly content calendar", "Posts, stories and reels", "Captions and hashtags", "Comment and DM replies"],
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
