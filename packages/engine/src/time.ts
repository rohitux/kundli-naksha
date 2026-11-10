/**
 * Local birth time → UTC, using the IANA time zone database bundled with the
 * JavaScript runtime (ICU). Historical offsets (e.g. Indian war time 1942–45,
 * pre-1906 local mean times) come from that database.
 */

export type TimeAccuracy = "exact" | "approximate" | "unknown";

export interface LocalDateTime {
  year: number;
  month: number; // 1–12
  day: number;
  hour: number;
  minute: number;
  second: number;
}

export interface UtcResolution {
  utc: Date;
  /** Offset from UTC in minutes that was applied (may be fractional for local mean time). */
  offsetMinutes: number;
  /** "ok", or a warning for clock changes. */
  status: "ok" | "ambiguous" | "nonexistent" | "manual-offset";
  /** For ambiguous times, the alternative UTC instant. */
  alternative?: Date;
}

const dtfCache = new Map<string, Intl.DateTimeFormat>();

function formatterFor(timeZone: string): Intl.DateTimeFormat {
  let f = dtfCache.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    dtfCache.set(timeZone, f);
  }
  return f;
}

export function isValidTimeZone(timeZone: string): boolean {
  try {
    formatterFor(timeZone);
    return true;
  } catch {
    return false;
  }
}

function wallClockMs(y: number, mo: number, d: number, h: number, mi: number, s: number): number {
  const ms = Date.UTC(y, mo - 1, d, h, mi, Math.floor(s), Math.round((s % 1) * 1000));
  // Date.UTC maps years 0–99 to 1900s; correct for completeness.
  if (y >= 0 && y < 100) {
    const dt = new Date(ms);
    dt.setUTCFullYear(y);
    return dt.getTime();
  }
  return ms;
}

/** Offset (minutes) of `timeZone` from UTC at the given UTC instant. */
export function zoneOffsetMinutes(timeZone: string, utcMs: number): number {
  const parts = formatterFor(timeZone).formatToParts(new Date(utcMs));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = wallClockMs(get("year"), get("month"), get("day"), get("hour"), get("minute"), get("second"));
  const truncated = Math.floor(utcMs / 1000) * 1000;
  return (asUtc - truncated) / 60000;
}

/**
 * Resolve a local wall-clock time in an IANA zone to a UTC instant.
 * Detects clock changes: a time that occurred twice (fall-back) is "ambiguous";
 * a time skipped by a spring-forward change is "nonexistent".
 */
export function localToUtc(local: LocalDateTime, timeZone: string, manualOffsetMinutes?: number | null): UtcResolution {
  const wall = wallClockMs(local.year, local.month, local.day, local.hour, local.minute, local.second);
  if (manualOffsetMinutes !== undefined && manualOffsetMinutes !== null) {
    return { utc: new Date(wall - manualOffsetMinutes * 60000), offsetMinutes: manualOffsetMinutes, status: "manual-offset" };
  }
  const H12 = 12 * 3600 * 1000;
  const before = zoneOffsetMinutes(timeZone, wall - H12);
  const after = zoneOffsetMinutes(timeZone, wall + H12);
  const candidates = Array.from(new Set([before, after]));
  const valid = candidates.filter((o) => Math.abs(zoneOffsetMinutes(timeZone, wall - o * 60000) - o) < 1e-6);

  if (valid.length === 1) {
    const o = valid[0]!;
    return { utc: new Date(wall - o * 60000), offsetMinutes: o, status: "ok" };
  }
  if (valid.length > 1) {
    // Fall-back overlap: prefer the first occurrence (the larger offset).
    const sorted = [...valid].sort((a, b) => b - a);
    const first = sorted[0]!;
    const second = sorted[1]!;
    return {
      utc: new Date(wall - first * 60000),
      offsetMinutes: first,
      status: "ambiguous",
      alternative: new Date(wall - second * 60000),
    };
  }
  // Spring-forward gap: the wall time never existed. Interpret with the pre-change offset.
  return { utc: new Date(wall - before * 60000), offsetMinutes: before, status: "nonexistent" };
}

export function parseDate(date: string): { year: number; month: number; day: number } {
  const m = /^(-?\d{1,4})-(\d{2})-(\d{2})$/.exec(date.trim());
  if (!m) throw new Error(`Invalid date "${date}". Expected YYYY-MM-DD.`);
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) throw new Error(`Invalid date "${date}".`);
  return { year, month, day };
}

export function parseTime(time: string): { hour: number; minute: number; second: number } {
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2}(?:\.\d+)?))?$/.exec(time.trim());
  if (!m) throw new Error(`Invalid time "${time}". Expected HH:MM or HH:MM:SS.`);
  const hour = Number(m[1]);
  const minute = Number(m[2]);
  const second = m[3] ? Number(m[3]) : 0;
  if (hour > 23 || minute > 59 || second >= 60) throw new Error(`Invalid time "${time}".`);
  return { hour, minute, second };
}

export function formatOffset(minutes: number): string {
  const sign = minutes < 0 ? "−" : "+";
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = Math.floor(abs % 60);
  const s = Math.round((abs * 60) % 60);
  const base = `UTC${sign}${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  return s ? `${base}:${String(s).padStart(2, "0")}` : base;
}
