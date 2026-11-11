/**
 * Local notifications, all scheduled on the device (no server, no account):
 * - a morning brief for each of the next 14 days, written from that day's Panchang;
 * - reminders for festivals and vrats the person picks;
 * - a heads-up when the active person's dasha sub-period changes.
 * Briefs and dasha alerts are rebuilt whenever the app opens, so they never go stale.
 */
import { computePanchang, currentDasha, type FestivalEvent, festivalsBetween, localToUtc, vimshottari } from "@naksha/engine";
import { formatTime, localDateString, nakshatraName, planetName } from "@naksha/core/format";
import type { AppState, Locale } from "@naksha/core/types";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { getChart } from "./chart";
import { L } from "./place";

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

let channelReady = false;
async function ensureChannel() {
  if (Platform.OS !== "android" || channelReady) return;
  await Notifications.setNotificationChannelAsync("daily", { name: "Daily sky", importance: Notifications.AndroidImportance.DEFAULT });
  channelReady = true;
}

export async function ensurePermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

const at = (date: string, time: string, timeZone: string) => {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const [hh, mm] = time.split(":").map(Number) as [number, number];
  return localToUtc({ year: y, month: m, day: d, hour: hh, minute: mm, second: 0 }, timeZone).utc;
};
const addDays = (date: string, n: number) => new Date(Date.parse(date + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);

async function schedule(identifier: string, title: string, body: string, when: Date) {
  if (when.getTime() < Date.now() + 60000) return false;
  await ensureChannel();
  await Notifications.scheduleNotificationAsync({
    identifier,
    content: { title, body },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when, channelId: Platform.OS === "android" ? "daily" : undefined },
  });
  return true;
}

/** Ekadashi and vrats remind the evening before (the fast starts at sunrise); festivals remind that morning. */
export async function scheduleFestivalReminder(key: string, e: FestivalEvent, locale: Locale, timeZone: string): Promise<boolean> {
  if (!(await ensurePermission())) return false;
  const evening = e.kind === "ekadashi" || e.kind === "vrat";
  const when = evening ? at(addDays(e.date, -1), "19:00", timeZone) : at(e.date, "07:00", timeZone);
  const name = locale === "hi" ? e.name.hi : e.name.en;
  const body = evening
    ? L(locale, `${name} is tomorrow.${e.window ? ` Break the fast ${formatTime(e.window.start, locale, timeZone)}–${formatTime(e.window.end, locale, timeZone)} the next day.` : ""}`, `कल ${name} है।${e.window ? ` पारण अगले दिन ${formatTime(e.window.start, locale, timeZone)}–${formatTime(e.window.end, locale, timeZone)}।` : ""}`)
    : L(locale, `Today is ${name}.`, `आज ${name} है।`);
  return schedule(`fest:${key}`, name, body, when);
}

export async function cancelFestivalReminder(key: string) {
  await Notifications.cancelScheduledNotificationAsync(`fest:${key}`).catch(() => {});
}

/** Rebuild the morning briefs and the dasha heads-up for the active person. Safe to call often. */
export async function syncScheduled(state: AppState) {
  if (Platform.OS === "web") return;
  const perm = await Notifications.getPermissionsAsync().catch(() => null);
  if (!perm?.granted) return;
  const pending = await Notifications.getAllScheduledNotificationsAsync().catch(() => []);
  await Promise.all(pending.filter((n) => n.identifier.startsWith("brief:") || n.identifier.startsWith("dasha:")).map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)));

  const locale = state.settings.locale;
  const profile = state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];
  const place = state.settings.dailyPlace ?? (profile ? { latitude: profile.birth.latitude, longitude: profile.birth.longitude, timeZone: profile.birth.timeZone } : null);
  if (!place) return;

  if (state.reminders.dailyBrief) {
    const today = localDateString(new Date(), place.timeZone);
    const fest = festivalsBetween(today, addDays(today, 14), place.latitude, place.longitude, place.timeZone, state.settings.ayanamsha);
    for (let i = 0; i < 14; i++) {
      const date = addDays(today, i);
      const p = computePanchang(date, place.latitude, place.longitude, place.timeZone, state.settings.ayanamsha);
      const paksha = p.tithi.paksha === "shukla" ? L(locale, "Shukla", "शुक्ल") : L(locale, "Krishna", "कृष्ण");
      const parts = [`${paksha} ${p.tithi.name} · ${nakshatraName(p.nakshatra.index, locale)}`];
      if (p.rahuKaal) parts.push(L(locale, `Rahu Kaal ${formatTime(p.rahuKaal.start, locale, place.timeZone)}–${formatTime(p.rahuKaal.end, locale, place.timeZone)}`, `राहु काल ${formatTime(p.rahuKaal.start, locale, place.timeZone)}–${formatTime(p.rahuKaal.end, locale, place.timeZone)}`));
      const todays = fest.filter((e) => e.date === date && e.kind !== "sankranti").map((e) => (locale === "hi" ? e.name.hi : e.name.en));
      if (todays.length) parts.push(todays.join(", "));
      await schedule(`brief:${date}`, todays[0] ?? L(locale, "Your day in the sky", "आज का आकाश"), parts.join(". "), at(date, state.reminders.dailyBriefTime, place.timeZone));
    }
  }

  if (profile) {
    try {
      const chart = getChart(profile, state.settings);
      const moon = chart.planets.find((p) => p.id === "moon")!;
      const dashas = vimshottari(moon.longitude, new Date(chart.utc), chart.config.dashaYearDays, 2);
      const now = currentDasha(dashas, new Date());
      const ad = now?.antardasha;
      if (now && ad) {
        const all = dashas.mahadashas.flatMap((m) => m.children ?? []);
        const next = all[all.indexOf(all.find((x) => x.start === ad.start)!) + 1];
        if (next) {
          const date = localDateString(new Date(next.start), place.timeZone);
          const title = L(locale, `${profile.name.split(" ")[0]}: a new chapter begins`, `${profile.name.split(" ")[0]}: नया अध्याय`);
          const body = L(
            locale,
            `${planetName(next.path[0]!, locale)}–${planetName(next.lord, locale)} period starts today. Open Kundli Naksha to see what it means.`,
            `आज से ${planetName(next.path[0]!, locale)}–${planetName(next.lord, locale)} दशा शुरू। इसका अर्थ जानने के लिए कुंडली नक्शा खोलें।`,
          );
          await schedule(`dasha:${next.start}`, title, body, at(date, "09:00", place.timeZone));
        }
      }
    } catch {}
  }
}
