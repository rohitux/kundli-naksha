/**
 * Server-side data for the public daily pages. Each public function reads the
 * current date on the request (`connection()`), then calls a cached function
 * keyed by that date or hour. So a new day produces fresh data automatically,
 * without relying on background revalidation (which the host doesn't run).
 */
import { dayDetails, festivalsBetween, gocharEvents, skyAt } from "@naksha/engine";
import { localDateString } from "@naksha/core/format";
import { rashifal } from "@naksha/core/rashifal";
import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { cityBySlug, DEFAULT_CITY } from "./cities";

const addDays = (date: string, n: number) => new Date(Date.parse(date + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);

/** The current moment, read per request. */
export async function requestNow() {
  await connection();
  return new Date();
}

/** Current UTC hour as "YYYY-MM-DDTHH", for hourly cache keys. */
const hourKey = (now: Date) => now.toISOString().slice(0, 13);

async function cityDay(slug: string, date: string, hour: string) {
  "use cache";
  cacheLife("days");
  const city = cityBySlug(slug) ?? DEFAULT_CITY;
  const d = dayDetails(date, city.lat, city.lon, city.tz);
  const festivals = festivalsBetween(date, addDays(date, 30), city.lat, city.lon, city.tz);
  return { city, date, generatedAt: `${hour}:00:00.000Z`, d, today: festivals.filter((f) => f.date === date), upcoming: festivals.filter((f) => f.date > date && f.kind !== "vrat").slice(0, 6) };
}

export async function cityToday(slug: string) {
  const now = await requestNow();
  const city = cityBySlug(slug) ?? DEFAULT_CITY;
  return cityDay(city.slug, localDateString(now, city.tz), hourKey(now));
}

async function cityWeekFrom(slug: string, date: string) {
  "use cache";
  cacheLife("days");
  const city = cityBySlug(slug) ?? DEFAULT_CITY;
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(date, i);
    const d = dayDetails(day, city.lat, city.lon, city.tz);
    return { date: day, weekday: d.panchang.vara.index, sunrise: d.panchang.sunrise, sunset: d.panchang.sunset, rahu: d.windows.rahuKaal, yama: d.windows.yamaganda, gulika: d.windows.gulikaKaal, abhijit: d.windows.abhijit };
  });
}

/** Rahu Kaal, Yamaganda and Gulika for the next seven days. */
export async function cityWeek(slug: string) {
  const now = await requestNow();
  const city = cityBySlug(slug) ?? DEFAULT_CITY;
  return cityWeekFrom(city.slug, localDateString(now, city.tz));
}

async function rashifalOn(date: string) {
  "use cache";
  cacheLife("days");
  const noon = new Date(`${date}T06:30:00Z`);
  const sky = skyAt(noon);
  const signs = Object.fromEntries(sky.map((p) => [p.id, p.sign])) as Record<(typeof sky)[number]["id"], number>;
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return { date, weekday, sky, forecasts: Array.from({ length: 12 }, (_, s) => rashifal(s, signs, weekday)) };
}

/** Today's sky (at midday IST) and the 12 sign readings. */
export async function rashifalToday() {
  return rashifalOn(localDateString(await requestNow(), "Asia/Kolkata"));
}

async function gocharAt(hour: string) {
  "use cache";
  cacheLife("days");
  const now = new Date(`${hour}:00:00Z`);
  const from = new Date(now.getTime() - 7 * 86400000);
  const to = new Date(now.getTime() + 365 * 86400000);
  return { generatedAt: now.toISOString(), sky: skyAt(now), events: gocharEvents(from, to) };
}

/** Planetary sign changes and stations for the next 12 months, refreshed each hour. */
export async function gocharYear() {
  return gocharAt(hourKey(await requestNow()));
}
