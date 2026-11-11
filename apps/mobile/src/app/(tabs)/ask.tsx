import type { PlanetId } from "@naksha/engine";
import { interpret } from "@naksha/core/ai/interpreter";
import { screen } from "@naksha/core/ai/safety";
import type { ChatMessage, Conversation } from "@naksha/core/types";
import * as Clipboard from "expo-clipboard";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { type ComponentRef, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Platform, ScrollView, TextInput, View } from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Markdown } from "@/components/markdown";
import { ART } from "@/lib/assets";
import { useChart } from "@/lib/chart";
import { translate, useT } from "@/lib/i18n";
import { store, uid, useActiveProfile, useAppState } from "@/lib/store";
import { alpha, font, radius, useTheme } from "@/theme";
import { Aurora, Avatar, Glass, GlassIcon, Icon, PlanetOrb, Press, T, tap } from "@/ui/kit";

const TILES = {
  en: [
    { q: "What does my Kundli traditionally indicate about my career?", icon: "transit" },
    { q: "Explain my current Mahadasha.", icon: "dasha" },
    { q: "What does my seventh house indicate?", icon: "match" },
    { q: "What is my Nakshatra and what does it mean?", icon: "nakshatra" },
  ],
  hi: [
    { q: "मेरी कुंडली करियर के बारे में पारंपरिक रूप से क्या कहती है?", icon: "transit" },
    { q: "मेरी वर्तमान महादशा समझाइए।", icon: "dasha" },
    { q: "मेरा सप्तम भाव क्या दर्शाता है?", icon: "match" },
    { q: "मेरा नक्षत्र क्या है और इसका क्या अर्थ है?", icon: "nakshatra" },
  ],
} as const;

function useKeyboardOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow", () => setOpen(true));
    const hide = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide", () => setOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return open;
}

