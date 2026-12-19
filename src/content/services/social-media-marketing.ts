import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Social media marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "social-media-marketing",
  name: "Social media marketing",
  group: "social",
  line: "Paid reach on Facebook, Instagram, LinkedIn, X, YouTube and Pinterest, tuned by AI.",
  aiEdge: ["Platform AI targeting (Advantage+, Performance Max) set up properly", "Many ad versions tested at once", "Every lead answered in seconds by an AI follow-up"],
  impact: "Ads put you in front of the exact people who need you this week, and you can see what every dollar brought in.",
  reel: { title: "Organic vs paid social, explained", href: defaultReel },
  intro: "[[Paid campaigns on Facebook, Instagram, LinkedIn, X, YouTube and Pinterest that reach the right people near you before they start searching. Every dollar tracked to leads and sales.]]",
  includes: ["Campaigns on Facebook and Instagram", "LinkedIn, X, YouTube and Pinterest", "Audience and retargeting setup", "Creative testing"],
  forWho: "[[Who it's for: Businesses ready to grow faster than organic posting allows.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. Campaigns live in 7 to 10 days.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Campaigns live in 7 to 10 days. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
