import {
  ashtakavarga, type Chart, computeTransits, jaimini, KARAKA_INFO, SEVEN, type SevenPlanet, upagrahas, varshaphal, YOGINIS, yoginiDasha,
} from "@naksha/engine";
import { dms, formatDate, nakshatraName, ordinal, planetName, signName } from "@naksha/core/format";
import type { Locale } from "@naksha/core/types";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { NorthChart } from "@/charts/charts";
import { L } from "@/lib/place";
import { alpha, radius, useTheme } from "@/theme";
import { Icon, PlanetOrb, Press, Surface, T, Tag, ZodiacIcon } from "@/ui/kit";

const within = (s: string, e: string, now: number) => Date.parse(s) <= now && now < Date.parse(e);
const houseLabel = (n: number, locale: Locale) => (locale === "hi" ? `भाव ${n}` : `${ordinal(n, locale)} house`);

/* ------------------------------------------------------------------ */
/* Ashtakavarga                                                        */
/* ------------------------------------------------------------------ */

export function AshtakavargaSection({ chart, locale, now }: { chart: Chart; locale: Locale; now: Date }) {
  const c = useTheme();
  const av = useMemo(() => ashtakavarga(chart), [chart]);
  const [pick, setPick] = useState<SevenPlanet | "sav">("sav");
  const ref = chart.lagna?.sign ?? chart.planets.find((p) => p.id === "moon")!.sign;
  const transits = useMemo(() => computeTransits(chart, now).filter((p) => p.id === "saturn" || p.id === "jupiter" || p.id === "mars" || p.id === "sun"), [chart, now]);
  const row = pick === "sav" ? av.sav : av.bav[pick];
  const strong = (v: number) => (pick === "sav" ? (v >= 30 ? c.mint : v >= 25 ? c.sky : c.rose) : v >= 5 ? c.mint : v >= 4 ? c.sky : c.rose);

  return (
    <>
      <Surface style={{ gap: 12 }}>
        <T v="title3">{L(locale, "Strength of each house", "हर भाव की शक्ति")}</T>
        <T v="caption" color={c.text2}>
          {pick === "sav"
            ? L(locale, "Sarvashtakavarga: bindus each house gets from all seven planets and the Lagna (total 337). 28 is average; above 30 is strong.", "सर्वाष्टकवर्ग: सातों ग्रहों और लग्न से हर भाव को मिले बिंदु (कुल 337)। 28 औसत; 30 से ऊपर प्रबल।")
            : L(locale, `${planetName(pick, locale)}'s own Ashtakavarga: 4 bindus is average. Transits of ${planetName(pick, locale)} through signs with 5 or more tend to go well.`, `${planetName(pick, locale)} का भिन्नाष्टकवर्ग: 4 बिंदु औसत। 5 या अधिक बिंदु वाली राशि में ${planetName(pick, locale)} का गोचर शुभ रहता है।`)}
        </T>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {(["sav", ...SEVEN] as const).map((p) => {
            const on = p === pick;
            return (
              <Press key={p} onPress={() => setPick(p)} style={{ paddingHorizontal: 11, height: 30, borderRadius: radius.pill, justifyContent: "center", backgroundColor: on ? c.primary : c.fill2 }}>
                <T v="caption" weight="semibold" color={on ? c.onPrimary : c.text2}>
                  {p === "sav" ? L(locale, "All (SAV)", "सर्व") : planetName(p, locale)}
                </T>
              </Press>
            );
          })}
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {Array.from({ length: 12 }, (_, i) => {
            const sign = (ref + i) % 12;
            const v = row[sign]!;
            const col = strong(v);
            return (
              <View key={i} style={{ width: "23.5%", flexGrow: 1, alignItems: "center", paddingVertical: 10, borderRadius: radius.md, backgroundColor: alpha(col, 0.14), gap: 2 }}>
                <T v="micro" color={c.text3}>
                  {houseLabel(i + 1, locale)}
                </T>
                <T v="title2" color={col}>
                  {v}
                </T>
                <T v="micro" color={c.text2}>
                  {signName(sign, locale)}
                </T>
              </View>
            );
          })}
        </View>
        {av.approximate ? (
          <T v="micro" color={c.text3}>
            {L(locale, "Birth time unknown: houses are counted from the Moon and the Lagna's contribution is approximate.", "जन्म समय अज्ञात: भाव चंद्र से गिने गए हैं।")}
          </T>
        ) : null}
      </Surface>
      <Surface style={{ gap: 10 }}>
        <T v="title3">{L(locale, "Transits through your bindus now", "अभी गोचर और आपके बिंदु")}</T>
        {transits.map((p) => {
          const bav = av.bav[p.id as SevenPlanet];
          const v = bav[p.sign]!;
          const col = v >= 5 ? c.mint : v >= 4 ? c.sky : c.rose;
          return (
            <View key={p.id} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <PlanetOrb id={p.id} size={34} />
              <View style={{ flex: 1 }}>
                <T v="bodySm" weight="semibold">
                  {planetName(p.id, locale)} {L(locale, "in", "")} {signName(p.sign, locale)}
                </T>
                <T v="caption" color={c.text2}>
                  {v >= 5 ? L(locale, "Supportive transit", "सहायक गोचर") : v >= 4 ? L(locale, "Average transit", "सामान्य गोचर") : L(locale, "Testing transit; go steady", "परीक्षा का गोचर; संभलकर")}
                </T>
              </View>
              <View style={{ paddingHorizontal: 10, height: 28, borderRadius: radius.pill, justifyContent: "center", backgroundColor: alpha(col, 0.16) }}>
                <T v="caption" weight="bold" color={col}>
                  {v} / 8
                </T>
              </View>
            </View>
          );
        })}
      </Surface>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Jaimini and special points                                          */
/* ------------------------------------------------------------------ */

export function JaiminiSection({ chart, locale }: { chart: Chart; locale: Locale }) {
  const c = useTheme();
  const [scheme, setScheme] = useState<7 | 8>(7);
  const j = useMemo(() => jaimini(chart, scheme), [chart, scheme]);
  const u = useMemo(() => upagrahas(chart), [chart]);
  const ref = chart.lagna?.sign ?? chart.planets.find((p) => p.id === "moon")!.sign;
  const pos = (sign: number) => `${signName(sign, locale)} · ${houseLabel(((sign - ref + 12) % 12) + 1, locale)}`;
  return (
    <>
      <Surface style={{ gap: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <T v="title3">{L(locale, "Chara karakas", "चर कारक")}</T>
          <Press onPress={() => setScheme((s) => (s === 7 ? 8 : 7))} style={{ paddingHorizontal: 11, height: 30, borderRadius: radius.pill, justifyContent: "center", backgroundColor: c.fill2 }}>
            <T v="caption" weight="semibold">
              {scheme === 7 ? L(locale, "7 karakas", "7 कारक") : L(locale, "8 karakas (with Rahu)", "8 कारक (राहु सहित)")}
            </T>
          </Press>
        </View>
        {j.karakas.map((k) => (
          <View key={k.code} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <PlanetOrb id={k.planet} size={34} />
            <View style={{ flex: 1 }}>
              <T v="bodySm" weight="semibold">
                {locale === "hi" ? KARAKA_INFO[k.code].hi : KARAKA_INFO[k.code].name} · {planetName(k.planet, locale)}
              </T>
              <T v="caption" color={c.text2}>
                {KARAKA_INFO[k.code].signifies}
              </T>
            </View>
            <T v="caption" color={c.text3} style={{ fontVariant: ["tabular-nums"] }}>
              {dms(k.degree)}
            </T>
          </View>
        ))}
        <View style={{ backgroundColor: c.fill, borderRadius: radius.md, padding: 12, flexDirection: "row", alignItems: "center", gap: 12 }}>
          <ZodiacIcon sign={j.karakamsha} size={40} />
          <View style={{ flex: 1 }}>
            <T v="bodySm" weight="semibold">
              {L(locale, "Karakamsha", "कारकांश")}: {signName(j.karakamsha, locale)}
            </T>
            <T v="caption" color={c.text2}>
              {L(locale, "The Atmakaraka's navamsa sign: the soul's deeper calling in Jaimini astrology.", "आत्मकारक की नवांश राशि: आत्मा की गहरी पुकार।")}
            </T>
          </View>
        </View>
      </Surface>
      <Surface style={{ gap: 10 }}>
        <T v="title3">{L(locale, "Arudha padas", "आरूढ़ पद")}</T>
        <T v="caption" color={c.text2}>
          {L(locale, "How each area of life appears to the world. The Arudha Lagna is your image; the Upapada describes marriage.", "जीवन का हर क्षेत्र दुनिया को कैसा दिखता है। आरूढ़ लग्न आपकी छवि; उपपद विवाह।")}
        </T>
        {[0, 11, 6, 9, 3, 1].map((h) => (
          <View key={h} style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
            <T v="bodySm" color={c.text2}>
              {h === 0 ? L(locale, "Arudha Lagna (A1)", "आरूढ़ लग्न (A1)") : h === 11 ? L(locale, "Upapada (A12)", "उपपद (A12)") : `A${h + 1} · ${houseLabel(h + 1, locale)}`}
            </T>
            <T v="bodySm" weight="semibold">
              {pos(j.arudhas[h]!)}
            </T>
          </View>
        ))}
      </Surface>
      <Surface style={{ gap: 10 }}>
        <T v="title3">{L(locale, "Special points", "विशेष बिंदु")}</T>
        {(
          [
            [L(locale, "Gulika", "गुलिक"), u.gulika, L(locale, "Saturn's son: where obstacles and delays gather", "शनि पुत्र: बाधाओं का बिंदु")],
            [L(locale, "Mandi", "मांदी"), u.mandi, L(locale, "A close variant of Gulika used in Kerala practice", "केरल परंपरा में गुलिक का रूप")],
            [L(locale, "Bhrigu Bindu", "भृगु बिंदु"), u.bhriguBindu, L(locale, "Midpoint of Rahu and the Moon: a sensitive point for timing events", "राहु और चंद्र का मध्य बिंदु")],
          ] as const
        ).map(([name, p, note]) => (
          <View key={name} style={{ gap: 2 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
              <T v="bodySm" weight="semibold">
                {name}
              </T>
              <T v="bodySm" color={c.text2}>
                {p ? `${signName(p.sign, locale)} ${dms(p.degreeInSign)} · ${nakshatraName(p.nakshatra, locale)}` : L(locale, "Needs birth time", "जन्म समय चाहिए")}
              </T>
            </View>
            <T v="micro" color={c.text3}>
              {note}
            </T>
          </View>
        ))}
      </Surface>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Yogini dasha                                                        */
/* ------------------------------------------------------------------ */

export function YoginiSection({ chart, locale, now }: { chart: Chart; locale: Locale; now: Date }) {
  const c = useTheme();
  const y = useMemo(() => yoginiDasha(chart.planets.find((p) => p.id === "moon")!.longitude, new Date(chart.utc), chart.config.dashaYearDays), [chart]);
  const t = now.getTime();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      <T v="caption" color={c.text2}>
        {L(locale, "Yogini dasha runs in 36-year cycles of eight Yoginis. Many astrologers read it alongside Vimshottari to confirm timing.", "योगिनी दशा आठ योगिनियों का 36 वर्ष का चक्र है। इसे विंशोत्तरी के साथ समय की पुष्टि के लिए देखा जाता है।")}
      </T>
      {y.periods.map((p) => {
        const active = within(p.start, p.end, t);
        const info = YOGINIS.find((x) => x.name === p.yogini)!;
        const expanded = open === p.start || (open === null && active);
        return (
          <Press key={p.start} onPress={() => setOpen(expanded ? "-" : p.start)} style={{ padding: 14, borderRadius: radius.md, backgroundColor: active ? c.fill2 : c.card, borderWidth: active ? 1.5 : 0.5, borderColor: active ? c.violet : c.glassBorder, gap: 8 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <PlanetOrb id={p.lord} size={36} />
              <View style={{ flex: 1 }}>
                <T v="body" weight="semibold">
                  {locale === "hi" ? info.hi : p.yogini} <T v="caption" color={c.text3}>{`· ${planetName(p.lord, locale)} · ${info.years} ${L(locale, info.years === 1 ? "year" : "years", "वर्ष")}`}</T>
                </T>
                <T v="caption" color={c.text2}>
                  {formatDate(p.start, locale, undefined, { day: undefined })} – {formatDate(p.end, locale, undefined, { day: undefined })}
                </T>
              </View>
              {active ? <Tag tone="now">{L(locale, "Now", "अभी")}</Tag> : null}
            </View>
            {expanded && p.children ? (
              <View style={{ gap: 4 }}>
                {p.children.map((ch) => {
                  const on = within(ch.start, ch.end, t);
                  return (
                    <View key={ch.start} style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: 7, borderRadius: 12, backgroundColor: on ? alpha(c.violet, 0.16) : c.fill }}>
                      <PlanetOrb id={ch.lord} size={20} />
                      <T v="caption" weight={on ? "semibold" : "regular"} style={{ flex: 1 }}>
                        {locale === "hi" ? YOGINIS.find((x) => x.name === ch.yogini)!.hi : ch.yogini}
                      </T>
                      <T v="micro" color={c.text3}>
                        {formatDate(ch.start, locale, undefined, { day: undefined })}
                      </T>
                    </View>
                  );
                })}
              </View>
            ) : null}
          </Press>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Varshaphal                                                          */
/* ------------------------------------------------------------------ */

export function VarshaphalSection({ chart, locale, now }: { chart: Chart; locale: Locale; now: Date }) {
  const c = useTheme();
  const birthYear = Number(chart.birth.date.slice(0, 4));
  // The year of life running now: this year's return if it has passed, else last year's.
  const thisYear = now.getUTCFullYear();
  const current = useMemo(() => {
    const v = varshaphal(chart, thisYear);
    return Date.parse(v.returnUtc) <= now.getTime() ? thisYear : thisYear - 1;
  }, [chart, thisYear, now]);
  const [year, setYear] = useState(current);
  const v = useMemo(() => varshaphal(chart, Math.max(birthYear, year)), [chart, year, birthYear]);
  const yl = v.chart.lagna?.sign ?? v.chart.planets.find((p) => p.id === "moon")!.sign;
  const t = now.getTime();
  return (
    <>
      <Surface style={{ gap: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Press onPress={() => setYear((y) => Math.max(birthYear, y - 1))} style={{ width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center", backgroundColor: c.fill2 }}>
            <Icon name="chevronLeft" size={14} />
          </Press>
          <View style={{ alignItems: "center" }}>
            <T v="title3">
              {year}–{String(year + 1).slice(2)}
            </T>
            <T v="caption" color={c.text3}>
              {L(locale, `Year ${v.age + 1} of life`, `जीवन का ${v.age + 1}वाँ वर्ष`)}
            </T>
          </View>
          <Press onPress={() => setYear((y) => y + 1)} style={{ width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center", backgroundColor: c.fill2 }}>
            <Icon name="chevronRight" size={14} />
          </Press>
        </View>
        <NorthChart lagnaSign={v.chart.lagna?.sign ?? null} fallbackSign={yl} placements={v.chart.planets.map((p) => ({ id: p.id, sign: p.sign, longitude: p.longitude, retrograde: p.retrograde }))} locale={locale} mode="simple" />
        {(
          [
            [L(locale, "Solar return", "सौर प्रत्यावर्तन"), formatDate(v.returnUtc, locale, chart.birth.timeZone, { hour: "numeric", minute: "2-digit" })],
            [L(locale, "Year Lagna", "वर्ष लग्न"), `${signName(yl, locale)} · ${L(locale, "lord", "स्वामी")} ${planetName(v.yearLagnaLord, locale)}`],
            [L(locale, "Muntha", "मुंथा"), `${signName(v.muntha.sign, locale)} · ${houseLabel(v.muntha.house, locale)} · ${planetName(v.muntha.lord, locale)}`],
          ] as const
        ).map(([k, val]) => (
          <View key={k} style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
            <T v="bodySm" color={c.text2}>
              {k}
            </T>
            <T v="bodySm" weight="semibold" style={{ flexShrink: 1, textAlign: "right" }}>
              {val}
            </T>
          </View>
        ))}
        <T v="micro" color={c.text3}>
          {[6, 8, 12].includes(v.muntha.house)
            ? L(locale, "Muntha in the 6th, 8th or 12th is traditionally a year to go carefully with health and spending.", "मुंथा 6, 8 या 12वें भाव में: स्वास्थ्य और खर्च में सावधानी का वर्ष।")
            : [1, 9, 10, 11].includes(v.muntha.house)
              ? L(locale, "Muntha in the 1st, 9th, 10th or 11th is traditionally a progressive year.", "मुंथा 1, 9, 10 या 11वें भाव में: प्रगति का वर्ष।")
              : L(locale, "Muntha shows the year's focus; read it with the year Lagna lord.", "मुंथा वर्ष का केंद्र दिखाता है।")}
        </T>
      </Surface>
      <Surface style={{ gap: 6 }}>
        <T v="title3" style={{ marginBottom: 4 }}>
          {L(locale, "Mudda dasha for the year", "वर्ष की मुद्दा दशा")}
        </T>
        {v.mudda.map((m) => {
          const on = within(m.start, m.end, t);
          return (
            <View key={m.start} style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: on ? 8 : 0, margin: on ? -8 : 0, borderRadius: 12, backgroundColor: on ? c.fill2 : "transparent" }}>
              <PlanetOrb id={m.lord} size={26} />
              <T v="bodySm" weight={on ? "semibold" : "regular"} style={{ flex: 1 }}>
                {planetName(m.lord, locale)}
              </T>
              <T v="caption" color={c.text2}>
                {formatDate(m.start, locale, chart.birth.timeZone, { year: undefined })} – {formatDate(m.end, locale, chart.birth.timeZone, { year: undefined })}
              </T>
            </View>
          );
        })}
        <T v="micro" color={c.text3} style={{ marginTop: 4 }}>
          {L(locale, "Cast for the birthplace in the sidereal (Lahiri) zodiac. Some astrologers cast the annual chart for where you live now.", "जन्म स्थान के लिए, निरयण (लाहिड़ी) राशिचक्र में। कुछ ज्योतिषी वर्तमान निवास के लिए बनाते हैं।")}
        </T>
      </Surface>
    </>
  );
}
