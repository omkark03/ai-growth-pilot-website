// Products: edit names and text here. Each product gets its own page at /products/<slug>.
// [[...]] = placeholder (shows yellow in preview).

export type Product = {
  slug: string;
  name: string;
  line: string;
  intro: string;
  features: { name: string; body: string }[];
  cta: string;
};

export const productsIntro = {
  title: "Our products.",
  quiet: "Tools we built for local businesses.",
  intro: "[[One or two lines on why AI Growth Pilot builds its own products.]]",
};

export const products: Product[] = [
  {
    slug: "product-1",
    name: "[[Product 1]]",
    line: "[[One line on what Product 1 does.]]",
    intro: "[[Two or three sentences on who Product 1 is for and the problem it solves.]]",
    features: [
      { name: "[[Feature one]]", body: "[[What it does, in one line.]]" },
      { name: "[[Feature two]]", body: "[[What it does, in one line.]]" },
      { name: "[[Feature three]]", body: "[[What it does, in one line.]]" },
    ],
    cta: "Book a demo",
  },
  {
    slug: "product-2",
    name: "[[Product 2]]",
    line: "[[One line on what Product 2 does.]]",
    intro: "[[Two or three sentences on who Product 2 is for and the problem it solves.]]",
    features: [
      { name: "[[Feature one]]", body: "[[What it does, in one line.]]" },
      { name: "[[Feature two]]", body: "[[What it does, in one line.]]" },
      { name: "[[Feature three]]", body: "[[What it does, in one line.]]" },
    ],
    cta: "Book a demo",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productHref = (slug: string) => `/products/${slug}`;
