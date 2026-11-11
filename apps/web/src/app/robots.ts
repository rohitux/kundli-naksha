import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Robots rules match by prefix, so "/kundli" alone would also block /kundli-matching and /kundli-pro: "$" ends the match.
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/start", "/today", "/kundli$", "/kundli/", "/ask", "/match$", "/match/", "/learn", "/calendar", "/festivals$", "/muhurta", "/names", "/profiles", "/settings", "/upload", "/kundli-pro/welcome"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
