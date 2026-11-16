"use client";

/**
 * Picking a spread, as tiles rather than text chips. Each tile carries a small
 * live model of its own spread — one card, three in a row, two facing each
 * other — so the shape you are choosing is the thing you look at. On hover the
 * mini cards spread and lift past the top edge of the tile.
 */
import { Check } from "lucide-react";

import { TarotBack } from "@/components/world/tarot-card";
import { SPREADS } from "@/lib/world/tarot";

/** Where each mini card sits, in px from the centre of the tile's art well. */
const LAYOUT: Record<string, Array<{ x: number; y: number; r: number }>> = {
  one: [{ x: 0, y: 0, r: 0 }],
  three: [
    { x: -24, y: 3, r: -9 },
    { x: 0, y: -3, r: 0 },
    { x: 24, y: 3, r: 9 },
  ],
  // Two people leaning towards each other, with what is between them in front.
  love: [
    { x: -22, y: -2, r: -16 },
    { x: 22, y: -2, r: 16 },
    { x: 0, y: 8, r: 0 },
  ],
  // Two options apart, the hidden factor beneath.
  decision: [
    { x: -25, y: -5, r: -7 },
    { x: 25, y: -5, r: 7 },
    { x: 0, y: 11, r: 0 },
  ],
  // A step up: where you are, what blocks you, the next move.
  career: [
    { x: -25, y: 11, r: -6 },
    { x: 0, y: 0, r: 0 },
    { x: 25, y: -11, r: 6 },
  ],
};

export function SpreadPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Choose a spread" className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {SPREADS.map((s) => {
        const on = s.id === value;
        const layout = LAYOUT[s.id] ?? LAYOUT.three!;
        return (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(s.id)}
            className={["spread-tile group text-left", on ? "is-on" : ""].join(" ")}
          >
            {on ? (
              <span className="absolute right-3 bottom-3 z-2 grid size-5 place-items-center rounded-full bg-[var(--tarot-accent)] text-[var(--tarot-accent-ink)]" aria-hidden>
                <Check className="size-3.5" strokeWidth={3} />
              </span>
            ) : null}

            <span className="relative z-1 flex min-w-0 flex-col gap-1 py-4 pl-5 pr-2">
              <span className="text-body font-semibold">{s.name}</span>
              <span className="text-caption text-ink-3">{s.blurb}</span>
              <span className="text-micro font-semibold tracking-wide text-ink-3 uppercase">
                {s.positions.length} card{s.positions.length > 1 ? "s" : ""}
              </span>
            </span>

            <span className="spread-mini" aria-hidden>
              {layout.map((p, k) => (
                <span
                  key={k}
                  className="spread-mini-card"
                  style={{ ["--x" as string]: `${p.x}px`, ["--y" as string]: `${p.y}px`, ["--r" as string]: `${p.r}deg` }}
                >
                  <TarotBack size="sm" className="!h-[58px] !w-[37px]" />
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}
