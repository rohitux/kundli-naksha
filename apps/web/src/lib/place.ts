import { useActiveProfile, useAppState } from "./store";

/** The place used for the daily sky: the chosen city, else the active person's birthplace, else New Delhi. */
export function usePlace() {
  const dailyPlace = useAppState((s) => s.settings.dailyPlace);
  const profile = useActiveProfile();
  if (dailyPlace) return dailyPlace;
  if (profile) return { name: profile.birth.placeName?.split(",")[0] ?? "", latitude: profile.birth.latitude, longitude: profile.birth.longitude, timeZone: profile.birth.timeZone };
  return { name: "New Delhi", latitude: 28.6139, longitude: 77.209, timeZone: "Asia/Kolkata" };
}
