"use client";

import { Flame, RotateCcw, Shuffle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useNow } from "@/lib/use-now";
import { Input } from "@/components/ui/primitives";
import { DECK, type Drawn, draw, hashString, seeded, SPREADS, SUIT_INFO, type YesNo } from "@/lib/world/tarot";
import { Chip, Eyebrow, Headline, ShareButton, useStamp, WPanel } from "./kit";
import { TarotAiReading } from "./tarot-ai";
import { FlipCard, TarotBack } from "./tarot-card";

const FAN = 15;
const localDate = (d: Date) => {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

/** A fan of face-down cards to pick from. */
function CardFan({ count, picked, onPick, disabled }: { count: number; picked: number[]; onPick: (i: number) => void; disabled: boolean }) {
  return (
    <div className="card-fan relative mx-auto h-[220px] w-full max-w-[640px] overflow-visible sm:h-[260px]" role="group" aria-label="Face-down cards. Choose one.">
      {Array.from({ length: count }, (_, i) => {
        const mid = (count - 1) / 2;
        const angle = (i - mid) * (count > 10 ? 5.4 : 8);
        const taken = picked.includes(i);
        return (
          <button
            key={i}
            type="button"
            disabled={disabled || taken}
            onClick={() => onPick(i)}
            aria-label={`Card ${i + 1}${taken ? ", chosen" : ""}`}
            className="fan-card absolute bottom-14 left-1/2 origin-[50%_230%] sm:origin-[50%_260%]"
            style={{ ["--a" as string]: `${angle}deg`, ["--i" as string]: i, opacity: taken ? 0 : 1 }}
          >
            <TarotBack size="sm" />
          </button>
        );
      })}
    </div>
  );
}

function summary(cards: Drawn[]): string {
  const majors = cards.filter((c) => c.card.suit === "major").length;
  const rev = cards.filter((c) => c.reversed).length;
  const counts = new Map<keyof typeof SUIT_INFO, number>();
  for (const c of cards) if (c.card.suit !== "major") counts.set(c.card.suit, (counts.get(c.card.suit) ?? 0) + 1);
  const [top, n] = [...counts.entries()].sort((x, y) => y[1] - x[1])[0] ?? [null, 0];
  const parts: string[] = [];
  if (cards.length === 1) parts.push(cards[0]!.card.suit === "major" ? "A Major Arcana card: this is about a significant theme in your life, not a passing moment" : `A card of ${SUIT_INFO[cards[0]!.card.suit as keyof typeof SUIT_INFO].theme}`);
  else if (majors >= Math.ceil(cards.length / 2)) parts.push("Major Arcana cards dominate, pointing to significant life themes rather than passing events");
  else if (top && n >= 2) parts.push(`${SUIT_INFO[top].name} lead the reading, so the focus is on ${SUIT_INFO[top].theme}`);
  else parts.push(`A balanced mix of ${[...counts.keys()].map((k) => SUIT_INFO[k].name).join(", ")}${majors ? " and the Major Arcana" : ""}: several areas of life are in play together`);
  if (rev >= 2) parts.push("several reversed cards suggest energy that is blocked or turned inward, so look at what needs releasing");
  else if (rev === 1 && cards.length > 1) parts.push("one reversed card shows where things feel stuck");
  else if (rev === 0 && cards.length > 1) parts.push("with every card upright, the energy is flowing outward");
  return `${parts.join("; ")}.`;
}

export function TarotReading() {
  const [spreadId, setSpreadId] = useState("three");
  const spread = SPREADS.find((s) => s.id === spreadId)!;
  const [question, setQuestion] = useState("");
  const [stage, setStage] = useState<"setup" | "shuffling" | "pick" | "reveal">("setup");
  const [deck, setDeck] = useState<Drawn[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(0);
  const cards = picked.map((_, k) => deck[k]!).filter(Boolean);
  useStamp("/tarot-reading", stage === "reveal" && revealed >= spread.positions.length);

  const shuffle = () => {
    setStage("shuffling");
    setPicked([]);
    setRevealed(0);
    setDeck(draw(spread.positions.length));
    window.setTimeout(() => setStage("pick"), 1100);
  };
  const pick = (i: number) => {
    const next = [...picked, i];
    setPicked(next);
    if (next.length === spread.positions.length) window.setTimeout(() => setStage("reveal"), 450);
  };
  useEffect(() => {
    if (stage !== "reveal" || revealed >= spread.positions.length) return;
    const t = window.setTimeout(() => setRevealed((r) => r + 1), revealed === 0 ? 350 : 700);
    return () => window.clearTimeout(t);
  }, [stage, revealed, spread.positions.length]);

  return (
    <div className="mt-8 flex flex-col gap-5">
      <WPanel className="tarot-stage" tone="var(--violet)">
        {stage === "setup" || stage === "shuffling" ? (
          <div className="flex flex-col gap-5">
            <div>
              <Eyebrow>1 · Choose a spread</Eyebrow>
              <div className="mt-3 flex flex-wrap gap-2">
                {SPREADS.map((s) => (
                  <Chip key={s.id} active={s.id === spreadId} onClick={() => setSpreadId(s.id)}>
                    {s.name}
                  </Chip>
                ))}
              </div>
              <p className="mt-2 text-body-sm text-ink-2">{spread.blurb}</p>
            </div>
            <div>
              <Eyebrow>2 · Hold a question in mind (optional)</Eyebrow>
              <Input className="mt-3" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="e.g. What do I need to know about my career?" maxLength={140} />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={shuffle} disabled={stage === "shuffling"} className="pressable inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-body font-semibold text-on-primary disabled:opacity-60">
                <Shuffle className="size-4" aria-hidden /> {stage === "shuffling" ? "Shuffling…" : "Shuffle the deck"}
              </button>
              <div className={stage === "shuffling" ? "deck-shuffle" : ""} aria-hidden>
                <div className="relative h-[84px] w-[54px]">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="deck-card absolute inset-0" style={{ ["--i" as string]: i }}>
                      <TarotBack size="sm" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
        {stage === "pick" ? (
          <div className="text-center">
            <Eyebrow>3 · Trust your hand</Eyebrow>
            <p className="mt-1 text-title-3">
              Choose {spread.positions.length - picked.length} more card{spread.positions.length - picked.length === 1 ? "" : "s"}
            </p>
            {question ? <p className="mt-1 text-body-sm text-ink-2">“{question}”</p> : null}
            <div className="mt-4">
              <CardFan count={FAN} picked={picked} onPick={pick} disabled={picked.length >= spread.positions.length} />
            </div>
          </div>
        ) : null}
        {stage === "reveal" ? (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Eyebrow>{spread.name}</Eyebrow>
                {question ? <p className="mt-1 text-body text-ink-2">“{question}”</p> : null}
              </div>
              <button type="button" onClick={() => setStage("setup")} className="pressable inline-flex h-10 items-center gap-2 rounded-full bg-fill-2 px-4 text-body-sm font-semibold">
                <RotateCcw className="size-4" aria-hidden /> New reading
              </button>
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-4 sm:gap-6">
              {cards.map((d, k) => (
                <div key={d.card.id} className="deal-card flex flex-col items-center gap-2" style={{ ["--i" as string]: k }}>
                  <FlipCard card={d.card} reversed={d.reversed} revealed={revealed > k} size={cards.length > 1 ? "md" : "lg"} />
                  <span className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{spread.positions[k]}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </WPanel>

      {stage === "reveal" && revealed >= cards.length ? (
        <div className="rise-in flex flex-col gap-4" aria-live="polite">
          <Headline icon={<Sparkles className="size-8 text-violet" aria-hidden />} label="Your reading in short" action={<ShareButton text={`I drew ${cards.map((c) => c.card.name).join(", ")} in a free tarot reading.`} />}>
            {summary(cards)}
          </Headline>
          <div className="grid gap-4 lg:grid-cols-3">
            {cards.map((d, k) => (
              <WPanel key={d.card.id} className="rise-in" tone="var(--violet)">
                <Eyebrow>
                  {spread.positions[k]} · {d.reversed ? "Reversed" : "Upright"}
                </Eyebrow>
                <h3 className="mt-1 text-title-3">
                  <Link href={`/tarot-card-meanings/${d.card.slug}`} className="hover:underline">
                    {d.card.name}
                  </Link>
                </h3>
                <p className="mt-1 text-caption text-ink-3">{(d.reversed ? d.card.rev : d.card.up).join(" · ")}</p>
                <p className="mt-3 text-body-sm text-ink-2">{d.reversed ? d.card.reversed : d.card.upright}</p>
                {spreadId === "love" ? <p className="mt-2 text-body-sm"><span className="font-semibold">In love: </span>{d.card.love}</p> : null}
                {spreadId === "career" ? <p className="mt-2 text-body-sm"><span className="font-semibold">At work: </span>{d.card.career}</p> : null}
              </WPanel>
            ))}
          </div>
          <TarotAiReading cards={cards} spread={spread} question={question} />
          <p className="text-caption text-ink-3">Tarot is a tool for reflection. The cards are shuffled at random; what matters is what they help you notice.</p>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card of the day with a streak                                        */
/* ------------------------------------------------------------------ */

const STREAK_KEY = "kn-tarot-streak";

export function DailyCard() {
  const clock = useNow();
  const today = clock ? localDate(clock) : null;
  const [open, setOpen] = useState(false);
  const [streak, setStreak] = useState(0);
  const card = useMemo(() => (today ? draw(1, seeded(hashString(`daily:${today}`)))[0]! : null), [today]);
  const reveal = () => {
    setOpen(true);
    if (!today) return;
    try {
      const s = JSON.parse(localStorage.getItem(STREAK_KEY) ?? "{}") as { last?: string; n?: number };
      const y = new Date(Date.now() - 86400000);
      const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
      const n = s.last === today ? (s.n ?? 1) : s.last === yesterday ? (s.n ?? 0) + 1 : 1;
      localStorage.setItem(STREAK_KEY, JSON.stringify({ last: today, n }));
      setStreak(n);
    } catch {
      setStreak(1);
    }
  };
  return (
    <WPanel className="instrument mt-8 grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)]" tone="var(--sun)">
      <div className="mx-auto">
        <FlipCard card={card?.card ?? null} reversed={card?.reversed} revealed={open && !!card} size="md" onClick={open ? undefined : reveal} label="Reveal today's card" />
      </div>
      <div className="min-w-0">
        <Eyebrow>Card of the day</Eyebrow>
        {open && card ? (
          <div className="rise-in">
            <h2 className="mt-1 text-title-2">
              {card.card.name}
              {card.reversed ? <span className="text-ink-3"> (reversed)</span> : null}
            </h2>
            <p className="mt-2 text-body text-ink-2">{card.reversed ? card.card.reversed : card.card.upright}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-fill-2 px-3.5 text-body-sm font-semibold"><Flame className="size-4 text-coral" aria-hidden /> {streak}-day streak</span>
              <Link href={`/tarot-card-meanings/${card.card.slug}`} className="text-body-sm font-semibold text-violet hover:underline">
                Full meaning →
              </Link>
            </div>
          </div>
        ) : (
          <>
            <h2 className="mt-1 text-title-2">Tap the card to reveal today&apos;s message</h2>
            <p className="mt-2 text-body text-ink-2">Everyone gets the same card each day. Come back tomorrow to build your streak.</p>
          </>
        )}
      </div>
    </WPanel>
  );
}

/* ------------------------------------------------------------------ */
/* Yes or No                                                             */
/* ------------------------------------------------------------------ */

const ANSWER: Record<YesNo, { word: string; tone: string; line: string }> = {
  yes: { word: "Yes", tone: "var(--mint)", line: "The card leans towards yes." },
  no: { word: "No", tone: "var(--rose)", line: "The card leans towards no, or not now." },
  maybe: { word: "Maybe", tone: "var(--sun)", line: "The answer isn't fixed yet; more depends on you." },
};

export function YesNoTarot() {
  const [question, setQuestion] = useState("");
  const [stage, setStage] = useState<"ask" | "pick" | "reveal">("ask");
  const [drawn, setDrawn] = useState<Drawn | null>(null);
  const [shown, setShown] = useState(false);
  const [flipped, setFlipped] = useState(false);
  useStamp("/yes-or-no-tarot", shown);
  const answer: YesNo = drawn ? (drawn.reversed ? (drawn.card.yesNo === "yes" ? "maybe" : "no") : drawn.card.yesNo) : "maybe";
  const start = () => {
    setDrawn(draw(1)[0]!);
    setShown(false);
    setFlipped(false);
    setStage("pick");
  };
  const pick = () => {
    setStage("reveal");
    window.setTimeout(() => setFlipped(true), 60);
    window.setTimeout(() => setShown(true), 800);
  };
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <WPanel tone="var(--violet)">
        <Eyebrow>Your question</Eyebrow>
        <Input className="mt-3" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="e.g. Should I take the new job?" maxLength={140} />
        <p className="mt-2 text-body-sm text-ink-2">Yes-or-no questions work best. Take a breath and focus on it.</p>
        <button type="button" onClick={start} disabled={!question.trim()} className="pressable mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-body font-semibold text-on-primary disabled:opacity-50">
          <Shuffle className="size-4" aria-hidden /> {stage === "ask" ? "Shuffle and draw" : "Ask again"}
        </button>
      </WPanel>
      <WPanel className="min-h-[340px]" tone="var(--violet)">
        {stage === "ask" ? (
          <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-4 text-center">
            <div className="flex -space-x-8" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ transform: `rotate(${(i - 1) * 8}deg)` }}>
                  <TarotBack size="sm" />
                </span>
              ))}
            </div>
            <p className="text-body-sm text-ink-2">Type your question to begin.</p>
          </div>
        ) : null}
        {stage === "pick" ? (
          <div className="text-center">
            <p className="text-title-3">Choose the card that calls to you</p>
            <div className="mt-4">
              <CardFan count={9} picked={[]} onPick={pick} disabled={false} />
            </div>
          </div>
        ) : null}
        {stage === "reveal" && drawn ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <FlipCard card={drawn.card} reversed={drawn.reversed} revealed={flipped} size="md" />
            {shown ? (
              <div className="rise-in" aria-live="polite">
                <p className="answer-stamp text-[3.2rem] leading-none font-bold tracking-tight" style={{ color: ANSWER[answer].tone }}>
                  {ANSWER[answer].word}
                </p>
                <p className="mt-2 text-body text-ink-2">
                  {drawn.card.name}
                  {drawn.reversed ? " (reversed)" : ""}. {ANSWER[answer].line}
                </p>
                <p className="mt-2 max-w-[44ch] text-body-sm text-ink-3">{drawn.reversed ? drawn.card.reversed : drawn.card.upright}</p>
                <div className="mt-4 flex justify-center">
                  <ShareButton text={`I asked the tarot "${question}" and got ${ANSWER[answer].word.toUpperCase()} (${drawn.card.name}).`} />
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </WPanel>
    </div>
  );
}

export const DECK_SIZE = DECK.length;
