/** Valid slugs for the world detail pages, kept light so the proxy can use them. */
import { ANGEL } from "./numbers";
import { DREAMS } from "./dreams";
import { DECK } from "./tarot";
import { PAIR_SLUGS, WSIGNS } from "./zodiac";

export const WORLD_SLUGS = {
  horoscope: WSIGNS.map((s) => s.slug),
  pair: PAIR_SLUGS,
  tarot: DECK.map((c) => c.slug),
  angel: ANGEL.map((a) => a.slug),
  dream: DREAMS.map((d) => d.slug),
  animal: ["rat", "ox", "tiger", "rabbit", "dragon", "snake", "horse", "goat", "monkey", "rooster", "dog", "pig"],
};
