/**
 * Server-side data for the public daily pages. Each function is cached for an
 * hour (Cache Components), so "today" is computed once per hour, not per visit.
 */
import { dayDetails, festivalsBetween, gocharEvents, skyAt } from "@naksha/engine";
import { localDateString } from "@naksha/core/format";
import { rashifal } from "@naksha/core/rashifal";
import { cacheLife } from "next/cache";
import { cityBySlug, DEFAULT_CITY } from "./cities";

const addDays = (date: string, n: number) => new Date(Date.parse(date + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);

export async function cityToday(slug: string) {
  "use cache";
  cacheLife("hours");
  const city = cityBySlug(slug) ?? DEFAULT_CITY;
  const now = new Date();
  const date = localDateString(now, city.tz);
  const d = dayDetails(date, city.lat, city.lon, city.tz);
  const festivals = festivalsBetween(date, addDays(date, 30), city.lat, city.lon, city.tz);
  return { city, date, generatedAt: now.toISOString(), d, today: festivals.filter((f) => f.date === date), upcoming: festivals.filter((f) => f.date > date && f.kind !== "vrat").slice(0, 6) };
}

/** Rahu Kaal, Yamaganda and Gulika for the next seven days. */
export async function cityWeek(slug: string) {
  "use cache";
  cacheLife("hours");
  const city = cityBySlug(slug) ?? DEFAULT_CITY;
  const date = localDateString(new Date(), city.tz);
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(date, i);
    const d = dayDetails(day, city.lat, city.lon, city.tz);
    return { date: day, weekday: d.panchang.vara.index, sunrise: d.panchang.sunrise, sunset: d.panchang.sunset, rahu: d.windows.rahuKaal, yama: d.windows.yamaganda, gulika: d.windows.gulikaKaal, abhijit: d.windows.abhijit };
  });
}

/** Today's sky (at midday IST) and the 12 sign readings. */
export async function rashifalToday() {
  "use cache";
  cacheLife("hours");
  const date = localDateString(new Date(), "Asia/Kolkata");
  const noon = new Date(`${date}T06:30:00Z`);
  const sky = skyAt(noon);
  const signs = Object.fromEntries(sky.map((p) => [p.id, p.sign])) as Record<(typeof sky)[number]["id"], number>;
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return { date, weekday, sky, forecasts: Array.from({ length: 12 }, (_, s) => rashifal(s, signs, weekday)) };
}

/** Planetary sign changes and stations for the next 12 months. */
export async function gocharYear() {
  "use cache";
  // Hourly, so "where the planets are now" and the past/upcoming split stay current.
  cacheLife("hours");
  const now = new Date();
  const from = new Date(now.getTime() - 7 * 86400000);
  const to = new Date(now.getTime() + 365 * 86400000);
  return { generatedAt: now.toISOString(), sky: skyAt(now), events: gocharEvents(from, to) };
}
