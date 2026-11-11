/**
 * Partner invite: a link that carries one person's birth details so the other
 * person can add them in one tap and see the match. Nothing goes through a
 * server; the person sharing chooses where to send it.
 */
import type { Profile } from "@naksha/core/types";
import { uid } from "./store";

export function inviteLink(p: Profile): string {
  const b = p.birth;
  const q = new URLSearchParams({
    n: p.name,
    d: b.date,
    a: b.timeAccuracy,
    lat: b.latitude.toFixed(4),
    lon: b.longitude.toFixed(4),
    tz: b.timeZone,
  });
  if (b.time) q.set("t", b.time);
  if (b.placeName) q.set("p", b.placeName.split(",").slice(0, 2).join(","));
  if (p.gender) q.set("g", p.gender);
  return `naksha://invite?${q.toString()}`;
}

/** Parse invite parameters into a new profile, or null if anything is missing or out of range. */
export function profileFromInvite(params: Record<string, string | string[] | undefined>): Profile | null {
  const get = (k: string) => {
    const v = params[k];
    return typeof v === "string" ? v : Array.isArray(v) ? v[0] : undefined;
  };
  const name = get("n")?.trim();
  const date = get("d");
  const lat = Number(get("lat"));
  const lon = Number(get("lon"));
  const tz = get("tz");
  if (!name || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !tz || !Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  const time = get("t");
  const accuracy = get("a");
  const g = get("g");
  const now = new Date().toISOString();
  return {
    id: uid(),
    name: name.slice(0, 60),
    relation: "partner",
    gender: g === "female" || g === "male" || g === "other" ? g : null,
    birth: {
      date,
      time: time && /^\d{2}:\d{2}(:\d{2})?$/.test(time) ? time : null,
      timeAccuracy: time ? (accuracy === "approximate" ? "approximate" : "exact") : "unknown",
      latitude: lat,
      longitude: lon,
      timeZone: tz,
      placeName: get("p")?.slice(0, 80),
    },
    consentConfirmed: true,
    source: "entered",
    createdAt: now,
    updatedAt: now,
  };
}
