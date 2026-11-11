import { computeTransits, type PlanetId } from "@naksha/engine";
import { dms, formatBirthDate, formatBirthTime, formatDate, nakshatraName, ordinal, planetName, signName } from "@naksha/core/format";
import { DIGNITY_LABEL, HOUSE_KB, pick } from "@naksha/core/kb";
import { observations } from "@naksha/core/observations";
import { router, useLocalSearchParams } from "expo-router";
import { type ComponentRef, useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import Animated from "react-native-reanimated";
import { NorthChart } from "@/charts/charts";
import { AshtakavargaSection, JaiminiSection, VarshaphalSection, YoginiSection } from "@/components/kundli-depth";
import { useChart, useCurrentDasha, useDashas, useDoshas, useYogas } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { useNow } from "@/lib/now";
import { store, useActiveProfile, useAppState } from "@/lib/store";
import { alpha, radius, useTheme } from "@/theme";
import { Avatar, Badge, GlassIcon, Icon, PlanetOrb, Press, Segmented, Surface, T, Tag, type Tone, ZodiacIcon } from "@/ui/kit";
import { Screen } from "@/ui/screen";

const TABS = ["overview", "planets", "houses", "dashas", "strength", "yogas", "doshas", "jaimini", "annual", "transits"] as const;
type Tab = (typeof TABS)[number];

const LORD: Record<PlanetId, string> = { sun: "#ffb14a", moon: "#b9c4d9", mars: "#ff7a52", mercury: "#5fc9a8", jupiter: "#f2b46b", venus: "#ffd27a", saturn: "#9b8cff", rahu: "#7a5cff", ketu: "#7aa6c9" };
const dignityTone = (d: string): Tone => (d === "exalted" || d === "own" || d === "moolatrikona" ? "mint" : d === "debilitated" ? "rose" : "neutral");

function Pills({ value, onChange }: { value: Tab; onChange: (t: Tab) => void }) {
  const c = useTheme();
  const { t } = useT();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const layout = useRef<Record<string, { x: number; width: number }>>({});
  const viewWidth = useRef(0);
  // Keep the selected tab in view; there are more tabs than fit on a phone.
  const reveal = (id: Tab) => {
    const l = layout.current[id];
    if (l && viewWidth.current) scroll.current?.scrollTo({ x: Math.max(0, l.x - (viewWidth.current - l.width) / 2), animated: true });
  };
  useEffect(() => {
    reveal(value);
  }, [value]);
  return (
    <ScrollView
      ref={scroll}
      horizontal
      showsHorizontalScrollIndicator={false}
      onLayout={(e) => {
        viewWidth.current = e.nativeEvent.layout.width;
      }}
      style={{ marginHorizontal: -20 }}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
    >
      {TABS.map((id) => {
        const on = id === value;
        return (
          <Press
            key={id}
            onPress={() => onChange(id)}
            onLayout={(e) => {
              layout.current[id] = { x: e.nativeEvent.layout.x, width: e.nativeEvent.layout.width };
              if (id === value) reveal(id);
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={{ height: 40, paddingHorizontal: 16, borderRadius: radius.pill, justifyContent: "center", backgroundColor: on ? c.primary : c.fill2 }}
          >
            <T v="bodySm" weight="semibold" color={on ? c.onPrimary : c.text2}>
              {t(`kundli.tabs.${id}`)}
            </T>
          </Press>
        );
      })}
    </ScrollView>
  );
}

function Bar({ value, color }: { value: number; color: string }) {
  const c = useTheme();
  return (
    <View style={{ height: 8, borderRadius: 4, backgroundColor: c.card3, overflow: "hidden" }}>
      <Animated.View style={{ width: `${Math.max(3, Math.min(100, value * 100))}%`, height: "100%", borderRadius: 4, backgroundColor: color }} />
    </View>
  );
}

export default function KundliScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const params = useLocalSearchParams<{ tab?: string }>();
  const settings = useAppState((s) => s.settings);
  const profile = useActiveProfile();
  const { chart, error } = useChart(profile, settings);
  const now = useNow();
  const [tab, setTab] = useState<Tab>((TABS as readonly string[]).includes(params.tab ?? "") ? (params.tab as Tab) : "overview");
  const dashas = useDashas(chart);
  const cur = useCurrentDasha(chart, now);
  const yogas = useYogas(chart);
  const doshas = useDoshas(chart);
  const transits = useMemo(() => (chart ? computeTransits(chart, now) : []), [chart, now]);
  const obs = useMemo(() => (chart && doshas ? observations(chart, yogas, doshas.mangal, locale) : []), [chart, yogas, doshas, locale]);
  const [openMd, setOpenMd] = useState<number | null>(null);
  const [dashaSystem, setDashaSystem] = useState<"vimshottari" | "yogini">("vimshottari");

  if (!profile) return <Screen tone="violet">{null}</Screen>;
  if (!chart) {
    return (
      <Screen tone="violet">
        <T v="title1">{profile.name}</T>
        <T color={c.rose}>{error}</T>
      </Screen>
    );
  }
  const b = profile.birth;
  const moon = chart.planets.find((p) => p.id === "moon")!;
  const sun = chart.planets.find((p) => p.id === "sun")!;
  const openPlanet = (id: PlanetId) => router.push(`/planet/${id}`);
  const openHouse = (n: number) => router.push(`/house/${n}`);
  const pct = (s: string, e: string) => Math.max(0, Math.min(1, (now.getTime() - Date.parse(s)) / (Date.parse(e) - Date.parse(s))));

  return (
    <Screen tone="violet">
      <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
        <Press onPress={() => router.push("/more/profiles")}>
          <Avatar name={profile.name} id={profile.id} size={56} />
        </Press>
        <View style={{ flex: 1 }}>
          <T v="title1" numberOfLines={1}>
            {profile.name}
          </T>
          <T v="bodySm" color={c.text2} numberOfLines={1}>
            {formatBirthDate(b.date, locale)}
            {b.time ? `, ${formatBirthTime(b.time, locale)}` : ""}
            {b.placeName ? `, ${b.placeName.split(",")[0]}` : ""}
          </T>
        </View>
        <Press onPress={() => router.push("/share" as never)} accessibilityLabel={locale === "hi" ? "शेयर करें" : "Share"} style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: c.fill2 }}>
          <Icon name="share" size={16} />
        </Press>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: -8 }}>
        {b.timeAccuracy === "exact" ? <Tag tone="mint">{t("kundli.timeExact")}</Tag> : b.timeAccuracy === "approximate" ? <Tag tone="sun">{t("kundli.timeApprox")}</Tag> : <Tag tone="now">{t("kundli.timeUnknown")}</Tag>}
        <Segmented
          size="sm"
          value={settings.mode}
          onChange={(m) => store.setSettings({ mode: m })}
          options={[
            { value: "simple", label: t("common.simple") },
            { value: "advanced", label: t("common.advanced") },
          ]}
        />
      </View>
      <Pills value={tab} onChange={setTab} />

      <Animated.View key={tab} style={{ gap: 16 }}>
        {tab === "overview" ? (
          <>
            <Surface style={{ padding: 10 }}>
              <NorthChart lagnaSign={chart.lagna?.sign ?? null} fallbackSign={moon.sign} placements={chart.planets} locale={locale} mode={settings.mode} onPlanet={openPlanet} onHouse={openHouse} />
              <T v="caption" color={c.text3} style={{ textAlign: "center", marginTop: 4 }}>
                {locale === "hi" ? "किसी ग्रह या भाव पर टैप करें" : "Tap any planet or house"}
              </T>
            </Surface>
            <View style={{ flexDirection: "row", gap: 10 }}>
              {[
                { label: t("kundli.lagna"), sign: chart.lagna?.sign ?? null },
                { label: t("kundli.moonSign"), sign: moon.sign },
                { label: t("kundli.sunSign"), sign: sun.sign },
              ].map((x) => (
                <View key={x.label} style={{ flex: 1, alignItems: "center", gap: 6, paddingVertical: 14, borderRadius: radius.md, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
                  {x.sign !== null ? <ZodiacIcon sign={x.sign} size={46} /> : <GlassIcon name="kundli" size={46} />}
                  <T v="micro" color={c.text3}>
                    {x.label}
                  </T>
                  <T v="bodySm" weight="semibold">
                    {x.sign !== null ? signName(x.sign, locale) : "—"}
                  </T>
                </View>
              ))}
            </View>
            <Press onPress={() => router.push(`/planet/moon`)} style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: radius.lg, backgroundColor: alpha(c.violet, 0.14) }}>
              <GlassIcon name="nakshatra" size={48} />
              <View style={{ flex: 1 }}>
                <T v="caption" weight="semibold" color={c.violet}>
                  {t("kundli.birthNakshatra")}
                </T>
                <T v="title2">{nakshatraName(moon.nakshatra, locale)}</T>
                <T v="bodySm" color={c.text2}>
                  {t("common.pada")} {moon.pada}
                </T>
              </View>
              <Icon name="chevronRight" size={15} color={c.text3} />
            </Press>
            {cur ? (
              <Surface style={{ gap: 14 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <GlassIcon name="dasha" size={36} />
                  <T v="title3">{t("kundli.currentDasha")}</T>
                </View>
                {[cur.mahadasha, cur.antardasha].filter(Boolean).map((d, i) => (
                  <View key={i} style={{ gap: 8 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                      <PlanetOrb id={d!.lord} size={30} />
                      <View style={{ flex: 1 }}>
                        <T v="micro" color={c.text3}>
                          {i === 0 ? t("kundli.mahadasha") : t("kundli.antardasha")}
                        </T>
                        <T v="body" weight="semibold">
                          {planetName(d!.lord, locale)}
                        </T>
                      </View>
                      <T v="caption" color={c.text2}>
                        {formatDate(d!.start, locale, undefined, { day: undefined })} – {formatDate(d!.end, locale, undefined, { day: undefined })}
                      </T>
                    </View>
                    <Bar value={pct(d!.start, d!.end)} color={LORD[d!.lord]} />
                  </View>
                ))}
              </Surface>
            ) : null}
            {obs.length ? (
              <View style={{ gap: 10 }}>
                <T v="title2">{locale === "hi" ? "जानने योग्य" : "Worth knowing"}</T>
                {obs.slice(0, 6).map((o, i) => (
                  <Animated.View key={o.id}>
                    <Press onPress={() => (o.planet ? openPlanet(o.planet) : o.house ? openHouse(o.house) : undefined)} style={{ flexDirection: "row", gap: 12, padding: 14, borderRadius: radius.md, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
                      {o.planet ? <PlanetOrb id={o.planet} size={36} /> : <GlassIcon name="insight" size={36} />}
                      <View style={{ flex: 1 }}>
                        <T v="bodySm">{o.text}</T>
                        <T v="caption" color={c.text3} style={{ marginTop: 4 }}>
                          {o.why}
                        </T>
                      </View>
                    </Press>
                  </Animated.View>
                ))}
              </View>
            ) : null}
          </>
        ) : null}

        {tab === "planets"
          ? chart.planets.map((p, i) => (
              <Animated.View key={p.id}>
                <Press onPress={() => openPlanet(p.id)} style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 14, borderRadius: radius.md, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
                  <PlanetOrb id={p.id} size={56} />
                  <View style={{ flex: 1, gap: 4 }}>
                    <T v="title3">{planetName(p.id, locale, settings.mode)}</T>
                    <T v="bodySm" color={c.text2}>
                      {signName(p.sign, locale)} {settings.mode === "advanced" ? dms(p.degreeInSign) : ""} · {locale === "hi" ? `भाव ${p.house}` : `${ordinal(p.house, locale)} house`}
                    </T>
                    <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
                      {p.dignity ? <Tag tone={dignityTone(p.dignity)}>{pick(DIGNITY_LABEL[p.dignity]!, locale)}</Tag> : null}
                      {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <Tag tone="now">{t("common.retrograde")}</Tag> : null}
                      {p.combust ? <Tag tone="sun">{t("common.combust")}</Tag> : null}
                    </View>
                  </View>
                  <Icon name="chevronRight" size={15} color={c.text3} />
                </Press>
              </Animated.View>
            ))
          : null}

        {tab === "houses" ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            {chart.houses.map((h, i) => (
              <Animated.View key={h.number} style={{ width: "48%", flexGrow: 1 }}>
                <Press onPress={() => openHouse(h.number)} style={{ padding: 14, borderRadius: radius.md, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder, gap: 8, minHeight: 132 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                    <ZodiacIcon sign={h.sign} size={36} />
                    <T v="title2" color={c.text3}>
                      {h.number}
                    </T>
                  </View>
                  <T v="bodySm" weight="semibold" numberOfLines={1}>
                    {pick(HOUSE_KB[h.number - 1]!.name, locale)}
                  </T>
                  <T v="caption" color={c.text2}>
                    {signName(h.sign, locale)}
                  </T>
                  <View style={{ flexDirection: "row", gap: 2 }}>
                    {h.occupants.map((o) => (
                      <PlanetOrb key={o} id={o} size={22} />
                    ))}
                  </View>
                </Press>
              </Animated.View>
            ))}
          </View>
        ) : null}

        {tab === "dashas" ? (
          <Segmented
            value={dashaSystem}
            onChange={setDashaSystem}
            options={[
              { value: "vimshottari", label: locale === "hi" ? "विंशोत्तरी" : "Vimshottari" },
              { value: "yogini", label: locale === "hi" ? "योगिनी" : "Yogini" },
            ]}
          />
        ) : null}
        {tab === "dashas" && dashaSystem === "yogini" ? <YoginiSection chart={chart} locale={locale} now={now} /> : null}
        {tab === "strength" ? <AshtakavargaSection chart={chart} locale={locale} now={now} /> : null}
        {tab === "jaimini" ? <JaiminiSection chart={chart} locale={locale} /> : null}
        {tab === "annual" ? <VarshaphalSection chart={chart} locale={locale} now={now} /> : null}
        {tab === "dashas" && dashaSystem === "vimshottari" && dashas
          ? dashas.mahadashas.map((md, i) => {
              const active = cur?.mahadasha.start === md.start;
              const open = openMd === i || (openMd === null && active);
              return (
                <Animated.View key={md.start}>
                  <Press onPress={() => setOpenMd(open ? -1 : i)} style={{ padding: 14, borderRadius: radius.md, backgroundColor: active ? alpha(LORD[md.lord], 0.16) : c.card, borderWidth: active ? 1.5 : 0.5, borderColor: active ? LORD[md.lord] : c.glassBorder, gap: 10 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                      <PlanetOrb id={md.lord} size={40} />
                      <View style={{ flex: 1 }}>
                        <T v="body" weight="semibold">
                          {planetName(md.lord, locale)} {t("kundli.mahadasha")}
                        </T>
                        <T v="caption" color={c.text2}>
                          {formatDate(md.start, locale, undefined, { day: undefined })} – {formatDate(md.end, locale, undefined, { day: undefined })}
                        </T>
                      </View>
                      {active ? <Tag tone="now">{locale === "hi" ? "अभी" : "Now"}</Tag> : null}
                    </View>
                    {active ? <Bar value={pct(md.start, md.end)} color={LORD[md.lord]} /> : null}
                    {open && md.children?.length ? (
                      <View style={{ gap: 6, marginTop: 4 }}>
                        {md.children.map((ad) => {
                          const on = cur?.antardasha?.start === ad.start;
                          return (
                            <View key={ad.start} style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: 8, borderRadius: 14, backgroundColor: on ? c.fill2 : c.fill }}>
                              <PlanetOrb id={ad.lord} size={22} />
                              <T v="bodySm" weight={on ? "semibold" : "regular"} style={{ flex: 1 }}>
                                {planetName(ad.lord, locale)}
                              </T>
                              <T v="caption" color={c.text3}>
                                {formatDate(ad.start, locale, undefined, { day: undefined })}
                              </T>
                            </View>
                          );
                        })}
                      </View>
                    ) : null}
                  </Press>
                </Animated.View>
              );
            })
          : null}

        {tab === "yogas" ? (
          yogas.filter((y) => y.present).length ? (
            yogas
              .filter((y) => y.present)
              .map((y, i) => (
                <Animated.View key={y.id}>
                  <Surface style={{ gap: 8 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                      <GlassIcon name="yoga" size={40} />
                      <View style={{ flex: 1 }}>
                        <T v="title3">{y.name}</T>
                        <T v="caption" color={c.text3}>
                          {y.category}
                        </T>
                      </View>
                      {y.cancelled ? <Tag tone="sun">{locale === "hi" ? "भंग" : "Cancelled"}</Tag> : null}
                    </View>
                    <T v="bodySm">{y.evidence}</T>
                    <T v="caption" color={c.text3}>
                      {y.rule} · {y.source}
                    </T>
                  </Surface>
                </Animated.View>
              ))
          ) : (
            <T color={c.text2}>{locale === "hi" ? "कोई योग नहीं मिला।" : "No yogas found in this chart."}</T>
          )
        ) : null}

        {tab === "doshas" && doshas ? (
          <>
            <Surface style={{ gap: 10 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <PlanetOrb id="mars" size={44} />
                <T v="title3" style={{ flex: 1 }}>
                  {t("match.mangalDosha")}
                </T>
                <Tag tone={doshas.mangal.effective ? "rose" : doshas.mangal.present ? "sun" : "mint"}>{doshas.mangal.effective ? (locale === "hi" ? "उपस्थित" : "Present") : doshas.mangal.present ? (locale === "hi" ? "भंग सहित" : "Cancelled") : locale === "hi" ? "नहीं" : "Not present"}</Tag>
              </View>
              {doshas.mangal.checks.map((ch) => (
                <T key={ch.from} v="bodySm" color={c.text2}>
                  {ch.from === "lagna" ? t("kundli.lagna") : ch.from === "moon" ? planetName("moon", locale) : planetName("venus", locale)}: {locale === "hi" ? `भाव ${ch.house}` : `house ${ch.house}`} {ch.present ? "•" : ""}
                </T>
              ))}
              {doshas.mangal.cancellations.map((x) => (
                <View key={x} style={{ flexDirection: "row", gap: 8, alignItems: "flex-start" }}>
                  <Badge name="check" color={c.mint} size={16} />
                  <T v="caption" color={c.text2} style={{ flex: 1 }}>
                    {x}
                  </T>
                </View>
              ))}
            </Surface>
            <Surface style={{ gap: 8 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <PlanetOrb id="rahu" size={44} />
                <T v="title3" style={{ flex: 1 }}>
                  Kaal Sarp
                </T>
                <Tag tone={doshas.kaalSarp.present ? "sun" : "mint"}>{doshas.kaalSarp.present ? (locale === "hi" ? "उपस्थित" : "Present") : locale === "hi" ? "नहीं" : "Not present"}</Tag>
              </View>
              <T v="caption" color={c.text3}>
                {locale === "hi" ? "शास्त्रीय ग्रंथों में वर्णित नहीं; बाद की लोकप्रिय अवधारणा।" : "Not described in classical texts; a later, popular concept."}
              </T>
            </Surface>
          </>
        ) : null}

        {tab === "transits"
          ? transits.map((p, i) => (
              <Animated.View key={p.id}>
                <Press onPress={() => openPlanet(p.id)} style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: radius.md, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder }}>
                  <PlanetOrb id={p.id} size={44} />
                  <View style={{ flex: 1 }}>
                    <T v="body" weight="semibold">
                      {planetName(p.id, locale)}
                    </T>
                    <T v="bodySm" color={c.text2}>
                      {signName(p.sign, locale)} · {locale === "hi" ? `भाव ${p.houseFromLagna ?? p.houseFromMoon}` : `${ordinal(p.houseFromLagna ?? p.houseFromMoon, locale)} house`}
                    </T>
                  </View>
                  {p.retrograde && p.id !== "rahu" && p.id !== "ketu" ? <Tag tone="now">{t("common.retrograde")}</Tag> : null}
                </Press>
              </Animated.View>
            ))
          : null}
      </Animated.View>
      <T v="caption" color={c.text3} style={{ textAlign: "center" }}>
        {t("common.traditionalNote")}
      </T>
    </Screen>
  );
}
