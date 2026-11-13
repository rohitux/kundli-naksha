import type { Metadata } from "next";

export const SITE_URL = "https://kundlinaksha.com";
export const SITE_NAME = "Kundli Naksha";

/** Page metadata with a canonical URL and matching Open Graph tags. */
/** Search results cut descriptions at about 160 characters: trim at a word boundary. */
function clip(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "")}…`;
}

export function pageMeta({ title, description: full, path, absolute = false, languages, locale = "en_IN" }: { title: string; description: string; path: string; absolute?: boolean; languages?: { en: string; hi: string }; locale?: "en_IN" | "hi_IN" }): Metadata {
  const description = clip(full);
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(languages ? { languages: { "en-IN": languages.en, "hi-IN": languages.hi, "x-default": languages.en } } : {}) },
    openGraph: { title: absolute ? title : `${title} | ${SITE_NAME}`, description, url: `${SITE_URL}${path}`, siteName: SITE_NAME, locale, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }] },
    twitter: { card: "summary_large_image", title: absolute ? title : `${title} | ${SITE_NAME}`, description, images: ["/opengraph-image"] },
  };
}

/** Serialise JSON-LD safely for a <script> tag. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}

export function faqLd(faqs: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function toolLd(name: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url: `${SITE_URL}${path}`,
    description,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  };
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A paid report as a Product with an Offer, for rich results. */
export function productLd({ name, description, path, price, image, available = true }: { name: string; description: string; path: string; price: number; image?: string; available?: boolean }) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url: `${SITE_URL}${path}`,
    ...(image ? { image: `${SITE_URL}${image}` } : {}),
    brand: { "@type": "Brand", name: SITE_NAME },
    category: "Astrology report",
    offers: {
      "@type": "Offer",
      price: String(price),
      priceCurrency: "INR",
      availability: available ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      url: `${SITE_URL}${path}`,
      seller: { "@type": "Organization", name: SITE_NAME },
    },
  };
}
