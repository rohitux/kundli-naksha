import { type KootaResult, matchCharts, moonFacts, papasamya, porutham } from "@naksha/engine";
import type { Profile } from "@naksha/core/types";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Share, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { GunaGauge } from "@/charts/charts";
import { getChart } from "@/lib/chart";
import { useT } from "@/lib/i18n";
import { useAppState } from "@/lib/store";
import { alpha, radius, useTheme } from "@/theme";
import { Avatar, Badge, Button, GlassIcon, Icon, PlanetOrb, Press, Segmented, Surface, T, Tag } from "@/ui/kit";
import { inviteLink } from "@/lib/invite";
import { useActiveProfile } from "@/lib/store";
import { Screen, ScreenHeader } from "@/ui/screen";

type Role = "bride" | "groom";
const KOOTA_ICON = { varna: "profile", vashya: "match", tara: "nakshatra", yoni: "insight", "graha-maitri": "transit", gana: "yoga", bhakoot: "kundli", nadi: "dasha" } as const;

function Slot({ role, p, onPress }: { role: Role; p: Profile | null; onPress: () => void }) {
  const c = useTheme();
  const { t } = useT();
  return (
    <Press onPress={onPress} style={{ flex: 1, alignItems: "center", gap: 8 }}>
      <View>
        {p ? <Avatar name={p.name} id={p.id} size={78} /> : <View style={{ width: 78, height: 78, borderRadius: 39, borderWidth: 2, borderStyle: "dashed", borderColor: c.line2 }} />}
        <View style={{ position: "absolute", bottom: -2, [role === "bride" ? "left" : "right"]: -2 }}>
          <Badge name="chevronDown" color={role === "bride" ? c.rose : c.sky} size={24} ring={c.card} />
        </View>
      </View>
      <T v="micro" color={c.text3}>
        {role === "bride" ? t("match.bride") : t("match.groom")}
      </T>
      <T v="title3" numberOfLines={1}>
        {p?.name.split(" ")[0] ?? t("match.choose")}
      </T>
    </Press>
  );
}

