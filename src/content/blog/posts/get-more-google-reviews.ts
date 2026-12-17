import type { Post } from "../types";

// Sample post (our own words). Replace or edit when the final content arrives.
const post: Post = {
  slug: "get-more-google-reviews",
  title: "How to get more Google reviews (without breaking the rules)",
  description: "Reviews win you clicks, calls and a better spot on Google Maps. Here is a simple, honest system to get more of them every week.",
  category: "reviews",
  author: "amit",
  date: "2026-12-02",
  cover: { art: "reviews" },
  summary: [
    "Most happy customers will leave a review. They just need to be asked at the right moment, with a direct link.",
    "Ask everyone, not only the people you think will be happy. Filtering who you ask breaks Google's rules.",
    "Reply to every review, good or bad, within a couple of days. Future customers read your replies too.",
  ],
  body: [
    { type: "p", text: "When people compare two local businesses, reviews are often the tie-breaker. More recent, detailed reviews also help you rank higher on Google Maps. Yet most businesses get far fewer reviews than they could, simply because they never ask." },

    { type: "h2", text: "Why Google reviews matter so much" },
    {
      type: "list",
      items: [
        "**Trust:** people read reviews before they call, book or visit.",
        "**Ranking:** recent, steady reviews are one of the signals Google uses for local results.",
        "**Clicks:** a 4.8 star rating with 120 reviews stands out next to a 4.2 with 9.",
        "**Feedback:** reviews tell you what customers love and what to fix.",
      ],
    },

    { type: "h2", text: "The rules you must not break" },
    { type: "p", text: "Google is strict about reviews. These things can get reviews removed or your profile restricted:" },
    {
      type: "table",
      head: ["Do not", "Why"],
      rows: [
        ["Offer discounts or gifts for reviews", "Incentivised reviews are against Google's policy"],
        ["Only ask customers you know are happy", "\"Review gating\" is not allowed. Ask everyone the same way"],
        ["Write reviews for yourself or ask staff to", "Fake reviews get removed and can lead to penalties"],
        ["Buy reviews", "Easy for Google to spot, and illegal in some places"],
      ],
    },

    { type: "h2", text: "A simple system that works" },
    {
      type: "steps",
      items: [
        { title: "Get your direct review link.", text: "In your Google Business Profile, click \"Ask for reviews\" and copy the short link. It opens the review box in one tap." },
        { title: "Ask at the happy moment.", text: "Right after the job is done, the order is picked up or the customer says thank you." },
        { title: "Make it personal.", text: "\"Hi Priya, thanks again for today. If you have a minute, a quick Google review really helps a small business like ours.\"" },
        { title: "Send it where they already are.", text: "Text or WhatsApp usually works better than email. Add the link to receipts and invoices too." },
        { title: "Follow up once.", text: "A single friendly reminder a few days later is fine. More than that feels pushy." },
        { title: "Make it a habit.", text: "Ask every customer, every week. Steady reviews beat a burst once a year." },
      ],
    },
    { type: "note", title: "Put it on autopilot", text: "A simple automation can text every customer a thank-you and your review link after each job. That is one of the first things we set up for clients, because it keeps reviews coming in without anyone remembering to ask." },

    { type: "h2", text: "How to reply to reviews" },
    { type: "p", text: "Reply to every review within a couple of days. Thank people by name and mention what they bought or what you did. For a bad review, stay calm, apologise for the experience, and offer to sort it out offline. Future customers care more about how you handle problems than about a perfect score." },

    { type: "h2", text: "What to do next" },
    { type: "p", text: "Copy your review link today and send it to your last ten customers. Then pick one moment in your process where asking becomes automatic. If you want it set up for you, see our [online reputation management](/services/online-reputation-management) service." },
  ],
  faq: [
    { q: "Is it okay to ask customers for Google reviews?", a: "Yes. Google encourages you to ask. What is not allowed is offering rewards for reviews or only asking customers you expect to be happy." },
    { q: "How many Google reviews do I need?", a: "Enough to look active and trusted next to your competitors. A steady few every month matters more than a big total." },
    { q: "Can I remove a bad Google review?", a: "Only if it breaks Google's policies, for example spam or a fake review. Otherwise, the best move is a calm, helpful public reply." },
    { q: "Should I reply to every review?", a: "Yes. It shows you care, gives context to unhappy reviews and reminds future customers that a real person runs the business." },
  ],
};

export default post;
