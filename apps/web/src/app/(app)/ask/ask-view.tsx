"use client";

import type { PlanetId } from "@naksha/engine";
import { ArrowUp, Check, Copy, Menu, Mic, Paperclip, Plus, ThumbsDown, ThumbsUp, Trash2, Volume2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { PlanetOrb } from "@/components/charts/charts";
import { Markdown } from "@/components/markdown";
import { Avatar, ProfileSwitcher } from "@/components/shell/app-shell";
import { NoProfile, PageSkeleton } from "@/components/shell/page-states";
import { Aurora, cx, GlassIcon, type GlassIconName, IconButton } from "@/components/ui/primitives";
import { Sheet } from "@/components/ui/sheet";
import { buildFacts } from "@/lib/ai/facts";
import { interpret } from "@/lib/ai/interpreter";
import { screen } from "@/lib/ai/safety";
import { useChart } from "@/lib/chart-hooks";
import { formatDate } from "@/lib/format";
import { translate, useT } from "@/lib/i18n";
import { store, uid, useActiveProfile, useAppState } from "@/lib/store";
import type { ChatMessage, Conversation } from "@/lib/types";

const TILES: Record<string, Array<{ q: string; icon: GlassIconName }>> = {
  en: [
    { q: "What does my Kundli traditionally indicate about my career?", icon: "transit" },
    { q: "Explain my current Mahadasha.", icon: "dasha" },
    { q: "What does my seventh house indicate?", icon: "match" },
    { q: "What is my Nakshatra and what does it mean?", icon: "nakshatra" },
    { q: "What are the most important features of my chart?", icon: "insight" },
    { q: "Which transits are relevant to my chart today?", icon: "today" },
  ],
  hi: [
    { q: "मेरी कुंडली करियर के बारे में पारंपरिक रूप से क्या कहती है?", icon: "transit" },
    { q: "मेरी वर्तमान महादशा समझाइए।", icon: "dasha" },
    { q: "मेरा सप्तम भाव क्या दर्शाता है?", icon: "match" },
    { q: "मेरा नक्षत्र क्या है और इसका क्या अर्थ है?", icon: "nakshatra" },
    { q: "मेरी कुंडली की सबसे महत्वपूर्ण बातें क्या हैं?", icon: "insight" },
    { q: "आज कौन-से गोचर मेरी कुंडली के लिए प्रासंगिक हैं?", icon: "today" },
  ],
};

const REF_HREF: Record<string, string> = { planet: "/kundli?tab=planets", house: "/kundli?tab=houses", nakshatra: "/kundli?tab=nakshatras", dasha: "/kundli?tab=dashas", yoga: "/kundli?tab=yogas" };

function splitFollowUps(text: string): { body: string; followUps: string[] } {
  const m = /\n?FOLLOW_UPS:\s*(.+)\s*$/i.exec(text);
  if (!m) return { body: text, followUps: [] };
  return { body: text.slice(0, m.index).trimEnd(), followUps: m[1]!.split("|").map((s) => s.trim()).filter(Boolean).slice(0, 3) };
}

function NakshaMark({ size = 28 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/art/orb.png" alt="" aria-hidden width={size} height={size} className="shrink-0 object-contain" style={{ width: size, height: size }} />
  );
}

function AnswerActions({ text, messageId }: { text: string; messageId: string }) {
  const { locale } = useT();
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState<null | "up" | "down">(null);
  const [speaking, setSpeaking] = useState(false);
  const speak = () => {
    if (!("speechSynthesis" in window)) return;
    if (speaking) {
      speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text.replace(/[#*>]/g, ""));
    u.lang = locale === "hi" || /[ऀ-ॿ]/.test(text) ? "hi-IN" : "en-IN";
    u.onend = () => setSpeaking(false);
    speechSynthesis.speak(u);
    setSpeaking(true);
  };
  const btn = "pressable grid size-9 place-items-center rounded-full text-ink-2 hover:bg-hover hover:text-ink";
  return (
    <div className="mt-3 flex items-center gap-0.5" data-message={messageId}>
      <button className={btn} aria-label={rating === "up" ? "Rated helpful" : "Helpful"} onClick={() => setRating(rating === "up" ? null : "up")}>
        <ThumbsUp className={cx("size-[18px]", rating === "up" && "fill-current text-mint")} strokeWidth={1.9} />
      </button>
      <button className={btn} aria-label="Not helpful" onClick={() => setRating(rating === "down" ? null : "down")}>
        <ThumbsDown className={cx("size-[18px]", rating === "down" && "fill-current text-rose")} strokeWidth={1.9} />
      </button>
      <button
        className={btn}
        aria-label={copied ? "Copied" : "Copy answer"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {}
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? "y" : "n"} initial={{ scale: 0.4, opacity: 0, filter: "blur(4px)" }} animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }} exit={{ scale: 0.4, opacity: 0 }} transition={{ type: "spring", duration: 0.3, bounce: 0 }}>
            {copied ? <Check className="size-[18px] text-mint" strokeWidth={2.4} /> : <Copy className="size-[18px]" strokeWidth={1.9} />}
          </motion.span>
        </AnimatePresence>
      </button>
      <button className={cx(btn, speaking && "bg-violet/15 text-violet")} aria-label={speaking ? "Stop reading" : "Read aloud"} onClick={speak}>
        <Volume2 className="size-[18px]" strokeWidth={1.9} />
      </button>
    </div>
  );
}

export function AskView() {
  const { t, locale } = useT();
  const ready = useAppState((s) => s.ready);
  const settings = useAppState((s) => s.settings);
  const allConversations = useAppState((s) => s.conversations);
  const profile = useActiveProfile();
  const { chart } = useChart(profile, settings);
  const params = useSearchParams();
  const router = useRouter();
  const [selection, setSelection] = useState<{ profileId: string | null; id: string | null }>({ profileId: null, id: null });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [streaming, setStreaming] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const autoSent = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const conversations = useMemo(() => allConversations.filter((c) => c.profileId === profile?.id).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [allConversations, profile?.id]);
  const activeId = selection.profileId === profile?.id ? selection.id : null;
  const setActiveId = (id: string | null) => setSelection({ profileId: profile?.id ?? null, id });
  const active = conversations.find((c) => c.id === activeId) ?? null;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [active?.messages.length, streaming]);

  async function send(question: string) {
    const q = question.trim();
    if (!q || busy || !chart || !profile) return;
    setInput("");
    if (taRef.current) taRef.current.style.height = "auto";
    setBusy(true);
    const now = new Date();
    const userMsg: ChatMessage = { id: uid(), role: "user", content: q, createdAt: now.toISOString() };
    let conv: Conversation = active ?? { id: uid(), profileId: profile.id, title: q.slice(0, 80), messages: [], createdAt: now.toISOString(), updatedAt: now.toISOString() };
    conv = { ...conv, messages: [...conv.messages, userMsg], updatedAt: now.toISOString() };
    const save = (c: Conversation) => store.update({ conversations: [c, ...store.get().conversations.filter((x) => x.id !== c.id)] });
    save(conv);
    setActiveId(conv.id);

    const safety = screen(q);
    const replyLocale = /[ऀ-ॿ]/.test(q) ? "hi" : locale;
    const safetyText = safety ? translate(replyLocale, `safety.${safety}`) : null;
    const history = settings.aiMemory ? conv.messages.slice(-9, -1) : [];
    const local = interpret({ question: q, chart, now, locale, mode: settings.mode, history, safety, safetyText });

    const finish = (msg: ChatMessage) => {
      conv = { ...conv, messages: [...conv.messages, msg], updatedAt: new Date().toISOString() };
      save(conv);
      setStreaming(null);
      setBusy(false);
    };

    if (safety === "crisis") {
      finish({ id: uid(), role: "assistant", content: safetyText!, createdAt: new Date().toISOString(), answeredBy: "safety" });
      return;
    }

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: safetyText ? `${q}\n\n(Note for the assistant: begin with this boundary, then explain only the traditional framework: "${safetyText}")` : q,
          locale,
          mode: settings.mode,
          facts: buildFacts(chart, now),
          history: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      if (res.status === 503 || !res.body) throw new Error("not-configured");
      if (!res.ok) throw new Error("error");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      setStreaming("");
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setStreaming(splitFollowUps(text).body);
      }
      if (text.includes("[[error]]")) throw new Error("stream");
      const { body, followUps } = splitFollowUps(text);
      finish({ id: uid(), role: "assistant", content: body, createdAt: new Date().toISOString(), answeredBy: "ai", refs: local.refs, followUps: followUps.length ? followUps : local.followUps });
    } catch {
      // Simulate a short "reading" beat so the on-device answer doesn't flash in.
      await new Promise((r) => setTimeout(r, 650));
      finish({ id: uid(), role: "assistant", content: local.content, createdAt: new Date().toISOString(), answeredBy: "interpreter", refs: local.refs, followUps: local.followUps });
    }
  }

  useEffect(() => {
    const q = params.get("q");
    if (!q || autoSent.current || !chart || !ready) return;
    autoSent.current = true;
    router.replace("/ask", { scroll: false });
    void send(q);
  }, [params, chart, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const dictate = () => {
    const W = window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike };
    const SR = W.SpeechRecognition ?? W.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = locale === "hi" ? "hi-IN" : "en-IN";
    rec.interimResults = false;
    rec.onresult = (e) => setInput((v) => (v ? v + " " : "") + e.results[0][0].transcript);
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  };

  if (!ready) return <PageSkeleton />;
  if (!profile) return <NoProfile />;

  const tiles = TILES[locale] ?? TILES.en!;
  const empty = !active || active.messages.length === 0;
  const first = profile.name.split(" ")[0];

  const composer = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void send(input);
      }}
      className="glass-strong rounded-[28px] p-2.5 transition-shadow focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--violet)_25%,transparent),var(--shadow-lg)]"
    >
      <label htmlFor="ask-input" className="sr-only">
        {t("ask.placeholder")}
      </label>
      <textarea
        id="ask-input"
        ref={taRef}
        rows={empty ? 2 : 1}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          e.target.style.height = "auto";
          e.target.style.height = `${Math.min(180, e.target.scrollHeight)}px`;
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            void send(input);
          }
        }}
        placeholder={t("ask.placeholder")}
        className="block max-h-44 w-full resize-none bg-transparent px-3 pt-2 pb-1 text-base text-ink placeholder:text-ink-3 focus:outline-none"
      />
      <div className="flex items-center justify-between gap-2 px-1 pt-1">
        <div className="flex items-center gap-1">
          <Link href="/upload" aria-label={t("nav.upload")} className="pressable grid size-10 place-items-center rounded-full bg-card-2 text-ink-2 hover:text-ink">
            <Paperclip className="size-[18px]" strokeWidth={2} />
          </Link>
          <button type="button" onClick={dictate} aria-label={listening ? "Listening" : "Speak your question"} className={cx("pressable grid size-10 place-items-center rounded-full bg-card-2 text-ink-2 hover:text-ink", listening && "bg-rose/15 text-rose")}>
            <Mic className={cx("size-[18px]", listening && "animate-pulse")} strokeWidth={2} />
          </button>
          <span className="ms-1 hidden items-center gap-2 rounded-full bg-card-2 py-1.5 ps-1.5 pe-3 text-caption font-semibold text-ink-2 sm:flex">
            <Avatar profile={profile} size={22} />
            {t("ask.usingChart", { name: first! })}
          </span>
        </div>
        <motion.button whileTap={{ scale: 0.9 }} type="submit" disabled={!input.trim() || busy} aria-label={t("ask.send")} className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-on-primary transition-opacity disabled:opacity-30">
          <ArrowUp className="size-5" strokeWidth={2.4} />
        </motion.button>
      </div>
    </form>
  );

  const historyList = (
    <div className="flex flex-col gap-1">
      <button
        onClick={() => {
          setActiveId(null);
          setHistoryOpen(false);
          taRef.current?.focus();
        }}
        className="pressable mb-2 flex h-12 items-center gap-2.5 rounded-[16px] bg-card-2 px-4 text-body-sm font-semibold"
      >
        <Plus className="size-4" strokeWidth={2.2} aria-hidden />
        {t("ask.newChat")}
      </button>
      {conversations.map((c) => (
        <div key={c.id} className={cx("group flex items-center rounded-[16px]", c.id === activeId ? "bg-card-2" : "hover:bg-hover")}>
          <button
            onClick={() => {
              setActiveId(c.id);
              setHistoryOpen(false);
            }}
            className="min-w-0 flex-1 px-4 py-3 text-start"
          >
            <span className="block truncate text-body-sm font-semibold">{c.title}</span>
            <span className="block text-caption text-ink-3">{formatDate(c.updatedAt, locale)}</span>
          </button>
          <button onClick={() => store.update({ conversations: store.get().conversations.filter((x) => x.id !== c.id) })} aria-label={t("ask.deleteChat")} className="me-2 grid size-9 place-items-center rounded-full text-ink-3 hover:bg-hover hover:text-rose">
            <Trash2 className="size-4" strokeWidth={1.9} />
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative flex min-h-[calc(100dvh-110px)] flex-col lg:min-h-dvh">
      <Aurora tone="violet" className="!h-[520px]" />
      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 sm:px-8">
        <header className="flex items-center justify-between pt-[max(16px,env(safe-area-inset-top))]">
          <IconButton label={t("ask.history")} onClick={() => setHistoryOpen(true)} className="bg-card-2/70 backdrop-blur">
            <Menu className="size-5" strokeWidth={2} />
          </IconButton>
          <ProfileSwitcher />
        </header>

        <AnimatePresence mode="wait" initial={false}>
          {empty && !busy ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10, transition: { duration: 0.12 } }} className="flex flex-1 flex-col">
              <div className="pt-10 sm:pt-16">
                <motion.h1 initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ type: "spring", duration: 0.8, bounce: 0.1 }} className="text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[3.4rem]">
                  {locale === "hi" ? "नमस्ते " : "Hello "}
                  <span className="bg-gradient-to-r from-violet via-rose to-sun bg-clip-text text-transparent">{first}</span>
                  <br />
                  {locale === "hi" ? "आज क्या जानना चाहेंगे?" : "What would you like to know?"}
                </motion.h1>
                <p className="mt-4 max-w-[46ch] text-body text-ink-2">{t("ask.empty")}</p>
              </div>
              <div className="mt-auto pt-10">
                <div className="mb-4 flex items-center gap-2.5">
                  <NakshaMark size={30} />
                  <span className="text-title-3">Kundli Naksha AI</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {tiles.map((tile, i) => (
                    <motion.button
                      key={tile.q}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ type: "spring", duration: 0.6, bounce: 0.15, delay: 0.1 + i * 0.05 }}
                      whileHover={{ y: -3 }}
                      onClick={() => send(tile.q)}
                      className={cx("pressable surface flex min-h-[132px] flex-col justify-between rounded-[24px] p-4 text-start hover:bg-card-2", i > 3 && "hidden sm:flex")}
                    >
                      <span className="text-body-sm font-medium leading-snug">{tile.q}</span>
                      <GlassIcon name={tile.icon} size={34} />
                    </motion.button>
                  ))}
                </div>
                <div className="sticky bottom-[calc(96px+env(safe-area-inset-bottom))] -mx-5 bg-gradient-to-t from-bg from-60% to-transparent px-5 pt-6 pb-3 sm:-mx-8 sm:px-8 lg:bottom-0 lg:pb-5 mt-1">{composer}</div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="thread" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-1 flex-col">
              <div className="flex-1 py-8" aria-live="polite">
                <div className="flex flex-col gap-9">
                  {active?.messages.map((m) =>
                    m.role === "user" ? (
                      <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2">
                        <span className="flex items-center gap-2.5">
                          <Avatar profile={profile} size={30} />
                          <span className="text-body font-semibold">{t("common.you")}</span>
                        </span>
                        <p className="ps-10 text-body-lg">{m.content}</p>
                      </motion.div>
                    ) : (
                      <motion.article key={m.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 0.6, bounce: 0.1 }} className="flex flex-col gap-3">
                        <span className="flex items-center gap-2.5">
                          <NakshaMark size={30} />
                          <span className="text-body font-semibold">Kundli Naksha</span>
                          <span className="rounded-full bg-card-2 px-2.5 py-0.5 text-micro font-semibold text-ink-3">{m.answeredBy === "ai" ? "AI" : m.answeredBy === "safety" ? (locale === "hi" ? "सुरक्षा" : "Care") : locale === "hi" ? "ऑन-डिवाइस" : "On-device"}</span>
                        </span>
                        <div className="sm:ps-10">
                          <Markdown text={m.content} />
                          {m.refs?.length ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {m.refs.map((r) => (
                                <Link key={`${r.kind}-${r.id}`} href={REF_HREF[r.kind] ?? "/kundli"} className="pressable inline-flex h-9 items-center gap-1.5 rounded-full bg-card-2 ps-1.5 pe-3.5 text-caption font-semibold hover:bg-card-3">
                                  {r.kind === "planet" || r.kind === "dasha" ? <PlanetOrb id={r.id as PlanetId} size={22} /> : <GlassIcon name={r.kind === "house" ? "kundli" : r.kind === "nakshatra" ? "nakshatra" : "insight"} size={22} />}
                                  {r.label}
                                </Link>
                              ))}
                            </div>
                          ) : null}
                          <AnswerActions text={m.content} messageId={m.id} />
                          {m.followUps?.length && m === active.messages[active.messages.length - 1] ? (
                            <div className="mt-2 flex flex-col items-start gap-2">
                              {m.followUps.map((f, i) => (
                                <motion.button key={f} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06 }} onClick={() => send(f)} disabled={busy} className="pressable rounded-full border border-line-2 px-4 py-2 text-start text-body-sm font-medium hover:bg-hover disabled:opacity-50">
                                  {f}
                                </motion.button>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </motion.article>
                    ),
                  )}
                  {busy ? (
                    <div className="flex flex-col gap-3">
                      <span className="flex items-center gap-2.5">
                        <motion.span animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}>
                          <NakshaMark size={30} />
                        </motion.span>
                        <span className="text-body font-semibold">Kundli Naksha</span>
                      </span>
                      {streaming ? (
                        <div className="sm:ps-10">
                          <Markdown text={streaming} />
                        </div>
                      ) : (
                        <div className="flex flex-col gap-2.5 sm:ps-10">
                          <p className="bg-gradient-to-r from-ink-3 via-ink to-ink-3 bg-[length:200%_100%] bg-clip-text text-body font-medium text-transparent motion-safe:animate-[shimmer_1.6s_linear_infinite]">{t("ask.thinking")}…</p>
                          <div className="skeleton h-3.5 w-11/12" />
                          <div className="skeleton h-3.5 w-9/12" />
                          <div className="skeleton h-3.5 w-10/12" />
                        </div>
                      )}
                    </div>
                  ) : null}
                  <div ref={endRef} />
                </div>
              </div>
              <div className="sticky bottom-[calc(96px+env(safe-area-inset-bottom))] -mx-5 bg-gradient-to-t from-bg from-60% to-transparent px-5 pt-8 pb-3 sm:-mx-8 sm:px-8 lg:bottom-0 lg:pb-5">
                {composer}
                <p className="mt-2 text-center text-caption text-ink-3">{t("ask.disclaimer")}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Sheet open={historyOpen} onOpenChange={setHistoryOpen} title={t("ask.history")} art={<GlassIcon name="ask" size={44} />}>
        {historyList}
      </Sheet>
    </div>
  );
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: (e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void;
  onend: () => void;
  start: () => void;
}
