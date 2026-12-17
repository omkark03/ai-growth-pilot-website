import type { Post } from "../types";

// Sample post (our own words). Replace or edit when the final content arrives.
const post: Post = {
  slug: "not-showing-on-google-maps",
  title: "Why your business isn't showing up on Google Maps (and how to fix it)",
  description: "Customers search \"near me\" and see your competitors instead. These are the most common reasons a business is missing from Google Maps, and what to do about each one.",
  category: "local-seo",
  author: "amit",
  date: "2026-12-08",
  cover: { art: "maps" },
  summary: [
    "Most businesses that are missing from Maps have an unverified, incomplete or inconsistent Google Business Profile.",
    "Google ranks local results on three things: how relevant you are, how close you are, and how well known you are.",
    "Fix the basics first: verify, pick the right categories, match your details everywhere and collect reviews every week.",
  ],
  body: [
    { type: "p", text: "Someone two streets away searches for exactly what you sell. Google shows three businesses on the map. You are not one of them. For any business that serves nearby customers, that top three (the **local pack**) is where most of the calls come from." },
    { type: "p", text: "The good news: the reasons are usually simple, and most of them you can fix in an afternoon." },

    { type: "h2", text: "How Google decides who shows up on Maps" },
    { type: "p", text: "Google looks at three things for every local search:" },
    {
      type: "table",
      head: ["Factor", "What it means", "What you can do"],
      rows: [
        ["Relevance", "Does your profile match what the person searched for?", "Right categories, services and a clear description"],
        ["Distance", "How close are you to the person or the area they searched?", "Correct address or service area"],
        ["Prominence", "How well known and trusted is your business?", "Reviews, photos, links and mentions around the web"],
      ],
    },
    { type: "p", text: "You cannot change where a customer is standing, but you have a lot of control over relevance and prominence." },

    { type: "h2", text: "The 7 most common reasons you are missing" },
    {
      type: "steps",
      items: [
        { title: "Your profile is not verified.", text: "Unverified profiles rarely show up. Check your Google Business Profile dashboard and finish verification first." },
        { title: "The wrong main category.", text: "If you are a plumber listed as \"Contractor\", you will miss plumbing searches. Your primary category matters more than anything else you write." },
        { title: "Missing or thin details.", text: "No hours, no services, no photos and a one-line description tell Google you are not very active." },
        { title: "Your name, address and phone do not match.", text: "If your website, Facebook and directories show different addresses or phone numbers, Google is less sure about you." },
        { title: "Too few reviews, or old ones.", text: "Competitors with steady, recent reviews usually win. A burst of reviews two years ago does not help much today." },
        { title: "Your website does not back it up.", text: "Your site should mention your services and the areas you serve, load fast on phones and link to your profile." },
        { title: "The profile was suspended or duplicated.", text: "Two profiles for one location, or a keyword-stuffed business name, can get you filtered out. Clean up duplicates and use your real name." },
      ],
    },
    { type: "note", title: "Do not add keywords to your business name", text: "\"Northline Plumbing\" is fine. \"Northline Plumbing Best Emergency Plumber Toronto\" breaks Google's guidelines and can get your profile suspended." },

    { type: "h2", text: "A 30-minute checklist to fix it" },
    {
      type: "list",
      items: [
        "Verify your profile and make sure you are the owner.",
        "Set the most accurate primary category, then add 2 to 4 secondary ones.",
        "Fill in hours (including holidays), services, service areas and attributes.",
        "Write a plain description: what you do, who for and where.",
        "Add at least 10 real photos: outside, inside, team and work.",
        "Make your name, address and phone number identical on your website and main directories.",
        "Ask your last 10 happy customers for a review, with a direct link.",
      ],
    },

    { type: "h2", text: "How long does it take to show up?" },
    { type: "p", text: "Fixes like categories and verification can show results within days. Reviews, photos and local links build up over weeks and months. Think of your profile like a shop window: it works best when you keep it fresh, not when you set it up once and forget it." },

    { type: "h2", text: "When to get help" },
    { type: "p", text: "If you have done the basics and still do not appear, something else is usually going on: a duplicate listing, a suspended profile, or strong competitors close by. That is where a proper [local SEO](/services/local-seo) review pays off." },
    { type: "p", text: "Want to know where you stand right now? [Run a free growth check](/#check). It looks at your website and Google profile together." },
  ],
  faq: [
    { q: "Why is my business not showing up on Google Maps?", a: "The most common reasons are an unverified profile, the wrong primary category, missing details, inconsistent contact information and too few recent reviews." },
    { q: "How long does it take to appear on Google Maps?", a: "A newly verified profile can appear within a few days. Ranking in the top three for busy searches usually takes weeks to months of steady work." },
    { q: "Do I need a website to show up on Google Maps?", a: "No, but it helps a lot. A clear website that matches your profile makes Google more confident about what you do and where." },
    { q: "Can I show up in areas where I do not have an office?", a: "Service-area businesses can set the areas they serve, but you will usually rank best close to your real address." },
  ],
};

export default post;
