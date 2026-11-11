#!/usr/bin/env node
/**
 * Compiles content/blog/*.md into src/lib/blog/data.generated.ts so articles ship inside the
 * server bundle (no runtime file reads: Amplify builds only a few pages ahead and the 404 proxy
 * needs the slug list). Runs before `dev` and `build`; fails loudly on invalid articles.
 *
 * File format: a front-matter block of `key: value` lines between `---` lines, then Markdown.
 * The "## Frequently asked questions" section (### question + answer paragraphs) becomes the FAQ,
 * and "## References" (a list of [title](url) links) becomes the reference list.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "content/blog");
const out = join(root, "src/lib/blog/data.generated.ts");
const CATS = ["kundli-basics", "kundli-matching", "planets-and-houses", "nakshatras", "dasha", "yogas-and-doshas", "life-questions", "vedic-astrology-basics", "panchang-and-muhurat", "festivals-and-puja", "mantras", "deities-and-stories"];
const REQUIRED = ["title", "seoTitle", "description", "category", "primaryKeyword", "intent", "published", "answer", "cta"];

const errors = [];
const articles = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
  const slug = file.replace(/\.md$/, "");
  const raw = readFileSync(join(dir, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { errors.push(`${file}: missing front matter`); continue; }
  const fm = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const k of REQUIRED) if (!fm[k]) errors.push(`${file}: missing "${k}"`);
  if (fm.category && !CATS.includes(fm.category)) errors.push(`${file}: unknown category ${fm.category}`);
  if (fm.seoTitle && fm.seoTitle.length > 62) errors.push(`${file}: seoTitle is ${fm.seoTitle.length} chars (max 62)`);
  if (fm.description && (fm.description.length < 110 || fm.description.length > 160)) errors.push(`${file}: description is ${fm.description.length} chars (110-160)`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`${file}: slug must be kebab-case`);

  let body = m[2].trim();
  const section = (name) => {
    const re = new RegExp(`\\n## ${name}\\n([\\s\\S]*?)(?=\\n## |$)`);
    const s = ("\n" + body).match(re);
    if (s) body = ("\n" + body).replace(re, "").trim();
    return s ? s[1].trim() : "";
  };
  const faqRaw = section("Frequently asked questions");
  const refRaw = section("References");
  const faqs = faqRaw
    .split(/\n(?=### )/)
    .map((b) => b.trim())
    .filter((b) => b.startsWith("### "))
    .map((b) => {
      const [q, ...rest] = b.split("\n");
      return { q: q.replace(/^### /, "").trim(), a: rest.join("\n").trim() };
    });
  const references = [...refRaw.matchAll(/\[([^\]]+)\]\(([^)]+)\)([^\n]*)/g)].map((r) => ({ title: r[1], url: r[2], note: r[3].replace(/^[\s:—–-]+/, "").trim() }));
  const words = (body + " " + faqs.map((f) => f.q + " " + f.a).join(" ")).replace(/[#*|>`\[\]()-]/g, " ").split(/\s+/).filter(Boolean).length;
  const [ctaHref, ctaLabel, ctaText] = (fm.cta ?? "").split("|").map((s) => s.trim());
  if (!ctaHref?.startsWith("/") || !ctaLabel) errors.push(`${file}: cta must be "/path | Button label | optional line"`);
  if (faqs.length === 0) errors.push(`${file}: no FAQ section`);
  if (fm.cover && !existsSync(join(root, "public", fm.cover))) errors.push(`${file}: cover ${fm.cover} not found in public/`);
  if (fm.cover && !fm.coverAlt) errors.push(`${file}: cover needs coverAlt`);
  const list = (v) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);
  articles.push({
    slug,
    title: fm.title,
    seoTitle: fm.seoTitle,
    description: fm.description,
    category: fm.category,
    primaryKeyword: fm.primaryKeyword,
    secondaryKeywords: list(fm.secondaryKeywords),
    intent: fm.intent,
    audience: fm.audience ?? "",
    answer: fm.answer,
    published: fm.published,
    updated: fm.updated || fm.published,
    status: fm.status || "published",
    featured: fm.featured === "yes",
    cover: fm.cover ?? "",
    coverAlt: fm.coverAlt ?? "",
    tools: list(fm.tools),
    related: list(fm.related),
    cta: { href: ctaHref, label: ctaLabel, text: ctaText ?? "" },
    words,
    minutes: Math.max(3, Math.round(words / 220)),
    faqs,
    references,
    body,
  });
}
const slugs = new Set(articles.map((a) => a.slug));
const bySlug = new Map(articles.map((a) => [a.slug, a]));
for (const a of articles) {
  // A live article must never point at one that is not live yet (it would 404 until its date).
  const later = (s) => bySlug.get(s) && bySlug.get(s).published > a.published;
  for (const r of a.related) if (!slugs.has(r)) errors.push(`${a.slug}: related article "${r}" does not exist`);
  else if (later(r)) errors.push(`${a.slug}: related article "${r}" publishes later (${bySlug.get(r).published})`);
  for (const l of [...a.body.matchAll(/\]\((\/blog\/([a-z0-9-]+))\)/g), ...a.faqs.flatMap((f) => [...f.a.matchAll(/\]\((\/blog\/([a-z0-9-]+))\)/g)])]) {
    if (!slugs.has(l[2])) errors.push(`${a.slug}: links to missing article ${l[1]}`);
    else if (later(l[2])) errors.push(`${a.slug}: links to ${l[1]}, which publishes later (${bySlug.get(l[2]).published})`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.published)) errors.push(`${a.slug}: published must be YYYY-MM-DD`);
}
const kw = new Map();
for (const a of articles) {
  const k = a.primaryKeyword.toLowerCase();
  if (kw.has(k)) errors.push(`${a.slug}: primary keyword "${k}" already used by ${kw.get(k)} (cannibalisation)`);
  kw.set(k, a.slug);
}
if (errors.length) {
  console.error("Blog content errors:\n  " + errors.join("\n  "));
  process.exit(1);
}
articles.sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : a.slug.localeCompare(b.slug)));
writeFileSync(
  out,
  `// Generated by scripts/gen-blog.mjs from content/blog/*.md. Do not edit by hand.\nimport type { Article } from "./types";\n\nexport const ARTICLES: Article[] = ${JSON.stringify(articles, null, 1)};\n`,
);
writeFileSync(
  join(root, "src/lib/blog/slugs.generated.ts"),
  `// Generated by scripts/gen-blog.mjs. Light list for the proxy: slug → [publish date, status].\nexport const BLOG_SLUGS: Record<string, [string, string]> = ${JSON.stringify(Object.fromEntries(articles.map((a) => [a.slug, [a.published, a.status]])))};\n`,
);
console.log(`blog: ${articles.length} articles → src/lib/blog/data.generated.ts`);
