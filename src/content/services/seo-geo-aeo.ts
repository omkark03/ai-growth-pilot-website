import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// SEO, GEO, AEO, AIO and SXO: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "seo-geo-aeo",
  name: "SEO, GEO, AEO, AIO and SXO",
  group: "get-found",
  line: "Be the business AI recommends. Get found on Google and in ChatGPT and Gemini answers.",
  aiEdge: ["Pages written as clear answers AI tools can quote", "Structured data so AI understands your services, prices and area", "Monthly check of what ChatGPT, Gemini and Perplexity say about you"],
  impact: "Search now happens on Google and inside ChatGPT and Gemini. If AI doesn't know you, it recommends someone else.",
  reel: { title: "What are GEO and AEO? SEO for AI search", href: defaultReel },
  intro: "[[Search is changing: people now ask Google, ChatGPT and Gemini for recommendations. We make your site easy for both search engines and AI answers to understand and trust, so you get named in the results and the answers.]]",
  includes: ["Technical SEO fixes", "Content built for Google and AI answers", "Schema and structured data", "Search experience (SXO) improvements"],
  forWho: "[[Who it's for: Businesses that want long-term traffic from Google and to be recommended by AI assistants.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. 3 to 6 months for steady growth.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[3 to 6 months for steady growth. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
