/**
 * Daily summary: three traditional day signals (Chandrabala, Tarabala, tithi
 * class) shown as rings, plus a timeline of the day's real events. Every value
 * is derived from calculated positions and carries its reason.
 */
import { CHANDRABALA_GOOD, type Chart, computePanchang, computeTransits, type Panchang, tarabala, type TransitPlacement } from "@naksha/engine";
import { formatTime, localDateString, nakshatraName, ordinal, signName } from "./format";
import { HOUSE_KB, pick } from "./kb";
import type { GlassIconName } from "@/components/ui/primitives";
import type { Locale } from "./types";

export interface DaySignal {
  id: "moon" | "tara" | "tithi";
  label: string;
  value: number; // 0–1 ring fill
  tone: "supportive" | "mixed" | "gentle";
  short: string;
  why: string;
  color: string;
}

export interface TimelineItem {
  id: string;
  at: string; // ISO
  end?: string;
  title: string;
  detail: string;
  icon: GlassIconName;
  tone: "neutral" | "good" | "pause";
}

export interface DaySummary {
  date: string;
  panchang: Panchang;
  transits: TransitPlacement[];
  signals: DaySignal[];
  headline: string;
  subline: string;
  tone: "supportive" | "mixed" | "gentle";
  timeline: TimelineItem[];
}

const TITHI_CLASS = ["nanda", "bhadra", "jaya", "rikta", "purna"] as const;