function Thinking() {
  const c = useTheme();
  const { t } = useT();
  return (
    <View style={{ gap: 10 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Image source={ART.orb} style={{ width: 30, height: 23 }} contentFit="contain" />
        <T v="body" weight="semibold">
          Kundli Naksha
        </T>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <ActivityIndicator size="small" color={c.text3} />
        <T v="body" color={c.text3}>
          {t("ask.thinking")}…
        </T>
      </View>
    </View>
  );
}

function AskInner() {
  const c = useTheme();
  const { t, locale } = useT();
  const insets = useSafeAreaInsets();
  const kb = useKeyboardOpen();
  const params = useLocalSearchParams<{ q?: string }>();
  const settings = useAppState((s) => s.settings);
  const all = useAppState((s) => s.conversations);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const handled = useRef<string | null>(null);

  const convs = useMemo(() => all.filter((x) => x.profileId === profile?.id).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [all, profile?.id]);
  const active = convs.find((x) => x.id === activeId) ?? null;

  const send = async (question: string) => {
    const q = question.trim();
    if (!q || busy || !chart || !profile) return;
    tap();
    setInput("");
    Keyboard.dismiss();
    setBusy(true);
    const now = new Date();
    let conv: Conversation = active ?? { id: uid(), profileId: profile.id, title: q.slice(0, 80), messages: [], createdAt: now.toISOString(), updatedAt: now.toISOString() };
    conv = { ...conv, messages: [...conv.messages, { id: uid(), role: "user", content: q, createdAt: now.toISOString() }], updatedAt: now.toISOString() };
    const save = (x: Conversation) => store.update({ conversations: [x, ...store.get().conversations.filter((y) => y.id !== x.id)] });
    save(conv);
    setActiveId(conv.id);
    const safety = screen(q);
    const replyLocale = /[ऀ-ॿ]/.test(q) ? "hi" : locale;
    const safetyText = safety ? translate(replyLocale, `safety.${safety}`) : null;
    const history = settings.aiMemory ? conv.messages.slice(-9, -1) : [];
    // A short reading beat so the answer doesn't flash in.
    await new Promise((r) => setTimeout(r, 700));
    const local = interpret({ question: q, chart, now, locale, mode: settings.mode, history, safety, safetyText });
    const msg: ChatMessage = safety === "crisis" ? { id: uid(), role: "assistant", content: safetyText!, createdAt: new Date().toISOString(), answeredBy: "safety" } : { id: uid(), role: "assistant", content: local.content, createdAt: new Date().toISOString(), answeredBy: "interpreter", refs: local.refs, followUps: local.followUps };
    conv = { ...conv, messages: [...conv.messages, msg], updatedAt: new Date().toISOString() };
    save(conv);
    setBusy(false);
  };

  useEffect(() => {
    if (params.q && handled.current !== params.q && chart) {
      handled.current = params.q;
      setActiveId(null);
      void send(params.q);
      router.setParams({ q: undefined });
    }
  }, [params.q, chart]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const id = setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 120);
    return () => clearTimeout(id);
  }, [active?.messages.length, busy]);

  if (!profile) return <View style={{ flex: 1, backgroundColor: c.bg }} />;
  const first = profile.name.split(" ")[0];
  const empty = !active || active.messages.length === 0;
  const tiles = TILES[locale === "hi" ? "hi" : "en"];

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Aurora tone="violet" height={520} />
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 16, flexGrow: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Press onPress={() => setActiveId(null)} accessibilityLabel={t("ask.newChat")} style={{ width: 44, height: 44 }}>
              <Glass style={{ width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" }} interactive>
                <Icon name="compose" size={19} />
              </Glass>
            </Press>
            {convs.length ? (
              <Press onPress={() => setActiveId(convs[0]!.id)} style={{ height: 36, paddingHorizontal: 14, borderRadius: radius.pill, backgroundColor: c.fill2, justifyContent: "center" }}>
                <T v="caption" weight="semibold" color={c.text2}>
                  {t("ask.history")} · {convs.length}
                </T>
              </Press>
            ) : null}
          </View>

          {empty && !busy ? (
            <Animated.View style={{ flex: 1 }}>
              <Animated.View style={{ marginTop: 32 }}>
                <T style={{ fontSize: 40, lineHeight: 43, letterSpacing: -1.8 }} weight="semibold">
                  {locale === "hi" ? "नमस्ते " : "Hello "}
                  <T style={{ fontSize: 40, lineHeight: 43, letterSpacing: -1.8 }} weight="semibold" color={c.violet}>
                    {first}
                  </T>
                  {"\n"}
                  {locale === "hi" ? "आज क्या जानना चाहेंगे?" : "What would you like to know?"}
                </T>
                <T v="body" color={c.text2} style={{ marginTop: 12 }}>
                  {t("ask.empty")}
                </T>
              </Animated.View>
              <View style={{ flex: 1, minHeight: 24 }} />
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <Image source={ART.orb} style={{ width: 30, height: 23 }} contentFit="contain" />
                <T v="title3">Kundli Naksha AI</T>
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                {tiles.map((tile, i) => (
                  <Animated.View key={tile.q} style={{ width: "48%", flexGrow: 1 }}>
                    <Press onPress={() => void send(tile.q)} style={{ minHeight: 128, borderRadius: 24, padding: 14, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.glassBorder, justifyContent: "space-between" }}>
                      <T v="bodySm" weight="medium">
                        {tile.q}
                      </T>
                      <GlassIcon name={tile.icon} size={32} />
                    </Press>
                  </Animated.View>
                ))}
              </View>
            </Animated.View>
          ) : (
            <View style={{ gap: 28, marginTop: 24 }}>
              {active?.messages.map((m, idx) =>
                m.role === "user" ? (
                  <Animated.View key={m.id} style={{ gap: 8 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                      <Avatar name={profile.name} id={profile.id} size={30} />
                      <T v="body" weight="semibold">
                        {t("common.you")}
                      </T>
                    </View>
                    <T v="bodyLg" style={{ marginLeft: 40 }}>
                      {m.content}
                    </T>
                  </Animated.View>
                ) : (
                  <Animated.View key={m.id} style={{ gap: 10 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                      <Image source={ART.orb} style={{ width: 30, height: 23 }} contentFit="contain" />
                      <T v="body" weight="semibold">
                        Kundli Naksha
                      </T>
                      <View style={{ backgroundColor: c.fill2, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 2 }}>
                        <T v="micro" color={c.text3}>
                          {m.answeredBy === "safety" ? (locale === "hi" ? "सुरक्षा" : "Care") : locale === "hi" ? "ऑन-डिवाइस" : "On-device"}
                        </T>
                      </View>
                    </View>
                    <Markdown text={m.content} />
                    {m.refs?.length ? (
                      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                        {m.refs.map((r) => (
                          <Press key={`${r.kind}-${r.id}`} onPress={() => (r.kind === "planet" || r.kind === "dasha" ? router.push(`/planet/${r.id}`) : router.push("/kundli"))} style={{ flexDirection: "row", alignItems: "center", gap: 6, height: 34, paddingLeft: 6, paddingRight: 12, borderRadius: radius.pill, backgroundColor: c.fill2 }}>
                            {r.kind === "planet" || r.kind === "dasha" ? <PlanetOrb id={r.id as PlanetId} size={22} /> : <GlassIcon name={r.kind === "nakshatra" ? "nakshatra" : "kundli"} size={22} />}
                            <T v="caption" weight="semibold">
                              {r.label}
                            </T>
                          </Press>
                        ))}
                      </View>
                    ) : null}
                    <View style={{ flexDirection: "row", gap: 4 }}>
                      <Press
                        onPress={async () => {
                          await Clipboard.setStringAsync(m.content);
                          setCopied(m.id);
                          setTimeout(() => setCopied(null), 1400);
                        }}
                        accessibilityLabel="Copy answer"
                        style={{ height: 34, paddingHorizontal: 12, borderRadius: radius.pill, backgroundColor: c.fill, flexDirection: "row", alignItems: "center", gap: 6 }}
                      >
                        <Icon name={copied === m.id ? "check" : "copy"} size={13} color={copied === m.id ? c.mint : c.text2} />
                        <T v="caption" weight="semibold" color={copied === m.id ? c.mint : c.text2}>
                          {copied === m.id ? (locale === "hi" ? "कॉपी हुआ" : "Copied") : locale === "hi" ? "कॉपी करें" : "Copy"}
                        </T>
                      </Press>
                    </View>
                    {m.followUps?.length && idx === active.messages.length - 1 ? (
                      <View style={{ gap: 8, alignItems: "flex-start" }}>
                        {m.followUps.map((f) => (
                          <Press key={f} onPress={() => void send(f)} disabled={busy} style={{ borderRadius: radius.pill, borderWidth: 1, borderColor: c.line2, paddingHorizontal: 14, paddingVertical: 9 }}>
                            <T v="bodySm" weight="medium">
                              {f}
                            </T>
                          </Press>
                        ))}
                      </View>
                    ) : null}
                  </Animated.View>
                ),
              )}
              {busy ? <Thinking /> : null}
            </View>
          )}
        </ScrollView>

        <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: kb ? 8 : Math.max(insets.bottom, 12) + 4 }}>
          <Glass style={{ borderRadius: 28 }}>
            <View style={{ padding: 8, flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
              <TextInput
                value={input}
                onChangeText={setInput}
                placeholder={t("ask.placeholder")}
                placeholderTextColor={c.text3}
                multiline
                style={{ flex: 1, minHeight: 44, maxHeight: 140, paddingHorizontal: 12, paddingTop: 12, paddingBottom: 10, color: c.text, fontFamily: font.regular, fontSize: 16 }}
              />
              <Press onPress={() => void send(input)} disabled={!input.trim() || busy} accessibilityLabel={t("ask.send")} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c.primary, alignItems: "center", justifyContent: "center", opacity: !input.trim() || busy ? 0.3 : 1 }}>
                <Icon name="send" size={18} color={c.onPrimary} weight="bold" />
              </Press>
            </View>
          </Glass>
          {!kb ? (
            <T v="micro" color={c.text3} style={{ textAlign: "center", marginTop: 6 }} numberOfLines={2}>
              {t("ask.disclaimer")}
            </T>
          ) : null}
        </View>
      </KeyboardAvoidingView>
      <LinearGradient pointerEvents="none" colors={[c.bg, c.bg, alpha(c.bg, 0)]} locations={[0, 0.62, 1]} style={{ position: "absolute", top: 0, left: 0, right: 0, height: insets.top + 26 }} />
    </View>
  );
}

/** Own safe-area provider so the bottom inset includes the system tab bar. */
export default function AskScreen() {
  return (
    <SafeAreaProvider>
      <AskInner />
    </SafeAreaProvider>
  );
}
