"use client";

/**
 * Reads a drawn spread as one piece, through /api/tarot. The per-card meanings
 * on the page already stand on their own; this adds the part a card list can't
 * give you — how the cards sit together against the question you asked.
 * If the AI isn't configured or fails, the panel removes itself and the page
 * is exactly as it was.
 */
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { Markdown } from "@/components/markdown";
import type { Drawn, Spread } from "@/lib/world/tarot";

type State = "checking" | "idle" | "loading" | "done" | "off";

export function TarotAiReading({ cards, spread, question }: { cards: Drawn[]; spread: Spread; question: string }) {
  const [state, setState] = useState<State>("checking");
  const [text, setText] = useState("");

  // Ask once whether the AI is switched on for this deployment. Until it
  // answers, the panel stays out of the page rather than flashing in.
  useEffect(() => {
    let live = true;
    fetch("/api/tarot")
      .then((r) => (r.ok ? r.json() : { configured: false }))
      .then((d: { configured?: boolean }) => live && setState(d.configured ? "idle" : "off"))
      .catch(() => live && setState("off"));
    return () => {
      live = false;
    };
  }, []);

  async function read() {
    setState("loading");
    setText("");
    try {
      const res = await fetch("/api/tarot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          spreadId: spread.id,
          locale: "en",
          cards: cards.map((d, k) => ({ slug: d.card.slug, reversed: Boolean(d.reversed), position: spread.positions[k] ?? `Card ${k + 1}` })),
        }),
      });
      if (res.status === 503 || !res.body) {
        setState("off");
        return;
      }
      if (!res.ok) throw new Error("request failed");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let out = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        out += decoder.decode(value, { stream: true });
        setText(out.split("[[error]]")[0] ?? "");
      }
      if (out.includes("[[error]]") && !out.replace(/\[\[error\]\][\s\S]*/, "").trim()) {
        setState("off");
        return;
      }
      setState("done");
    } catch {
      setState("off");
    }
  }

  if (state === "off" || state === "checking") return null;

  return (
    <div className="rounded-2xl border border-[rgb(245_196_81/0.22)] bg-[rgb(18_11_48/0.4)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="size-5 text-violet" aria-hidden />
          <h3 className="text-title-3">Read the cards together</h3>
        </div>
        {state === "idle" ? (
          <button type="button" onClick={read} className="pressable inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-body-sm font-semibold text-on-primary">
            Read my spread
          </button>
        ) : null}
      </div>

      {state === "idle" ? (
        <p className="mt-2 text-body-sm text-ink-3">
          The cards above each have their own meaning. This draws the thread between them, for the question you asked.
        </p>
      ) : null}

      {state === "loading" && !text ? <p className="mt-3 text-body-sm text-ink-3">Reading the spread…</p> : null}

      {text ? (
        <div className="mt-3 text-body-sm" aria-live="polite">
          <Markdown text={text} />
        </div>
      ) : null}

      {state === "done" ? (
        <p className="mt-4 text-caption text-ink-3">Written for reflection, from the meanings of the cards you drew. It is not a prediction.</p>
      ) : null}
    </div>
  );
}
