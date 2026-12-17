import type { Post } from "../types";

// Sample post (our own words). Topic reference shared by Omkar, 17 Dec.
const post: Post = {
  slug: "types-of-backlinks",
  title: "Types of backlinks: which help your SEO and which are risky",
  description: "Not every link to your website counts the same. Here is how to tell a useful backlink from a risky one, with a simple checklist for small businesses.",
  category: "seo-basics",
  author: "amit",
  date: "2026-12-15",
  cover: { art: "backlinks" },
  summary: [
    "A backlink is a link from another website to yours. Google uses good ones as a sign that people trust you.",
    "The best links come from real, relevant websites that link to you because your page helps their readers.",
    "Bought links, link swaps and mass directory listings can do more harm than good. Quality beats quantity every time.",
  ],
  body: [
    { type: "p", text: "If you have spoken to an SEO agency, you have probably heard that you need **more backlinks**. That is half true. A few good links from the right places can lift your rankings. A pile of cheap links from the wrong places can drag them down, or simply waste your money." },
    { type: "p", text: "This guide explains the main types of backlinks in plain English, which ones are worth your time, and how to check a link before you agree to it." },

    { type: "h2", text: "What is a backlink, exactly?" },
    { type: "p", text: "A backlink is any link on another website that points to a page on your website. When a local news site mentions your bakery and links to your menu, that is a backlink. When your supplier lists you as a stockist, that is a backlink too." },
    { type: "p", text: "Google treats links a bit like recommendations. One recommendation from a respected source is worth more than a hundred from strangers. That is why the **source**, the **context** and the **reason** for a link matter more than the number of links." },

    { type: "h2", text: "The main types of backlinks" },
    { type: "p", text: "There is no single official list, but it helps to look at every link in four ways: how it is tagged, how you got it, where it sits on the page, and what kind of site it comes from." },
    {
      type: "table",
      head: ["Look at", "Examples", "What it tells you"],
      rows: [
        ["How it is tagged", "Normal (followed), nofollow, sponsored, user-generated", "How the other site describes its link to you"],
        ["How you got it", "Earned, asked for, paid, swapped", "Whether the link would exist without you pushing for it"],
        ["Where it sits", "Inside an article, in a list, in a footer, in a profile", "How visible and natural the link is"],
        ["Who links", "News site, local directory, supplier, forum, blog", "How trusted and relevant the source is"],
      ],
    },
    { type: "p", text: "One link can be several of these at once. A mention in a local magazine article can be earned, editorial, inside the text and followed, all at the same time. That is the best kind." },

    { type: "h3", text: "Followed links" },
    { type: "p", text: "A normal link with no special tag is called a followed (or dofollow) link. Search engines can follow it and count it as a vote for your page. Most links you earn naturally are followed." },
    { type: "h3", text: "Nofollow, sponsored and user-generated links" },
    { type: "p", text: "Websites can add a small tag to a link to say how they feel about it. `rel=\"nofollow\"` means they do not want to vouch for it. `rel=\"sponsored\"` means it was paid for. `rel=\"ugc\"` means a user posted it, for example in a comment or forum." },
    { type: "p", text: "These links still send real visitors and help people find you. Do not ignore a nofollow mention on a well-known site. It can bring more customers than a followed link from a site nobody reads." },

    { type: "h2", text: "Which backlinks are the most useful?" },
    { type: "p", text: "The most useful links share three things: the site is relevant to what you do, real people read it, and the link sends them somewhere genuinely helpful on your site." },
    {
      type: "table",
      head: ["Type", "Usual value", "Good when", "Watch out for"],
      rows: [
        ["Local news or magazine", "High", "They cover your business, event or opinion", "Paying for a story that is really an ad"],
        ["Editorial in an article", "High", "The link explains something in the text", "Links squeezed into unrelated posts"],
        ["Suppliers and partners", "Good", "You really work together", "Swapping links with everyone you meet"],
        ["Local directories", "Low to good", "Trusted, reviewed, relevant to your trade", "Hundreds of low-quality directories"],
        ["Industry associations", "Good", "You are a real member", "Paid badges with no real membership"],
        ["Forums and comments", "Low", "You genuinely help someone", "Posting links just to get links"],
      ],
    },

    { type: "h2", text: "Which backlinks are risky?" },
    { type: "p", text: "Risky links are usually made in bulk, have nothing to do with your business, or exist only to try to fool search engines. Common warning signs:" },
    {
      type: "list",
      items: [
        "Packages that promise \"500 backlinks for $49\" or a guaranteed ranking.",
        "Links from websites in other languages or industries that have nothing to do with you.",
        "Networks of blogs that exist only to sell links.",
        "Large link swaps (\"I'll link to you if you link to me\") with unrelated businesses.",
        "Thin pages full of links and almost no real content.",
        "The exact same keyword as link text over and over, like \"best plumber Toronto\".",
      ],
    },
    { type: "note", title: "One bad link is not a disaster", text: "Every website picks up a few odd links over time. Google mostly ignores them. The problem starts when you build lots of them on purpose. Stop the pattern and focus on earning useful links instead." },

    { type: "h2", text: "How to check a backlink before you say yes" },
    { type: "p", text: "Before you pay for, ask for or accept a link, run through this quick check. If a link would still make sense with no search engines at all, it is probably a good one." },
    {
      type: "steps",
      items: [
        { title: "Is it relevant?", text: "Does the page talk about something close to your business, area or customers?" },
        { title: "Do real people read it?", text: "Does the site have real articles, real visitors and a real business behind it?" },
        { title: "Is the page good?", text: "Is it readable, up to date and not stuffed with dozens of other paid links?" },
        { title: "Where is the link?", text: "Inside a useful sentence is best. Buried in a footer or a long list of links is weak." },
        { title: "Where does it send people?", text: "Does your page answer what the reader was looking for when they clicked?" },
        { title: "Is it honest?", text: "If it was paid for, is it tagged as sponsored? Hidden paid links are the riskiest kind." },
        { title: "Write it down", text: "Keep a simple list of the links you get, where they came from and why. It makes future checks easy." },
      ],
    },

    { type: "h2", text: "Do backlinks still matter in 2026?" },
    { type: "p", text: "Yes, but they are one part of the picture, not a magic switch. For most small businesses, a complete [Google Business Profile](/services/local-seo), steady reviews and a fast, clear website usually move the needle faster than chasing links." },
    { type: "p", text: "Good links tend to follow good work: helpful pages, local involvement and real relationships. That is also what AI search tools pick up on when they decide which businesses to mention." },

    { type: "h2", text: "Simple ways for small businesses to earn good links" },
    {
      type: "list",
      items: [
        "Ask suppliers, partners and brands you stock to list you on their \"where to buy\" or \"partners\" page.",
        "Join your local chamber of commerce or trade association and make sure your profile links to your site.",
        "Sponsor or help at a local event, team or charity that lists its supporters.",
        "Share a useful guide or local data (prices, seasonal tips, a checklist) that others want to point to.",
        "Tell local news sites and bloggers about real news: a new location, an award, a community project.",
      ],
    },

    { type: "h2", text: "The bottom line" },
    { type: "p", text: "Focus on links that a real customer might click. Earn them through good work and real relationships, skip anything sold in bulk, and check every paid placement before you agree to it. A handful of honest, relevant links beats hundreds of cheap ones." },
    { type: "p", text: "Not sure where your website stands? [Run a free growth check](/#check) and we will show you what is helping and what is holding you back." },
  ],
  faq: [
    { q: "What are the main types of backlinks?", a: "The simplest split is earned links (someone links to you because your page is useful), asked-for links (partners, directories, associations) and self-made links (profiles, comments, forums). Earned links are the most valuable. Self-made links should be used sparingly." },
    { q: "What is the difference between a dofollow and a nofollow link?", a: "A dofollow (normal) link can pass trust to your page. A nofollow link tells search engines the site does not vouch for it. Both can send you real visitors, so both have value." },
    { q: "Are paid backlinks bad?", a: "Paying for advertising is fine, but the link should be tagged as sponsored. Buying hidden links to boost rankings breaks Google's rules and can hurt your site." },
    { q: "How many backlinks does a small business need?", a: "There is no magic number. A few relevant links from local and industry sites, plus a strong Google Business Profile and good reviews, is usually enough to compete locally." },
    { q: "How do I know if a backlink is bad?", a: "Ask whether the site is relevant, whether real people read it and whether the link would exist without search engines. If the answer is no to all three, it is not worth having." },
  ],
};

export default post;
