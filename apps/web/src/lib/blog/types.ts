import type { CategoryId } from "./categories";

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: CategoryId | string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: string;
  audience: string;
  /** Two or three sentences shown first: the direct answer to the page's question. */
  answer: string;
  published: string;
  updated: string;
  /** "published" goes live on its publish date; "draft" never does. */
  status: string;
  /** Pinned as the lead story on the blog home. */
  featured: boolean;
  /** Cover image path under public/ (3:2), and its alt text. */
  cover: string;
  coverAlt: string;
  tools: string[];
  related: string[];
  cta: { href: string; label: string; text: string };
  words: number;
  minutes: number;
  faqs: Array<{ q: string; a: string }>;
  references: Array<{ title: string; url: string; note: string }>;
  body: string;
};
