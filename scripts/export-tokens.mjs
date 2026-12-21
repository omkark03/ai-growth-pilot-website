// Design system export: reads src/app/globals.css (the single source of truth) and writes
//   public/design-system/tokens.css      :root variables + the signature effect classes
//   public/design-system/tailwind-theme.css   Tailwind v4 @theme mapping
//   public/design-system/tokens.json     the same values as data (colours, type, radius, motion...)
//   src/content/design-tokens.json       copy used by the /styleguide page
// Run: npm run tokens (also runs before every build).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const css = readFileSync("src/app/globals.css", "utf8");

/** Top-level blocks: { comment, selector, body, text } (comments right above a block stay with it). */
function blocks(src) {
  const out = [];
  let i = 0;
  let pending = "";
  while (i < src.length) {
    if (src.startsWith("/*", i)) {
      const end = src.indexOf("*/", i) + 2;
      pending += src.slice(i, end) + "\n";
      i = end;
      continue;
    }
    if (/\s/.test(src[i])) { i++; continue; }
    const open = src.indexOf("{", i);
    const semi = src.indexOf(";", i);
    if (semi !== -1 && (open === -1 || semi < open)) { pending = ""; i = semi + 1; continue; } // @import etc.
    let depth = 0, j = open;
    for (; j < src.length; j++) {
      if (src[j] === "{") depth++;
      else if (src[j] === "}" && --depth === 0) break;
    }
    const selector = src.slice(i, open).trim();
    out.push({ comment: pending.trim(), selector, body: src.slice(open + 1, j), text: src.slice(i, j + 1) });
    pending = "";
    i = j + 1;
  }
  return out;
}

const all = blocks(css);
const root = all.find((b) => b.selector === ":root");
const theme = all.find((b) => b.selector === "@theme inline");

/** --name: value; /* note *\/ lines of a block */
function vars(body) {
  const list = [];
  for (const line of body.split("\n")) {
    const m = line.match(/^\s*--([\w-]+):\s*([^;]+);\s*(?:\/\*\s*(.*?)\s*\*\/)?/);
    if (m) list.push({ name: m[1], value: m[2].trim(), note: m[3] ?? "" });
  }
  return list;
}
const rootVars = vars(root.body);
const themeVars = vars(theme.body);
const pick = (pred) => rootVars.filter(pred);

// Signature effects copied into tokens.css (selectors that start with these)
const effectSelectors = [".panel", ".text-grad", ".on-dark .text-grad", ".dot-grid", ".glow-card", ".glow-spot", ".cta-glow", ".section-line", "[data-anim=\"line\"]", "@keyframes shine", "@keyframes line-spark", ".in .text-grad", ".paper", ".phone-glow"];
const effects = all.filter((b) => effectSelectors.some((s) => b.selector.startsWith(s)));

const motionCfg = readFileSync("src/components/motion/config.ts", "utf8");
const motionNums = Object.fromEntries([...motionCfg.matchAll(/^\s*(\w+):\s*([\d.]+),/gm)].map((m) => [m[1], Number(m[2])]));

const tokens = {
  name: "AI Growth Pilot design system",
  source: "src/app/globals.css",
  fonts: {
    display: { family: "Syne", use: "Headings, big numbers, footer wordmark", weights: [500, 600, 700], google: "https://fonts.google.com/specimen/Syne" },
    body: { family: "Inter", use: "Body text, UI, buttons, fields", weights: [400, 500, 600], google: "https://fonts.google.com/specimen/Inter" },
    mono: { family: "JetBrains Mono", use: "Small uppercase labels, step numbers, codes", weights: [400, 600], google: "https://fonts.google.com/specimen/JetBrains+Mono" },
    signature: { family: "Mrs Saint Delafield", use: "Hand signature only (one place)", weights: [400], google: "https://fonts.google.com/specimen/Mrs+Saint+Delafield" },
  },
  colors: pick((v) => v.value.startsWith("#")),
  gradients: pick((v) => v.name.startsWith("grad-")),
  radius: pick((v) => v.name.startsWith("r-")),
  shadows: pick((v) => v.name.startsWith("sh-")),
  layout: pick((v) => ["maxw", "gutter", "section"].includes(v.name)),
  motion: { css: pick((v) => v.name === "ease" || v.name.startsWith("t-")), settings: motionNums },
  type: themeVars
    .filter((v) => v.name.startsWith("text-") && !v.name.includes("--"))
    .map((v) => {
      const k = v.name;
      const get = (suffix) => themeVars.find((t) => t.name === `${k}--${suffix}`)?.value ?? "";
      return { name: k.replace("text-", ""), size: v.value, lineHeight: get("line-height"), letterSpacing: get("letter-spacing") };
    }),
};

const header = (what) => `/* AI Growth Pilot design system: ${what}\n   Generated from src/app/globals.css by scripts/export-tokens.mjs. Do not edit by hand. */\n\n`;
const fontImport = `@import url("https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap");\n\n`;
const fontVars = `:root {\n  --font-syne: "Syne";\n  --font-inter: "Inter";\n  --font-jetbrains: "JetBrains Mono";\n}\n\n`;

mkdirSync("public/design-system", { recursive: true });
writeFileSync(
  "public/design-system/tokens.css",
  header("tokens + signature effects") + fontImport + fontVars + (root.comment ? "" : "") + root.text + "\n\n" +
    "/* ---- Signature effects ---- */\n" + effects.map((b) => (b.comment ? b.comment + "\n" : "") + b.text).join("\n\n") + "\n",
);
writeFileSync("public/design-system/tailwind-theme.css", header("Tailwind v4 theme (use with tokens.css)") + theme.text + "\n");
const json = JSON.stringify(tokens, null, 2) + "\n";
writeFileSync("public/design-system/tokens.json", json);
writeFileSync("src/content/design-tokens.json", json);
console.log(`tokens: ${tokens.colors.length} colours, ${tokens.type.length} type sizes, ${effects.length} effect rules`);
