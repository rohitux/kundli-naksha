/**
 * Tarot card faces and backs, drawn in CSS and SVG (no images): a deep indigo
 * card with a gold frame, the suit emblem or arcana glyph, and the name.
 * Server-safe: no hooks.
 */
import { rankLabel, type Suit, type TarotCard } from "@/lib/world/tarot";

/** Local class joiner: this file renders on the server too, so it can't import the client one. */
const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

export function SuitIcon({ suit, size = 22, className }: { suit: Exclude<Suit, "major">; size?: number; className?: string }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className, "aria-hidden": true };
  if (suit === "wands")
    return (
      <svg {...common}>
        <path d="M7 21 17 3" />
        <path d="M14.5 7.5c1.6-.3 2.8.4 3.3 1.6M12.2 11.4c-1.5-.5-2.9 0-3.6 1.2M15.6 5.6c.4-1.4 1.6-2.1 2.9-2" />
      </svg>
    );
  if (suit === "cups")
    return (
      <svg {...common}>
        <path d="M6 4h12c0 5-2.5 8-6 8s-6-3-6-8Z" />
        <path d="M12 12v6M8.5 21h7M9 18h6" />
      </svg>
    );
  if (suit === "swords")
    return (
      <svg {...common}>
        <path d="M12 2.5 14 6v10h-4V6l2-3.5Z" />
        <path d="M7 16h10M12 16v5.5" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 5.6 1.9 4.2 4.4.4-3.3 3 1 4.4-4-2.4-4 2.4 1-4.4-3.3-3 4.4-.4Z" />
    </svg>
  );
}

const SUIT_TONE: Record<Suit, string> = { major: "#f5c451", wands: "#ff8a5b", cups: "#6ec3ff", swords: "#c9d2ff", pentacles: "#7be0a7" };

export function TarotFace({ card, reversed = false, size = "md", className }: { card: TarotCard; reversed?: boolean; size?: "sm" | "md" | "lg"; className?: string }) {
  const tone = SUIT_TONE[card.suit];
  const pips = card.suit !== "major" && card.rank >= 2 && card.rank <= 10 ? card.rank : 0;
  return (
    <div className={cx("tarot-face", `tarot-${size}`, className)} style={{ ["--suit" as string]: tone }}>
      <div className={cx("tarot-inner", reversed && "rotate-180")}>
        <div className="flex items-center justify-between px-0.5 text-[0.7em] font-semibold tracking-wide text-[var(--suit)]">
          <span>{rankLabel(card)}</span>
          {card.suit === "major" ? <span>✦</span> : <SuitIcon suit={card.suit} size={12} />}
        </div>
        <div className="tarot-art">
          <span className="tarot-halo" aria-hidden />
          {card.suit === "major" ? (
            <span className="tarot-glyph">{`${card.glyph}\uFE0E`}</span>
          ) : pips ? (
            <span className="tarot-pips" data-n={pips}>
              {Array.from({ length: pips }, (_, i) => (
                <SuitIcon key={i} suit={card.suit as Exclude<Suit, "major">} size={pips > 6 ? 13 : 16} />
              ))}
            </span>
          ) : (
            <span className="flex flex-col items-center gap-1 text-[var(--suit)]">
              <SuitIcon suit={card.suit as Exclude<Suit, "major">} size={card.rank === 1 ? 44 : 34} />
              {card.rank > 10 ? <span className="text-[0.9em] font-semibold tracking-[0.2em]">{["PAGE", "KNIGHT", "QUEEN", "KING"][card.rank - 11]}</span> : null}
            </span>
          )}
        </div>
        <p className="tarot-name">{card.name}</p>
      </div>
    </div>
  );
}

export function TarotBack({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  return (
    <div className={cx("tarot-back", `tarot-${size}`, className)} aria-hidden>
      <svg viewBox="0 0 100 160" className="size-full">
        <rect x="6" y="6" width="88" height="148" rx="8" fill="none" stroke="rgb(245 196 81 / 0.55)" strokeWidth="1.2" />
        <rect x="11" y="11" width="78" height="138" rx="5" fill="none" stroke="rgb(245 196 81 / 0.25)" strokeWidth="0.8" />
        <circle cx="50" cy="80" r="22" fill="none" stroke="rgb(245 196 81 / 0.6)" strokeWidth="1" />
        <circle cx="50" cy="80" r="14" fill="none" stroke="rgb(245 196 81 / 0.35)" strokeWidth="0.8" />
        <path d="M50 52v56M22 80h56M30 60l40 40M70 60 30 100" stroke="rgb(245 196 81 / 0.22)" strokeWidth="0.6" />
        <path d="M50 70a10 10 0 1 0 6 18 8 8 0 1 1-6-18Z" fill="rgb(245 196 81 / 0.85)" />
        {[[20, 24], [80, 24], [20, 136], [80, 136], [50, 22], [50, 138]].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y! - 3}l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z`} fill="rgb(245 196 81 / 0.7)" />
        ))}
      </svg>
    </div>
  );
}

/** A card that flips from back to face when `revealed` turns true. */
export function FlipCard({ card, reversed, revealed, size = "md", delay = 0, onClick, label }: { card: TarotCard | null; reversed?: boolean; revealed: boolean; size?: "sm" | "md" | "lg"; delay?: number; onClick?: () => void; label?: string }) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag type={onClick ? "button" : undefined} onClick={onClick} aria-label={label} className={cx("flip-card", `tarot-${size}`, revealed && "is-flipped", onClick && "cursor-pointer")} style={{ ["--d" as string]: `${delay}ms` }}>
      <span className="flip-side flip-back">
        <TarotBack size={size} />
      </span>
      <span className="flip-side flip-front">{card ? <TarotFace card={card} reversed={reversed} size={size} /> : null}</span>
    </Tag>
  );
}
