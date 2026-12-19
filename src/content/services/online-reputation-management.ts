import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Online reputation management: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "online-reputation-management",
  name: "Online reputation management",
  group: "get-found",
  line: "More good reviews, and a calm AI-drafted reply to every bad one.",
  aiEdge: ["AI review request messages after each job", "AI reply drafts, you approve", "AI alerts when a bad review lands"],
  impact: "Reviews are the first thing people compare. A few recent 5-star reviews can win the call over a cheaper competitor.",
  reel: { title: "How reviews decide who gets the call", href: defaultReel },
  intro: "[[More five-star reviews, and a calm, professional reply to every review, good or bad. We set up a simple system that asks every happy customer and watches your reputation across Google, Facebook and Yelp.]]",
  includes: ["Review request system", "Replies to every review", "Review monitoring across sites", "Review widgets on your website"],
  forWho: "[[Who it's for: Businesses with few or old reviews, or a bad review that's costing them customers.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. New reviews in the first week.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[New reviews in the first week. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