export function daySummary(chart: Chart, at: Date, place: { latitude: number; longitude: number; timeZone: string }, locale: Locale): DaySummary {
  const hi = locale === "hi";
  const date = localDateString(at, place.timeZone);
  const panchang = computePanchang(date, place.latitude, place.longitude, place.timeZone, chart.config.ayanamsha);
  const transits = computeTransits(chart, at);
  const natalMoon = chart.planets.find((p) => p.id === "moon")!;
  const tMoon = transits.find((p) => p.id === "moon")!;

  // 1. Chandrabala
  const h = tMoon.houseFromMoon;
  const moonGood = CHANDRABALA_GOOD.includes(h);
  const moon: DaySignal = {
    id: "moon",
    label: hi ? "चंद्र" : "Moon",
    value: moonGood ? 0.92 : [4, 8, 12].includes(h) ? 0.3 : 0.55,
    tone: moonGood ? "supportive" : [4, 8, 12].includes(h) ? "gentle" : "mixed",
    short: hi ? `भाव ${h}` : `${ordinal(h, locale)} house`,
    why: hi
      ? `चंद्रमा ${signName(tMoon.sign, locale)} में है, आपकी चंद्र राशि से ${h}वाँ भाव (${pick(HOUSE_KB[h - 1]!.name, locale)})। परंपरा में भाव ${CHANDRABALA_GOOD.join(", ")} को चंद्रबल के लिए सहायक माना जाता है।`
      : `The Moon is in ${signName(tMoon.sign, locale)}, the ${ordinal(h, locale)} house from your Moon sign (${pick(HOUSE_KB[h - 1]!.name, locale).toLowerCase()}). Tradition treats houses ${CHANDRABALA_GOOD.join(", ")} as supportive for Chandrabala.`,
    color: "var(--sky)",
  };

  // 2. Tarabala
  const tb = tarabala(natalMoon.nakshatra, tMoon.nakshatra);
  const tara: DaySignal = {
    id: "tara",
    label: hi ? "तारा" : "Tara",
    value: tb.quality === "favourable" ? 0.9 : tb.quality === "mixed" ? 0.6 : 0.28,
    tone: tb.quality === "favourable" ? "supportive" : tb.quality === "mixed" ? "mixed" : "gentle",
    short: tb.name,
    why: hi
      ? `आज का नक्षत्र ${nakshatraName(tMoon.nakshatra, locale)} आपके जन्म नक्षत्र ${nakshatraName(natalMoon.nakshatra, locale)} से ${tb.name} तारा है (गिनती ${tb.tara})। तारा 3, 5 और 7 परंपरा में कठिन मानी जाती हैं।`
      : `Today's nakshatra, ${nakshatraName(tMoon.nakshatra, locale)}, is ${tb.name} tara (number ${tb.tara}) counted from your birth nakshatra, ${nakshatraName(natalMoon.nakshatra, locale)}. Taras 3, 5 and 7 are traditionally considered difficult.`,
    color: "var(--violet)",
  };

  // 3. Tithi class (Nanda, Bhadra, Jaya, Rikta, Purna)
  const n = panchang.tithi.number;
  const cls = TITHI_CLASS[(n - 1) % 5]!;
  const amavasya = panchang.tithi.index === 29;
  const tithiValue = amavasya ? 0.3 : cls === "rikta" ? 0.3 : cls === "purna" ? 0.95 : 0.8;
  const tithi: DaySignal = {
    id: "tithi",
    label: hi ? "तिथि" : "Tithi",
    value: tithiValue,
    tone: tithiValue > 0.7 ? "supportive" : "gentle",
    short: amavasya ? "Amavasya" : cls.charAt(0).toUpperCase() + cls.slice(1),
    why: hi
      ? `आज ${panchang.tithi.paksha === "shukla" ? "शुक्ल" : "कृष्ण"} ${panchang.tithi.name} है। तिथियाँ नंदा, भद्रा, जया, रिक्ता और पूर्णा में बँटती हैं; रिक्ता (4, 9, 14) और अमावस्या को परंपरा नई शुरुआत के लिए कम उपयुक्त मानती है।`
      : `It's ${panchang.tithi.paksha === "shukla" ? "Shukla" : "Krishna"} ${panchang.tithi.name}. Tithis fall into five classes: Nanda, Bhadra, Jaya, Rikta and Purna. Tradition treats Rikta tithis (4, 9, 14) and Amavasya as less suited to new beginnings.`,
    color: "var(--sun)",
  };

  const signals = [moon, tara, tithi];
  const good = signals.filter((s) => s.tone === "supportive").length;
  const tone = good >= 2 ? "supportive" : good === 1 ? "mixed" : "gentle";
  const headline =
    tone === "supportive"
      ? hi ? "आज का दिन सहायक है" : "A supportive day"
      : tone === "mixed"
        ? hi ? "मिला-जुला दिन" : "A balanced day"
        : hi ? "आज सहजता से चलें" : "A day to go gently";
  const subline = hi
    ? `तीन पारंपरिक संकेतों में से ${good} सहायक हैं। चंद्रमा ${signName(tMoon.sign, locale)} में, ${nakshatraName(tMoon.nakshatra, locale)} नक्षत्र।`
    : `${good} of 3 traditional signals are supportive. Moon in ${signName(tMoon.sign, locale)}, ${nakshatraName(tMoon.nakshatra, locale)} nakshatra.`;

  // Timeline of the day
  const tz = place.timeZone;
  const items: TimelineItem[] = [];
  if (panchang.sunrise) items.push({ id: "sunrise", at: panchang.sunrise, title: hi ? "सूर्योदय" : "Sunrise", detail: hi ? `${panchang.vara.sa} आरंभ होता है` : `${panchang.vara.sa} begins at sunrise`, icon: "today", tone: "neutral" });
  if (panchang.abhijit)
    items.push({
      id: "abhijit",
      at: panchang.abhijit.start,
      end: panchang.abhijit.end,
      title: hi ? "अभिजित मुहूर्त" : "Abhijit Muhurta",
      detail: hi ? `${formatTime(panchang.abhijit.start, locale, tz)} – ${formatTime(panchang.abhijit.end, locale, tz)}, दिन का मध्य मुहूर्त` : `${formatTime(panchang.abhijit.start, locale, tz)} – ${formatTime(panchang.abhijit.end, locale, tz)}, the midday muhurta`,
      icon: "insight",
      tone: "good",
    });
  if (panchang.rahuKaal)
    items.push({
      id: "rahu",
      at: panchang.rahuKaal.start,
      end: panchang.rahuKaal.end,
      title: hi ? "राहु काल" : "Rahu Kaal",
      detail: hi ? `${formatTime(panchang.rahuKaal.start, locale, tz)} – ${formatTime(panchang.rahuKaal.end, locale, tz)}, परंपरा में नई शुरुआत से बचा जाता है` : `${formatTime(panchang.rahuKaal.start, locale, tz)} – ${formatTime(panchang.rahuKaal.end, locale, tz)}, traditionally avoided for new starts`,
      icon: "shield",
      tone: "pause",
    });
  if (panchang.tithi.endsAt)
    items.push({ id: "tithi", at: panchang.tithi.endsAt, title: hi ? `${panchang.tithi.name} समाप्त` : `${panchang.tithi.name} ends`, detail: hi ? "अगली तिथि शुरू होती है" : "The next lunar day begins", icon: "panchang", tone: "neutral" });
  if (panchang.nakshatra.endsAt)
    items.push({
      id: "nak",
      at: panchang.nakshatra.endsAt,
      title: hi ? `चंद्रमा ${nakshatraName((panchang.nakshatra.index + 1) % 27, locale)} में` : `Moon enters ${nakshatraName((panchang.nakshatra.index + 1) % 27, locale)}`,
      detail: hi ? `${nakshatraName(panchang.nakshatra.index, locale)} समाप्त होता है` : `Leaving ${nakshatraName(panchang.nakshatra.index, locale)}`,
      icon: "nakshatra",
      tone: "neutral",
    });
  if (tMoon.nextIngress && localDateString(new Date(tMoon.nextIngress.at), tz) === date)
    items.push({ id: "moonsign", at: tMoon.nextIngress.at, title: hi ? `चंद्रमा ${signName(tMoon.nextIngress.sign, locale)} में` : `Moon moves into ${signName(tMoon.nextIngress.sign, locale)}`, detail: hi ? "चंद्र राशि बदलती है" : "A new Moon sign for the day", icon: "transit", tone: "neutral" });
  if (panchang.sunset) items.push({ id: "sunset", at: panchang.sunset, title: hi ? "सूर्यास्त" : "Sunset", detail: hi ? "दिन का भाग पूरा" : "Daylight ends", icon: "today", tone: "neutral" });

  const dayStart = panchang.sunrise ? Date.parse(panchang.sunrise) - 2 * 3600000 : 0;
  const timeline = items.filter((i) => Date.parse(i.at) >= dayStart && localDateString(new Date(i.at), tz) <= date).sort((a, b) => a.at.localeCompare(b.at));

  return { date, panchang, transits, signals, headline, subline, tone, timeline };
}

export function greeting(at: Date, timeZone: string, locale: Locale): string {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone }).format(at));
  if (locale === "hi") return h < 12 ? "सुप्रभात" : h < 17 ? "नमस्ते" : "शुभ संध्या";
  return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}
