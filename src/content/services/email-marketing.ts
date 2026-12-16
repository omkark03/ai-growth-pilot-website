import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Email marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "email-marketing",
  name: "Email marketing",
  group: "ads-leads",
  line: "Emails that bring past customers back.",
  reel: { title: "Is email marketing still worth it?", href: defaultReel },
  intro: "[[Two or three sentences on what email marketing is, who it helps and the result a local business can expect.]]",
  includes: ["List setup and sign-up forms", "Monthly newsletters", "Automated follow-ups", "Open and click reporting"],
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
