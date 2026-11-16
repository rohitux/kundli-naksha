"use client";

/**
 * The 78-card library with a suit filter. One rail of pills across the top and
 * a single grid underneath, rather than five stacked sections: the deck is one
 * object you look through, not five lists you scroll past.
 */
import Link from "next/link";
import { useState } from "react";

import { TarotFace } from "@/components/world/tarot-card";
import { DECK, SUIT_INFO, type Suit } from "@/lib/world/tarot";

const GROUPS: Array<{ id: Suit; name: string; theme: string }> = [
  { id: "major", name: "Major Arcana", theme: "life's big themes and turning points" },
  ...(Object.keys(SUIT_INFO) as Array<Exclude<Suit, "major">>).map((k) => ({ id: k as Suit, name: SUIT_INFO[k].name, theme: SUIT_INFO[k].theme })),
];

export function TarotLibrary() {
  const [suit, setSuit] = useState<Suit>("major");
  const group = GROUPS.find((g) => g.id === suit)!;
  const cards = DECK.filter((c) => c.suit === suit);

  return (
    <section className="mt-10">
      {/* The rail: one rounded well holding the five pills, gold hairline. */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Filter the deck by suit"
          className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-[rgb(245_196_81/0.28)] bg-[rgb(18_11_48/0.55)] p-1.5"
        >
          {GROUPS.map((g) => {
            const on = g.id === suit;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setSuit(g.id)}
                className={[
                  "pressable inline-flex h-10 items-center rounded-full px-4 text-body-sm font-semibold transition-colors",
                  on
                    ? "bg-[linear-gradient(180deg,#f7d98a,#e0ab49)] text-[#2a1a05] shadow-[0_2px_10px_-2px_rgb(245_196_81/0.6)]"
                    : "border border-[rgb(245_196_81/0.22)] text-ink-2 hover:text-ink",
                ].join(" ")}
              >
                {g.name}
              </button>
            );
          })}
        </div>
      </div>

      <h2 className="mt-8 text-center text-[1.6rem] font-semibold tracking-tight sm:text-[2rem]">{group.name}</h2>
      <p className="mx-auto mt-1 max-w-prose text-center text-body text-ink-3">
        {group.id === "major" ? "The 22 Major cards carry the deck's biggest lessons and turning points." : `The 14 ${group.name} cards cover ${group.theme}.`}
      </p>

      <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-7">
        {cards.map((c, i) => (
          <Link
            key={c.slug}
            href={`/tarot-card-meanings/${c.slug}`}
            className="deal-card group flex flex-col items-center gap-2 text-center"
            style={{ ["--i" as string]: Math.min(i, 13) }}
          >
            <span className="transition-transform duration-200 group-hover:-translate-y-1.5">
              <TarotFace card={c} size="sm" className="!h-[124px] !w-[78px] !text-[8.5px]" />
            </span>
            <span className="text-caption font-semibold">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
