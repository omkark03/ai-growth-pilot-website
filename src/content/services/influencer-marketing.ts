import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Influencer marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "influencer-marketing",
  name: "Influencer marketing",
  group: "social",
  line: "Local creators who already have your customers' attention.",
  reel: { title: "Do micro-influencers work for local businesses?", href: defaultReel },
  intro: "[[Two or three sentences on what influencer marketing is, who it helps and the result a local business can expect.]]",
  includes: ["Creator shortlist in your area", "Outreach and briefs", "Content rights", "Results tracking"],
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
