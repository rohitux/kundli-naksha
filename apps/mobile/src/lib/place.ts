import type { Locale } from "@naksha/core/types";
import { useActiveProfile, useAppState } from "./store";

export interface DailyPlace {
  name: string;
  latitude: number;
  longitude: number;
  timeZone: string;
}

/** The place used for the daily sky: the chosen city, else the active person's birthplace, else New Delhi. */
export function usePlace(): DailyPlace {
  const dailyPlace = useAppState((s) => s.settings.dailyPlace);
  const profile = useActiveProfile();
  if (dailyPlace) return dailyPlace;
  if (profile) return { name: profile.birth.placeName?.split(",")[0] ?? "", latitude: profile.birth.latitude, longitude: profile.birth.longitude, timeZone: profile.birth.timeZone };
  return { name: "New Delhi", latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata" };
}

/** Pick the English or Hindi string. */
export const L = (locale: Locale, en: string, hi: string) => (locale === "hi" ? hi : en);
