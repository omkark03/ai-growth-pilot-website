import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Website design: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "website-design",
  name: "Website design",
  group: "websites",
  line: "A fast, clear website that turns visitors into calls and bookings.",
  reel: { title: "What makes a website bring in customers?", href: defaultReel },
  intro: "[[Two or three sentences on what website design is, who it helps and the result a local business can expect.]]",
  includes: ["Designed for phones first", "Loads in under 2 seconds", "Call, WhatsApp and form built in", "Ready for Google from day one"],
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