function KootaRow({ k, bride, groom, i }: { k: KootaResult; bride: Profile; groom: Profile; i: number }) {
  const c = useTheme();
  const [open, setOpen] = useState(false);
  const r = k.score / k.max;
  const color = r >= 0.75 ? c.mint : r >= 0.4 ? c.sun : c.rose;
  return (
    <Animated.View>
      <Press onPress={() => setOpen(!open)} haptic style={{ paddingVertical: 12, gap: 8 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <GlassIcon name={KOOTA_ICON[k.id]} size={34} />
          <View style={{ flex: 1, gap: 6 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <T v="body" weight="semibold">
                {k.name}
              </T>
              <T v="bodySm" weight="semibold">
                {k.score}
                <T v="bodySm" color={c.text3}>
                  /{k.max}
                </T>
              </T>
            </View>
            <View style={{ height: 8, borderRadius: 4, backgroundColor: c.card3, overflow: "hidden" }}>
              <View style={{ width: `${Math.max(3, r * 100)}%`, height: "100%", borderRadius: 4, backgroundColor: color }} />
            </View>
          </View>
        </View>
        {open ? (
          <Animated.View style={{ gap: 8, paddingLeft: 46 }}>
            <T v="bodySm" color={c.text2}>
              {k.compares}
            </T>
            <View style={{ flexDirection: "row", gap: 8 }}>
              {[
                [bride.name, k.bride],
                [groom.name, k.groom],
              ].map(([n, v]) => (
                <View key={n} style={{ flex: 1, backgroundColor: c.fill, borderRadius: 14, padding: 10 }}>
                  <T v="micro" color={c.text3} numberOfLines={1}>
                    {n}
                  </T>
                  <T v="bodySm" weight="semibold">
                    {v}
                  </T>
                </View>
              ))}
            </View>
            <T v="bodySm">{k.explanation}</T>
          </Animated.View>
        ) : null}
      </Press>
    </Animated.View>
  );
}

export default function MatchScreen() {
  const c = useTheme();
  const { t, locale } = useT();
  const hi = locale === "hi";
  const profiles = useAppState((s) => s.profiles);
  const settings = useAppState((s) => s.settings);
  const [ids, setIds] = useState<{ bride: string | null; groom: string | null }>({ bride: null, groom: null });
  const [picking, setPicking] = useState<Role | null>(null);
  const spin = useSharedValue(0);
  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value}deg` }] }));

  const defaults = useMemo(() => {
    const f = profiles.find((p) => p.gender === "female");
    const m = profiles.find((p) => p.gender === "male");
    const b = f ?? profiles[0];
    const g = m && m.id !== b?.id ? m : profiles.find((p) => p.id !== b?.id);
    return { bride: b?.id ?? null, groom: g?.id ?? null };
  }, [profiles]);
  const bId = ids.bride ?? defaults.bride;
  const gId = ids.groom ?? defaults.groom;
  const bride = profiles.find((p) => p.id === bId) ?? null;
  const groom = profiles.find((p) => p.id === gId) ?? null;
  const [method, setMethod] = useState<"north" | "south">("north");
  const me = useActiveProfile();
  const result = useMemo(() => {
    if (!bride || !groom || bride.id === groom.id) return null;
    try {
      const bc = getChart(bride, settings);
      const gc = getChart(groom, settings);
      return { ...matchCharts(bc, gc), porutham: porutham(moonFacts(bc), moonFacts(gc)), papa: papasamya(bc, gc) };
    } catch {
      return null;
    }
  }, [bride, groom, settings]);
  const invite = async () => {
    if (!me) return;
    const url = inviteLink(me);
    await Share.share({
      message: hi
        ? `${me.name.split(" ")[0]} ने आपको कुंडली नक्शा पर कुंडली मिलान के लिए बुलाया है। ऐप में खोलें: ${url}`
        : `${me.name.split(" ")[0]} invited you to match Kundlis on Kundli Naksha. Open in the app: ${url}`,
    });
  };

  return (
    <Screen tone="rose">
      <ScreenHeader title={t("match.title")} subtitle={t("match.subtitle")} />
      <Surface style={{ gap: 14 }}>
        <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
          <Slot role="bride" p={bride} onPress={() => setPicking(picking === "bride" ? null : "bride")} />
          <Press
            onPress={() => {
              spin.value = withSpring(spin.value + 180, { damping: 14 });
              setIds({ bride: gId, groom: bId });
            }}
            accessibilityLabel={t("match.swap")}
            style={{ marginTop: 18 }}
          >
            <Animated.View style={[{ width: 46, height: 46, borderRadius: 23, backgroundColor: c.primary, alignItems: "center", justifyContent: "center" }, spinStyle]}>
              <Icon name="swap" size={19} color={c.onPrimary} weight="bold" />
            </Animated.View>
          </Press>
          <Slot role="groom" p={groom} onPress={() => setPicking(picking === "groom" ? null : "groom")} />
        </View>
        {picking ? (
          <Animated.View style={{ gap: 6 }}>
            {profiles.map((p) => (
              <Press
                key={p.id}
                onPress={() => {
                  setIds((x) => ({ ...x, [picking]: p.id }));
                  setPicking(null);
                }}
                style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 8, borderRadius: 16, backgroundColor: (picking === "bride" ? bId : gId) === p.id ? c.fill2 : c.fill }}
              >
                <Avatar name={p.name} id={p.id} size={36} />
                <T v="body" weight="semibold" style={{ flex: 1 }}>
                  {p.name}
                </T>
              </Press>
            ))}
            <Button title={t("match.addPerson")} variant="secondary" full onPress={() => router.push({ pathname: "/profile-form", params: { mode: "other" } })} />
          </Animated.View>
        ) : null}
        {me ? (
          <Press onPress={() => void invite()} style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 40, borderRadius: radius.pill, backgroundColor: c.fill2 }}>
            <Icon name="share" size={14} />
            <T v="bodySm" weight="semibold">
              {hi ? `${me.name.split(" ")[0]} की कुंडली साथी को भेजें` : `Send ${me.name.split(" ")[0]}'s details to a partner`}
            </T>
          </Press>
        ) : null}
        {profiles.length < 2 ? (
          <View style={{ gap: 10 }}>
            <T v="bodySm" color={c.text2}>
              {t("match.needTwo")}
            </T>
            <Button title={t("match.addPerson")} full onPress={() => router.push({ pathname: "/profile-form", params: { mode: "other" } })} />
          </View>
        ) : null}
      </Surface>

      {result && bride && groom ? (
        <Animated.View key={`${bride.id}${groom.id}`} style={{ gap: 16 }}>
          <Segmented
            value={method}
            onChange={setMethod}
            options={[
              { value: "north", label: hi ? "गुण मिलान (उत्तर)" : "Guna Milan (North)" },
              { value: "south", label: hi ? "पोरुथम (दक्षिण)" : "Porutham (South)" },
            ]}
          />
          {method === "south" ? (
            <>
              <Surface style={{ alignItems: "center", gap: 6, backgroundColor: alpha(c.violet, c.scheme === "dark" ? 0.18 : 0.08) }}>
                <T v="title3">
                  {bride.name.split(" ")[0]} <T color={c.text3}>&</T> {groom.name.split(" ")[0]}
                </T>
                <T style={{ fontSize: 60, lineHeight: 70 }} weight="semibold">
                  {result.porutham.matched}
                  <T v="title2" color={c.text3}>
                    {" "}
                    / 10
                  </T>
                </T>
                <Tag tone={result.porutham.essentialsOk ? "mint" : "rose"}>
                  {result.porutham.essentialsOk ? (hi ? "रज्जु और वेध ठीक" : "Rajju and Vedha clear") : hi ? "रज्जु या वेध दोष" : "Rajju or Vedha fails"}
                </Tag>
                <T v="caption" color={c.text2} style={{ textAlign: "center", marginTop: 4 }}>
                  {result.porutham.method}
                </T>
              </Surface>
              <Surface style={{ gap: 2 }}>
                {result.porutham.items.map((it) => (
                  <View key={it.id} style={{ paddingVertical: 9, gap: 3 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                      <T v="body" weight="semibold">
                        {it.name}
                        {it.essential ? <T v="micro" color={c.now}>{hi ? "  आवश्यक" : "  essential"}</T> : null}
                      </T>
                      <Tag tone={it.grade === "good" ? "mint" : it.grade === "average" ? "sun" : "rose"}>
                        {it.grade === "good" ? (hi ? "उत्तम" : "Good") : it.grade === "average" ? (hi ? "मध्यम" : "Average") : hi ? "नहीं" : "Poor"}
                      </Tag>
                    </View>
                    <T v="caption" color={c.text2}>
                      {it.explanation}
                    </T>
                  </View>
                ))}
              </Surface>
              <Surface style={{ gap: 10 }}>
                <T v="title3">{hi ? "पापसाम्य" : "Papasamya"}</T>
                {(
                  [
                    [bride, result.papa.bride],
                    [groom, result.papa.groom],
                  ] as const
                ).map(([p, pts]) => (
                  <View key={p.id} style={{ flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: c.fill, borderRadius: 16, padding: 8 }}>
                    <Avatar name={p.name} id={p.id} size={28} />
                    <T v="bodySm" weight="semibold" style={{ flex: 1 }}>
                      {p.name.split(" ")[0]}
                    </T>
                    <T v="caption" color={c.text2}>
                      {hi ? `लग्न ${pts.fromLagna} · चंद्र ${pts.fromMoon} · शुक्र ${pts.fromVenus}` : `Lagna ${pts.fromLagna} · Moon ${pts.fromMoon} · Venus ${pts.fromVenus}`}
                    </T>
                    <T v="body" weight="bold">
                      {pts.total}
                    </T>
                  </View>
                ))}
                <T v="caption" color={result.papa.balanced ? c.mint : c.rose}>
                  {result.papa.note}
                </T>
              </Surface>
            </>
          ) : null}
          {method === "north" ? (
          <>
          <Surface style={{ alignItems: "center", gap: 6, backgroundColor: alpha(c.violet, c.scheme === "dark" ? 0.18 : 0.08) }}>
            <T v="title3">
              {bride.name.split(" ")[0]} <T color={c.text3}>&</T> {groom.name.split(" ")[0]}
            </T>
            <GunaGauge score={result.total} label={t("match.score")} />
            <T v="bodySm" color={c.text2} style={{ textAlign: "center" }}>
              {t("match.reading")}
            </T>
            <Button
              title={t("match.askAI")}
              icon={<GlassIcon name="ask" size={22} />}
              style={{ marginTop: 8, alignSelf: "center" }}
              onPress={() => router.push({ pathname: "/ask", params: { q: hi ? `${bride.name} और ${groom.name} के मिलान में ${result.total} गुण हैं। इसका पारंपरिक अर्थ समझाइए।` : `My Kundli match with ${groom.name} scores ${result.total} of 36. Explain what this means traditionally.` } })}
            />
          </Surface>
          <Surface>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 4 }}>
              <T v="title3">{t("match.kootas")}</T>
              <T v="bodySm" weight="semibold">
                {result.total} <T color={c.text3}>/ 36</T>
              </T>
            </View>
            {result.kootas.map((k, i) => (
              <KootaRow key={k.id} k={k} bride={bride} groom={groom} i={i} />
            ))}
          </Surface>
          <Surface style={{ gap: 12 }}>
            <T v="title3">{t("match.doshas")}</T>
            {[
              { title: t("match.nadiDosha"), present: result.nadiDosha.present, exceptions: result.nadiDosha.exceptions },
              { title: t("match.bhakootDosha"), present: result.bhakootDosha.present, exceptions: result.bhakootDosha.exceptions },
            ].map((d) => (
              <View key={d.title} style={{ gap: 6 }}>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <T v="body" weight="semibold">
                    {d.title}
                  </T>
                  <Tag tone={d.present ? "rose" : "mint"}>{d.present ? (hi ? "उपस्थित" : "Present") : hi ? "नहीं" : "Not present"}</Tag>
                </View>
                {d.present && d.exceptions.map((e) => (
                  <View key={e} style={{ flexDirection: "row", gap: 8, alignItems: "flex-start" }}>
                    <Badge name="check" color={c.mint} size={16} />
                    <T v="caption" color={c.text2} style={{ flex: 1 }}>
                      {e}
                    </T>
                  </View>
                ))}
              </View>
            ))}
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <PlanetOrb id="mars" size={32} />
              <T v="body" weight="semibold" style={{ flex: 1 }}>
                {t("match.mangalDosha")}
              </T>
            </View>
            {(
              [
                [bride, result.mangal.bride],
                [groom, result.mangal.groom],
              ] as const
            ).map(([p, m]) => (
              <View key={p.id} style={{ flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: c.fill, borderRadius: 16, padding: 8 }}>
                <Avatar name={p.name} id={p.id} size={28} />
                <T v="bodySm" weight="semibold" style={{ flex: 1 }}>
                  {p.name.split(" ")[0]}
                </T>
                <Tag tone={m.effective ? "rose" : m.present ? "sun" : "mint"}>{m.effective ? (hi ? "उपस्थित" : "Present") : m.present ? (hi ? "भंग सहित" : "Cancelled") : hi ? "नहीं" : "Not present"}</Tag>
              </View>
            ))}
            <T v="caption" color={c.text3}>
              {result.mangal.note}
            </T>
          </Surface>
          <T v="caption" color={c.text3} style={{ textAlign: "center" }}>
            {result.method}
          </T>
          </>
          ) : null}
        </Animated.View>
      ) : null}
    </Screen>
  );
}
