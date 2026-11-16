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
        <div role="tablist" aria-label="Filter the deck by suit" className="tarot-rail">
          {GROUPS.map((g) => (
            <button key={g.id} type="button" role="tab" aria-selected={g.id === suit} onClick={() => setSuit(g.id)} className="tarot-pill pressable text-body-sm">
              {g.name}
            </button>
          ))}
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
