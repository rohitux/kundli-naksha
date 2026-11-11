import { NAKSHATRAS } from "@naksha/engine";
import { slugify } from "./seo";

export const NAK_SLUGS = NAKSHATRAS.map((n) => slugify(n.sa));
export const PLANET_SLUGS = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"] as const;
export const PLANET_SA: Record<string, string> = { sun: "Surya", moon: "Chandra", mars: "Mangal", mercury: "Budh", jupiter: "Guru", venus: "Shukra", saturn: "Shani", rahu: "Rahu", ketu: "Ketu" };
export const PLANET_HI: Record<string, string> = { sun: "सूर्य", moon: "चंद्र", mars: "मंगल", mercury: "बुध", jupiter: "गुरु", venus: "शुक्र", saturn: "शनि", rahu: "राहु", ketu: "केतु" };
