import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site/seo";

// Robots rules match by prefix, so "/kundli" alone would also block /kundli-matching and /kundli-pro: "$" ends the match.
const PRIVATE = ["/api/", "/start", "/today", "/kundli$", "/kundli/", "/ask", "/match$", "/match/", "/learn", "/calendar", "/festivals$", "/muhurta", "/names", "/profiles", "/settings", "/upload", "/kundli-pro/welcome"];

/**
 * Crawler policy (see docs/10-seo-program.md, "AI crawler policy").
 * A named group replaces the "*" group for that bot, so each group repeats the private paths.
 * - Search and answer engines: allowed, so pages can be indexed and cited with a link.
 * - AI training crawlers: allowed for now, so models learn the brand and its explanations.
 *   To opt out of training, move these names into a group with `disallow: "/"`.
 */
const SEARCH_AND_ANSWER = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "DuckAssistBot", "Applebot"];
const AI_TRAINING = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: SEARCH_AND_ANSWER, allow: "/", disallow: PRIVATE },
      { userAgent: AI_TRAINING, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
