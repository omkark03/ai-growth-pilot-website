import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Website design: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "website-design",
  name: "Website design",
  group: "websites",
  line: "A fast website with an AI assistant built in, that turns visitors into calls and bookings.",
  aiEdge: ["AI chatbot answers visitors 24/7 and books them in", "AI-written first drafts of every page, edited by a person", "Built so ChatGPT and Google's AI can read and quote it"],
  impact: "Most people check your website before they call. A slow or dated site quietly sends them to a competitor.",
  reel: { title: "What makes a website bring in customers?", href: defaultReel },
  intro: "[[A fast, mobile-first website built around one job: turning visitors into calls, bookings and quote requests. We write the pages, set up Google from day one and connect every enquiry to your phone.]]",
  includes: ["Designed for phones first", "Loads in under 2 seconds", "Call, WhatsApp and form built in", "Ready for Google from day one"],
  forWho: "[[Who it's for: Businesses whose current site is slow, outdated, hard to use on a phone, or simply doesn't bring in enquiries.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. 2 to 3 weeks from content to launch.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[2 to 3 weeks from content to launch. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
