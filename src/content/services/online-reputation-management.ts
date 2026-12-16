import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Online reputation management: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "online-reputation-management",
  name: "Online reputation management",
  group: "get-found",
  line: "More good reviews, and a calm reply to every bad one.",
  reel: { title: "How reviews decide who gets the call", href: defaultReel },
  intro: "[[Two or three sentences on what online reputation management is, who it helps and the result a local business can expect.]]",
  includes: ["Review request system", "Replies to every review", "Review monitoring across sites", "Review widgets on your website"],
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
