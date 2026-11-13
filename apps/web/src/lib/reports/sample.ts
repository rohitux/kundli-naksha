/**
 * Sample reports for the public preview pages, built on the server from
 * fictional birth details and cached for a day (the timelines start from
 * "today", so they must refresh daily but need not be rebuilt per request).
 */
import { localDateString } from "@naksha/core/format";
import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { babyNameReport, careerReport, marriageReport, type PersonInput, type Report, weddingReport, yearReport } from "./build";
import type { ReportKind } from "./catalog";

const JAIPUR = { name: "Jaipur", latitude: 26.9124, longitude: 75.7873, timeZone: "Asia/Kolkata" };
const LUCKNOW = { name: "Lucknow", latitude: 26.8467, longitude: 80.9462, timeZone: "Asia/Kolkata" };
const PUNE = { name: "Pune", latitude: 18.5204, longitude: 73.8567, timeZone: "Asia/Kolkata" };
const DELHI = { name: "New Delhi", latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata" };

export const SAMPLE_A: PersonInput = { name: "Ananya Sharma", date: "1996-03-14", time: "06:20", place: JAIPUR };
export const SAMPLE_B: PersonInput = { name: "Rahul Verma", date: "1993-09-02", time: "21:10", place: LUCKNOW };
export const SAMPLE_BABY: PersonInput = { name: "Baby Mehta", date: "2026-11-02", time: "10:15", place: PUNE };

/** Build a sample report for a given day. Pure: the same date gives the same report. */
export function buildSample(kind: ReportKind, now: Date, locale: "en" | "hi" = "en"): Report {
  if (kind === "marriage") return marriageReport(SAMPLE_A, SAMPLE_B, now, locale);
  if (kind === "career") return careerReport(SAMPLE_A, now, locale);
  if (kind === "year-2027") return yearReport(SAMPLE_A, 2027, now, locale);
  if (kind === "baby-name") return babyNameReport(SAMPLE_BABY, "f", now, locale);
  const first = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)).toISOString().slice(0, 7);
  return weddingReport(SAMPLE_A, SAMPLE_B, DELHI, first, 12, now, locale);
}

async function sampleOn(kind: ReportKind, date: string, locale: "en" | "hi"): Promise<Report> {
  "use cache";
  cacheLife("days");
  return buildSample(kind, new Date(`${date}T06:30:00Z`), locale);
}

/** Today's sample, cached per IST date so the page is fully server-rendered. */
export async function sampleReport(kind: ReportKind, locale: "en" | "hi" = "en"): Promise<Report> {
  await connection();
  return sampleOn(kind, localDateString(new Date(), "Asia/Kolkata"), locale);
}
