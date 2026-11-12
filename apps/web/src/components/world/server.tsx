/**
 * Server-rendered world pages: Mercury retrograde table, daily horoscopes,
 * and the detail pages for tarot cards, angel numbers, dream symbols,
 * sign pairs and Chinese zodiac animals. Each page is indexable on its own.
 */
import { retrogradePeriods } from "@naksha/engine";
import { localDateString } from "@naksha/core/format";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq, PageIntro, RelatedTools, Section, SitePage, ToolGlyph, TOOLS } from "@/components/site/site-chrome";
import { ZodiacIcon } from "@/components/ui/primitives";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/site/seo";
import { animalBySlug, ANIMALS, bestMatches, ELEMENT_TEXT, yearsFor } from "@/lib/world/chinese";
import { dreamBySlug, DREAMS } from "@/lib/world/dreams";
import { horoscopeFor } from "@/lib/world/horoscope";
import { requestNow } from "@/lib/site/today";
import { ANGEL, angelBySlug, DIGIT, reduceKeep, digitSum } from "@/lib/world/numbers";
import { cardBySlug, DECK, SUIT_INFO } from "@/lib/world/tarot";
import { compatibility, ELEMENT_INFO, MODALITY_INFO, pairSlug, parsePair, WPLANETS, WSIGNS } from "@/lib/world/zodiac";
import { Passport } from "./kit";
import { TarotFace } from "./tarot-card";
import { WorldIcon } from "./world-icon";

const tool = (href: string) => TOOLS.find((t) => t.href === href)!;
const fmt = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) => new Intl.DateTimeFormat("en-IN", { ...opts, timeZone: "Asia/Kolkata" }).format(new Date(iso));

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`surface rounded-[28px] p-5 sm:p-6 ${className}`}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Mercury retrograde table                                              */
/* ------------------------------------------------------------------ */

async function mercuryYears() {
  "use cache";
  cacheLife("days");
  return [2026, 2027, 2028].map((y) => ({ y, periods: retrogradePeriods("mercury", new Date(Date.UTC(y, 0, 1)), new Date(Date.UTC(y, 11, 31, 23))).filter((p) => p.start.startsWith(String(y))) }));
}

export async function MercuryTable() {
  const years = await mercuryYears();
  return (
    <Section title="Mercury retrograde dates 2026–2028">
      <div className="flex flex-col gap-4">
        {years.map(({ y, periods }) => (
          <Card key={y}>
            <h3 className="text-title-3">Mercury retrograde {y}</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] text-start text-body-sm">
                <thead className="text-caption text-ink-3">
                  <tr>
                    <th className="py-2 text-start font-semibold">Pre-shadow begins</th>
                    <th className="py-2 text-start font-semibold">Retrograde</th>
                    <th className="py-2 text-start font-semibold">Direct</th>
                    <th className="py-2 text-start font-semibold">Post-shadow ends</th>
                    <th className="py-2 text-start font-semibold">Signs</th>
                  </tr>
                </thead>
                <tbody>
                  {periods.map((p) => {
                    const a = WSIGNS[Math.floor(p.startLongitude / 30)]!.name;
                    const b = WSIGNS[Math.floor(p.endLongitude / 30)]!.name;
                    return (
                      <tr key={p.start} className="border-t border-line">
                        <td className="py-2.5 text-ink-2">{p.shadowStart ? fmt(p.shadowStart) : "—"}</td>
                        <td className="py-2.5 font-semibold">{fmt(p.start, { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}</td>
                        <td className="py-2.5 font-semibold">{fmt(p.end, { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}</td>
                        <td className="py-2.5 text-ink-2">{p.shadowEnd ? fmt(p.shadowEnd) : "—"}</td>
                        <td className="py-2.5 text-ink-2">{a === b ? a : `${a} → ${b}`}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        ))}
        <p className="text-caption text-ink-3">Times in IST (India Standard Time). Signs are Western (tropical); the dates are the same in Vedic astrology.</p>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Daily horoscope                                                       */
/* ------------------------------------------------------------------ */

async function horoscopeOn(date: string) {
  "use cache";
  cacheLife("days");
  return horoscopeFor(date);
}

/** Today's horoscopes: the date is read per request, the result cached per date. */
async function horoscopeToday() {
  return horoscopeOn(localDateString(await requestNow(), "Asia/Kolkata"));
}

const longDate = (date: string) => new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
const TONE = { good: "var(--mint)", mixed: "var(--sun)", careful: "var(--coral)" } as const;

function SignStripW({ current }: { current?: number }) {
  return (
    <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
      {WSIGNS.map((s, i) => (
        <Link key={s.slug} href={`/horoscope/${s.slug}`} aria-current={current === i ? "page" : undefined} className={`flex shrink-0 flex-col items-center gap-1 rounded-[16px] px-3 py-2 ${current === i ? "bg-primary text-on-primary" : "bg-fill hover:bg-fill-2"}`}>
          <ZodiacIcon sign={i} size={30} />
          <span className="text-[0.7rem] font-semibold">{s.name}</span>
        </Link>
      ))}
    </div>
  );
}

export const horoscopeIndexMeta = (): Metadata => pageMeta({ title: "Daily Horoscope Today for All 12 Zodiac Signs (Free)", description: "Today's free horoscope for Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius and Pisces, from the real sky.", path: "/horoscope", absolute: true });

export async function HoroscopeIndexBody() {
  const h = await horoscopeToday();
  const moonSign = Math.floor(h.moon.longitude / 30);
  const best = [...h.forecasts].sort((a, b) => b.score - a.score).slice(0, 3);
  const faqs = [
    { q: "Which sign should I read?", a: "Read your Sun sign, set by your birthday. If you know your Rising sign, read that too: many astrologers find it just as accurate." },
    { q: "How is this horoscope made?", a: "From the real positions of the planets today, counted from each Sun sign (solar houses). Every line shows the transit behind it." },
    { q: "Is this the same as rashifal?", a: "No. Rashifal is the Vedic daily reading for your Moon sign in the sidereal zodiac. This page is the Western horoscope for your Sun sign." },
  ];
  return (
    <SitePage crumbs={[{ name: "Free tools", href: "/tools" }, { name: "Daily Horoscope", href: "/horoscope" }]} jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Daily Horoscope", path: "/horoscope" }])]}>
      <PageIntro eyebrow="Western horoscope · today" title="Daily horoscope for all 12 signs" art={<ToolGlyph t={tool("/horoscope")} size={84} />} tone="var(--coral)">
        {longDate(h.date)}. Choose your Sun sign. Each reading is built from today&apos;s real sky.
      </PageIntro>
      <section className="instrument mt-8 grid gap-5 rounded-[32px] p-5 sm:p-7 lg:grid-cols-3">
        <div className="flex items-center gap-4">
          <ZodiacIcon sign={moonSign} size={64} />
          <div>
            <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">Cosmic weather</p>
            <p className="text-title-2 leading-tight">Moon in {WSIGNS[moonSign]!.name}</p>
            <p className="text-body-sm text-ink-2">{Math.round(h.moon.illumination * 100)}% lit · {h.moon.waxing ? "waxing" : "waning"}</p>
          </div>
        </div>
        <div>
          <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">Retrograde today</p>
          <p className="mt-1 text-body">{h.retrograde.length ? h.retrograde.map((r) => WPLANETS[r].name).join(", ") : "No planets retrograde"}</p>
          {h.mercuryNext ? (
            <p className="mt-1 text-body-sm text-ink-2">
              Mercury {Date.parse(h.mercuryNext.start) <= Date.parse(`${h.date}T12:00:00Z`) ? `retrograde until ${fmt(h.mercuryNext.end)}` : `next retrograde ${fmt(h.mercuryNext.start)}`}
            </p>
          ) : null}
        </div>
        <div>
          <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">Brightest today</p>
          <div className="mt-2 flex gap-2">
            {best.map((f) => (
              <Link key={f.sign} href={`/horoscope/${WSIGNS[f.sign]!.slug}`} className="flex items-center gap-1.5 rounded-full bg-fill-2 py-1 ps-1 pe-3 text-body-sm font-semibold">
                <ZodiacIcon sign={f.sign} size={26} /> {WSIGNS[f.sign]!.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {h.forecasts.map((f) => {
          const s = WSIGNS[f.sign]!;
          return (
            <Link key={s.slug} href={`/horoscope/${s.slug}`} className="tool-card surface flex flex-col gap-3 rounded-[24px] p-5">
              <span className="flex items-center gap-3">
                <ZodiacIcon sign={f.sign} size={48} />
                <span className="min-w-0 flex-1">
                  <span className="block text-title-3">{s.name}</span>
                  <span className="block text-caption text-ink-3">{s.dates}</span>
                </span>
                <span className="rounded-full px-2.5 py-1 text-caption font-bold tabular-nums" style={{ background: `color-mix(in oklab, ${TONE[f.tone]} 18%, transparent)`, color: TONE[f.tone] }}>
                  {f.score}
                </span>
              </span>
              <span className="line-clamp-3 text-body-sm text-ink-2">{f.headline}</span>
            </Link>
          );
        })}
      </div>
      <Faq items={faqs} />
      <RelatedTools hrefs={["/rashifal", "/rising-sign-calculator", "/zodiac-compatibility", "/moon-phase-today", "/mercury-retrograde", "/tarot-reading"]} />
      <Passport current="/horoscope" compact />
    </SitePage>
  );
}

export async function horoscopeSignMeta(slug: string): Promise<Metadata> {
  const i = WSIGNS.findIndex((s) => s.slug === slug);
  if (i < 0) return {};
  const s = WSIGNS[i]!;
  const h = await horoscopeToday();
  const d = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${h.date}T12:00:00Z`));
  return pageMeta({ title: `${s.name} Horoscope Today, ${d}: Love, Career and Money`, description: `Today's ${s.name} horoscope (${s.dates}): your love, career, money and mood forecast from the real sky, with lucky number and colour.`, path: `/horoscope/${slug}`, absolute: true });
}

export async function HoroscopeSignBody({ slug }: { slug: string }) {
  const i = WSIGNS.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const s = WSIGNS[i]!;
  const h = await horoscopeToday();
  const f = h.forecasts[i]!;
  const AREAS = [
    { k: "love", label: "Love", tone: "var(--rose)" },
    { k: "career", label: "Career", tone: "var(--blue)" },
    { k: "money", label: "Money", tone: "var(--mint)" },
    { k: "mood", label: "Mood", tone: "var(--sun)" },
  ] as const;
  const faqs = [
    { q: `What are the ${s.name} dates?`, a: `${s.name} runs from ${s.dates} (it can shift by a day depending on the year).` },
    { q: `Which planet rules ${s.name}?`, a: `${s.name} is ruled by ${s.ruler}. It is a ${s.modality} ${s.element} sign.` },
    { q: `Who is ${s.name} most compatible with?`, a: `Traditionally the other ${s.element} signs and the signs two places away. See the full compatibility guide for every pair.` },
  ];
  return (
    <SitePage crumbs={[{ name: "Daily Horoscope", href: "/horoscope" }, { name: s.name, href: `/horoscope/${slug}` }]} jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Daily Horoscope", path: "/horoscope" }, { name: s.name, path: `/horoscope/${slug}` }])]}>
      <PageIntro eyebrow={`${s.symbol} · ${s.dates}`} title={`${s.name} horoscope today`} art={<ZodiacIcon sign={i} size={96} />} tone={ELEMENT_INFO[s.element].colour}>
        {longDate(h.date)}. Read for your Sun sign; read your Rising sign too if you know it.
      </PageIntro>
      <SignStripW current={i} />
      <section className="instrument mt-6 grid gap-6 rounded-[32px] p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">Today&apos;s energy · {f.score}/100</p>
          <p className="mt-2 text-body-lg leading-snug">{f.headline}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-body-sm">
            <span className="rounded-full bg-fill-2 px-3.5 py-1.5 font-semibold">Lucky number {f.luckyNumber}</span>
            <span className="rounded-full bg-fill-2 px-3.5 py-1.5 font-semibold">Lucky colour {f.luckyColour}</span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {AREAS.map((a) => (
            <div key={a.k}>
              <div className="flex items-baseline justify-between text-body-sm">
                <span className="font-semibold">{a.label}</span>
                <span className="tabular-nums text-ink-2">{f.areas[a.k].score}%</span>
              </div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-fill-2">
                <div className="meter-fill h-full rounded-full" style={{ width: `${f.areas[a.k].score}%`, background: a.tone }} />
              </div>
              <p className="mt-1 text-body-sm text-ink-2">{f.areas[a.k].text}</p>
              <p className="text-caption text-ink-3">{f.areas[a.k].why.map((w) => `${WPLANETS[w.body].name} in your ${w.house}${["th", "st", "nd", "rd"][w.house % 10 > 3 || [11, 12].includes(w.house) ? 0 : w.house % 10]} house`).join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
      <Section title={`About ${s.name}`}>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <p className="text-body text-ink-2">{s.sun}</p>
            <p className="mt-3 text-body-sm text-ink-3">
              {ELEMENT_INFO[s.element].name} sign ({ELEMENT_INFO[s.element].body}) · {MODALITY_INFO[s.modality].name} ({MODALITY_INFO[s.modality].body}) · ruled by {s.ruler}
            </p>
          </Card>
          <Card>
            <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">In love</p>
            <p className="mt-2 text-body text-ink-2">{s.love}</p>
            <p className="mt-3 text-body-sm">
              <span className="font-semibold">Strengths:</span> {s.strengths.join(", ")} · <span className="font-semibold">Growth:</span> {s.growth.join(", ")}
            </p>
          </Card>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {WSIGNS.map((o, j) => (
            <Link key={o.slug} href={`/zodiac-compatibility/${pairSlug(i, j)}`} className="rounded-full bg-fill-2 px-3 py-1.5 text-caption font-semibold hover:bg-fill">
              {s.name} + {o.name}
            </Link>
          ))}
        </div>
      </Section>
      <Faq items={faqs} />
      <RelatedTools hrefs={["/rising-sign-calculator", "/zodiac-compatibility", "/birth-chart-calculator", "/venus-sign-calculator", "/rashifal", "/tarot-reading"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Tarot card meanings                                                   */
/* ------------------------------------------------------------------ */

export const tarotIndexMeta = (): Metadata => pageMeta({ title: "Tarot Card Meanings: All 78 Cards, Upright and Reversed", description: "The meaning of every tarot card, upright and reversed: the 22 Major Arcana and the Wands, Cups, Swords and Pentacles, for love, career and yes-or-no questions.", path: "/tarot-card-meanings", absolute: true });

export function TarotIndexBody() {
  const groups = [{ id: "major", name: "Major Arcana", theme: "life's big themes and turning points" }, ...(Object.keys(SUIT_INFO) as Array<keyof typeof SUIT_INFO>).map((k) => ({ id: k, name: SUIT_INFO[k].name, theme: SUIT_INFO[k].theme }))];
  return (
    <SitePage crumbs={[{ name: "Tarot Reading", href: "/tarot-reading" }, { name: "Card meanings", href: "/tarot-card-meanings" }]} jsonLd={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tarot Reading", path: "/tarot-reading" }, { name: "Card meanings", path: "/tarot-card-meanings" }])]}>
      <PageIntro eyebrow="All 78 cards" title="Tarot card meanings" art={<ToolGlyph t={tool("/tarot-reading")} size={84} />} tone="var(--violet)">
        Every card in the deck, upright and reversed, for love, career and yes-or-no questions.{" "}
        <Link href="/tarot-reading" className="text-violet hover:underline">
          Draw a free reading →
        </Link>
      </PageIntro>
      {groups.map((g) => (
        <Section key={g.id} title={`${g.name}: ${g.theme}`}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {DECK.filter((c) => c.suit === g.id).map((c) => (
              <Link key={c.slug} href={`/tarot-card-meanings/${c.slug}`} className="group flex flex-col items-center gap-2 text-center">
                <span className="transition-transform group-hover:-translate-y-1">
                  <TarotFace card={c} size="sm" className="!h-[124px] !w-[78px] !text-[8.5px]" />
                </span>
                <span className="text-caption font-semibold">{c.name}</span>
              </Link>
            ))}
          </div>
        </Section>
      ))}
      <RelatedTools hrefs={["/tarot-reading", "/yes-or-no-tarot", "/angel-numbers", "/dream-meaning", "/horoscope", "/palm-reading"]} />
    </SitePage>
  );
}

export function tarotCardMeta(slug: string): Metadata {
  const c = cardBySlug(slug);
  if (!c) return {};
  return pageMeta({ title: `${c.name} Tarot Card Meaning: Upright, Reversed, Love and Yes or No`, description: `${c.name} tarot meaning: ${c.up.slice(0, 3).join(", ")} upright; ${c.rev.slice(0, 2).join(", ")} reversed. What it means in love, career and as a yes-or-no answer.`, path: `/tarot-card-meanings/${slug}`, absolute: true });
}

export function TarotCardBody({ slug }: { slug: string }) {
  const c = cardBySlug(slug);
  if (!c) notFound();
  const i = DECK.indexOf(c);
  const prev = DECK[(i + DECK.length - 1) % DECK.length]!;
  const next = DECK[(i + 1) % DECK.length]!;
  const faqs = [
    { q: `What does ${c.name} mean?`, a: `Upright: ${c.upright} Reversed: ${c.reversed}` },
    { q: `Is ${c.name} a yes or no card?`, a: `${c.name} is traditionally a ${c.yesNo === "maybe" ? "maybe" : `"${c.yesNo}"`} card when upright; reversed, it leans ${c.yesNo === "yes" ? "towards maybe" : "towards no"}.` },
    { q: `What does ${c.name} mean in love?`, a: c.love },
    { q: `What does ${c.name} mean for career?`, a: c.career },
  ];
  return (
    <SitePage crumbs={[{ name: "Card meanings", href: "/tarot-card-meanings" }, { name: c.name, href: `/tarot-card-meanings/${slug}` }]} jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tarot card meanings", path: "/tarot-card-meanings" }, { name: c.name, path: `/tarot-card-meanings/${slug}` }])]}>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[auto_minmax(0,1fr)]">
        <div className="mx-auto">
          <TarotFace card={c} size="lg" />
        </div>
        <div className="min-w-0">
          <p className="text-micro font-semibold tracking-wide text-ink-3 uppercase">{c.suit === "major" ? `Major Arcana · ${c.rank}` : `${SUIT_INFO[c.suit].name} · ${SUIT_INFO[c.suit].theme}`}</p>
          <h1 className="mt-2 text-[2.2rem] leading-[1.05] font-semibold tracking-tight sm:text-[2.8rem]">{c.name} tarot card meaning</h1>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Card>
              <p className="text-micro font-semibold tracking-wide text-mint uppercase">Upright</p>
              <p className="mt-1 text-caption text-ink-3">{c.up.join(" · ")}</p>
              <p className="mt-2 text-body text-ink-2">{c.upright}</p>
            </Card>
            <Card>
              <p className="text-micro font-semibold tracking-wide text-coral uppercase">Reversed</p>
              <p className="mt-1 text-caption text-ink-3">{c.rev.join(" · ")}</p>
              <p className="mt-2 text-body text-ink-2">{c.reversed}</p>
            </Card>
            <Card>
              <p className="text-micro font-semibold tracking-wide text-rose uppercase">Love</p>
              <p className="mt-2 text-body text-ink-2">{c.love}</p>
            </Card>
            <Card>
              <p className="text-micro font-semibold tracking-wide text-blue uppercase">Career and money</p>
              <p className="mt-2 text-body text-ink-2">{c.career}</p>
            </Card>
          </div>
          <p className="mt-4 text-body">
            <span className="font-semibold">Yes or no:</span> <span className="capitalize">{c.yesNo}</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={`/tarot-card-meanings/${prev.slug}`} className="rounded-full bg-fill-2 px-4 py-2 text-body-sm font-semibold">
              ← {prev.name}
            </Link>
            <Link href={`/tarot-card-meanings/${next.slug}`} className="rounded-full bg-fill-2 px-4 py-2 text-body-sm font-semibold">
              {next.name} →
            </Link>
            <Link href="/tarot-reading" className="rounded-full bg-primary px-4 py-2 text-body-sm font-semibold text-on-primary">
              Draw your own cards
            </Link>
          </div>
        </div>
      </div>
      <Faq items={faqs} />
      <RelatedTools hrefs={["/tarot-reading", "/yes-or-no-tarot", "/angel-numbers", "/dream-meaning"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Angel numbers                                                          */
/* ------------------------------------------------------------------ */

export function angelMeta(slug: string): Metadata {
  const a = angelBySlug(slug);
  if (!a) return {};
  return pageMeta({ title: `${a.number} Angel Number Meaning: Love, Career and Twin Flame`, description: `What does seeing ${a.number} mean? ${a.title}: the meaning of angel number ${a.number} for love, career, money and twin flames, and what to do next.`, path: `/angel-numbers/${slug}`, absolute: true });
}

export function AngelBody({ slug }: { slug: string }) {
  const a = angelBySlug(slug);
  if (!a) notFound();
  const root = reduceKeep(digitSum(a.number), false);
  const faqs = [
    { q: `What does ${a.number} mean?`, a: a.meaning },
    { q: `What does ${a.number} mean in love?`, a: a.love },
    { q: `What does ${a.number} mean for twin flames?`, a: a.twinFlame },
    { q: `What should I do when I see ${a.number}?`, a: a.action },
  ];
  return (
    <SitePage crumbs={[{ name: "Angel Numbers", href: "/angel-numbers" }, { name: a.number, href: `/angel-numbers/${slug}` }]} jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Angel numbers", path: "/angel-numbers" }, { name: a.number, path: `/angel-numbers/${slug}` }])]}>
      <PageIntro eyebrow={`Angel number · ${a.title}`} title={`${a.number} angel number meaning`} art={<span className="angel-input text-[3rem] font-semibold tabular-nums">{a.number}</span>} tone="var(--sun)">
        {a.meaning}
      </PageIntro>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          ["Love and relationships", a.love, "var(--rose)"],
          ["Career and money", a.career, "var(--mint)"],
          ["Twin flame", a.twinFlame, "var(--violet)"],
          ["What to do next", a.action, "var(--sun)"],
        ].map(([t, b, c]) => (
          <Card key={t}>
            <p className="text-micro font-semibold tracking-wide uppercase" style={{ color: c }}>
              {t}
            </p>
            <p className="mt-2 text-body text-ink-2">{b}</p>
          </Card>
        ))}
      </div>
      <Section title={`The numerology of ${a.number}`}>
        <div className="prose-read">
          <p>
            {[...new Set(a.number.split("").map(Number))].map((d) => `${d} stands for ${DIGIT[d]}`).join("; ")}. Adding its digits gives the root number {root}: {DIGIT[root]}.
          </p>
          <p>Angel numbers are a modern spiritual practice. Treat them as prompts for reflection: notice what you were thinking or feeling when the number appeared.</p>
        </div>
      </Section>
      <Section title="Other angel numbers">
        <div className="flex flex-wrap gap-2">
          {ANGEL.filter((x) => x.slug !== slug).map((x) => (
            <Link key={x.slug} href={`/angel-numbers/${x.slug}`} className="rounded-full bg-fill-2 px-3.5 py-1.5 text-body-sm font-semibold tabular-nums hover:bg-fill">
              {x.number}
            </Link>
          ))}
        </div>
      </Section>
      <Faq items={faqs} />
      <RelatedTools hrefs={["/angel-numbers", "/life-path-number-calculator", "/numerology-calculator", "/tarot-reading"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Dream symbols                                                          */
/* ------------------------------------------------------------------ */

export function dreamMeta(slug: string): Metadata {
  const d = dreamBySlug(slug);
  if (!d) return {};
  return pageMeta({ title: `Dreaming of ${d.name}: Meaning and Interpretation`, description: `What does it mean to dream of ${d.name.toLowerCase()}? Common scenarios, the psychological meaning and the traditional Indian (swapna shastra) interpretation.`, path: `/dream-meaning/${slug}`, absolute: true });
}

export function DreamBody({ slug }: { slug: string }) {
  const d = dreamBySlug(slug);
  if (!d) notFound();
  const others = DREAMS.filter((x) => x.slug !== slug && x.category === d.category).slice(0, 6);
  const faqs = [
    { q: `What does dreaming of ${d.name.toLowerCase()} mean?`, a: d.summary },
    { q: `What does it mean in Indian tradition?`, a: d.tradition },
    ...d.scenarios.map(([s, m]) => ({ q: `What does ${s.charAt(0).toLowerCase()}${s.slice(1)} mean in a dream?`, a: m })),
  ];
  return (
    <SitePage crumbs={[{ name: "Dream Meanings", href: "/dream-meaning" }, { name: d.name, href: `/dream-meaning/${slug}` }]} jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Dream meanings", path: "/dream-meaning" }, { name: d.name, path: `/dream-meaning/${slug}` }])]}>
      <PageIntro eyebrow="Dream meaning" title={`Dreaming of ${d.name.toLowerCase()}`} art={<WorldIcon name={`dream-${d.slug}`} size={92} />} tone="var(--violet)">
        {d.summary}
      </PageIntro>
      <Section title="Common scenarios">
        <div className="grid gap-3 sm:grid-cols-3">
          {d.scenarios.map(([s, m]) => (
            <Card key={s}>
              <p className="text-body font-semibold">{s}</p>
              <p className="mt-1 text-body-sm text-ink-2">{m}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Traditional Indian interpretation">
        <div className="prose-read">
          <p>{d.tradition}</p>
        </div>
      </Section>
      <Section title="Ask yourself">
        <Card className="instrument">
          <p className="text-body-lg">{d.ask}</p>
        </Card>
      </Section>
      {others.length ? (
        <Section title="Related dream symbols">
          <div className="flex flex-wrap gap-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/dream-meaning/${o.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-fill-2 px-3.5 py-1.5 text-body-sm font-semibold hover:bg-fill">
                <WorldIcon name={`dream-${o.slug}`} size={24} /> {o.name}
              </Link>
            ))}
          </div>
        </Section>
      ) : null}
      <Faq items={faqs} />
      <RelatedTools hrefs={["/dream-meaning", "/tarot-reading", "/angel-numbers", "/moon-phase-today"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Sign pairs                                                             */
/* ------------------------------------------------------------------ */

export function pairMeta(slug: string): Metadata {
  const p = parsePair(slug);
  if (!p) return {};
  const [a, b] = [WSIGNS[p[0]]!, WSIGNS[p[1]]!];
  const r = compatibility(p[0], p[1]);
  return pageMeta({ title: `${a.name} and ${b.name} Compatibility: ${r.score}% in Love, Friendship and Work`, description: `${a.name} and ${b.name} compatibility: ${r.title.toLowerCase()}. Scores for love, friendship, work and communication, plus strengths, challenges and tips.`, path: `/zodiac-compatibility/${slug}`, absolute: true });
}

export function PairBody({ slug }: { slug: string }) {
  const p = parsePair(slug);
  if (!p) notFound();
  const r = compatibility(p[0], p[1]);
  const [a, b] = [WSIGNS[p[0]]!, WSIGNS[p[1]]!];
  const rows = [
    ["Love", r.love, "var(--rose)"],
    ["Friendship", r.friendship, "var(--sky)"],
    ["Work", r.work, "var(--mint)"],
    ["Communication", r.communication, "var(--sun)"],
  ] as const;
  const faqs = [
    { q: `Are ${a.name} and ${b.name} compatible?`, a: `${a.name} and ${b.name} score ${r.score}% overall: ${r.title.toLowerCase()}. ${r.strengths}` },
    { q: `What are the challenges for ${a.name} and ${b.name}?`, a: r.challenges },
    { q: `How can ${a.name} and ${b.name} make it work?`, a: r.tip },
  ];
  return (
    <SitePage crumbs={[{ name: "Zodiac Compatibility", href: "/zodiac-compatibility" }, { name: `${a.name} & ${b.name}`, href: `/zodiac-compatibility/${slug}` }]} jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Zodiac compatibility", path: "/zodiac-compatibility" }, { name: `${a.name} and ${b.name}`, path: `/zodiac-compatibility/${slug}` }])]}>
      <PageIntro
        eyebrow={`${r.title} · ${r.score}%`}
        title={`${a.name} and ${b.name} compatibility`}
        art={
          <span className="flex items-center gap-1">
            <ZodiacIcon sign={p[0]} size={64} />
            <ZodiacIcon sign={p[1]} size={64} />
          </span>
        }
        tone="var(--rose)"
      >
        {r.overview}
      </PageIntro>
      <section className="instrument mt-8 grid gap-6 rounded-[32px] p-5 sm:p-7 lg:grid-cols-[auto_minmax(0,1fr)]">
        <div className="mx-auto grid size-36 place-items-center rounded-full" style={{ background: `conic-gradient(var(--rose) ${r.score * 3.6}deg, var(--fill-2) 0)` }}>
          <div className="grid size-28 place-items-center rounded-full bg-card text-center">
            <div>
              <p className="text-[2.2rem] leading-none font-semibold">{r.score}%</p>
              <p className="text-caption text-ink-3">overall</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {rows.map(([l, v, c]) => (
            <div key={l}>
              <div className="flex justify-between text-body-sm">
                <span className="font-semibold">{l}</span>
                <span className="tabular-nums">{v}%</span>
              </div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-fill-2">
                <div className="meter-fill h-full rounded-full" style={{ width: `${v}%`, background: c }} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <Section title="How they fit together">
        <div className="prose-read">
          <p>{r.elements}</p>
          <p>
            <strong>{a.name}</strong> ({a.element}, {a.modality}, ruled by {a.ruler}) in love: {a.love}
          </p>
          <p>
            <strong>{b.name}</strong> ({b.element}, {b.modality}, ruled by {b.ruler}) in love: {b.love}
          </p>
        </div>
      </Section>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Card>
          <p className="text-micro font-semibold tracking-wide text-mint uppercase">Strengths</p>
          <p className="mt-2 text-body text-ink-2">{r.strengths}</p>
        </Card>
        <Card>
          <p className="text-micro font-semibold tracking-wide text-coral uppercase">Challenges</p>
          <p className="mt-2 text-body text-ink-2">{r.challenges}</p>
        </Card>
        <Card>
          <p className="text-micro font-semibold tracking-wide text-violet uppercase">Tip</p>
          <p className="mt-2 text-body text-ink-2">{r.tip}</p>
        </Card>
      </div>
      <Section title={`More ${a.name} matches`}>
        <div className="flex flex-wrap gap-2">
          {WSIGNS.map((o, j) => (
            <Link key={o.slug} href={`/zodiac-compatibility/${pairSlug(p[0], j)}`} className="rounded-full bg-fill-2 px-3 py-1.5 text-caption font-semibold hover:bg-fill">
              {a.name} + {o.name}
            </Link>
          ))}
        </div>
      </Section>
      <Faq items={faqs} />
      <RelatedTools hrefs={["/zodiac-compatibility", "/synastry-chart", "/kundli-matching", "/venus-sign-calculator"]} />
    </SitePage>
  );
}

/* ------------------------------------------------------------------ */
/* Chinese zodiac animals                                                */
/* ------------------------------------------------------------------ */

export function animalMeta(slug: string): Metadata {
  const i = animalBySlug(slug);
  if (i < 0) return {};
  const a = ANIMALS[i]!;
  return pageMeta({ title: `Year of the ${a.name}: Chinese Zodiac ${a.name} Years, Personality and Love`, description: `Chinese zodiac ${a.name}: personality, strengths, love and career, lucky numbers and colours, best matches and every ${a.name} year with exact dates.`, path: `/chinese-zodiac/${slug}`, absolute: true });
}

export function AnimalBody({ slug }: { slug: string }) {
  const i = animalBySlug(slug);
  if (i < 0) notFound();
  const a = ANIMALS[i]!;
  const years = yearsFor(i);
  const matches = bestMatches(i);
  const faqs = [
    { q: `What years are the ${a.name}?`, a: `${years.filter((y) => y.year >= 1948 && y.year <= 2032).map((y) => y.year).join(", ")}. Check the exact Chinese New Year date if you were born in January or February.` },
    { q: `Who is the ${a.name} compatible with?`, a: `Best matches: ${matches.slice(0, 3).map((m) => ANIMALS[m.b]!.name).join(", ")}. The traditional clash is with the ${ANIMALS[(i + 6) % 12]!.name}.` },
    { q: `What are the ${a.name}'s lucky numbers?`, a: `${a.luckyNumbers.join(" and ")}; lucky colours: ${a.luckyColours.join(", ")}.` },
  ];
  return (
    <SitePage crumbs={[{ name: "Chinese Zodiac", href: "/chinese-zodiac" }, { name: a.name, href: `/chinese-zodiac/${slug}` }]} jsonLd={[faqLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Chinese zodiac", path: "/chinese-zodiac" }, { name: a.name, path: `/chinese-zodiac/${slug}` }])]}>
      <PageIntro eyebrow={`${a.chinese} · ${a.yinYang} · fixed element ${a.fixed}`} title={`Year of the ${a.name}`} art={<WorldIcon name={`animal-${a.slug}`} size={92} />} tone="var(--coral)">
        {a.traits}
      </PageIntro>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-micro font-semibold tracking-wide text-mint uppercase">Strengths</p>
          <p className="mt-2 text-body">{a.strengths.join(", ")}</p>
        </Card>
        <Card>
          <p className="text-micro font-semibold tracking-wide text-coral uppercase">Challenges</p>
          <p className="mt-2 text-body">{a.challenges.join(", ")}</p>
        </Card>
        <Card>
          <p className="text-micro font-semibold tracking-wide text-sun uppercase">Lucky numbers</p>
          <p className="mt-2 text-body">{a.luckyNumbers.join(", ")}</p>
        </Card>
        <Card>
          <p className="text-micro font-semibold tracking-wide text-violet uppercase">Lucky colours</p>
          <p className="mt-2 text-body">{a.luckyColours.join(", ")}</p>
        </Card>
      </div>
      <Section title="Love and career">
        <div className="prose-read">
          <p>
            <strong>Love:</strong> {a.love}
          </p>
          <p>
            <strong>Career:</strong> {a.career}
          </p>
        </div>
      </Section>
      <Section title={`${a.name} compatibility`}>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((m) => (
            <Link key={m.b} href={`/chinese-zodiac/${ANIMALS[m.b]!.slug}`} className="flex items-center gap-3 rounded-[18px] bg-fill p-3 hover:bg-fill-2">
              <WorldIcon name={`animal-${ANIMALS[m.b]!.slug}`} size={40} />
              <span className="min-w-0 flex-1 text-body-sm">
                <span className="block font-semibold">
                  {a.name} + {ANIMALS[m.b]!.name}
                </span>
                <span className="block text-caption text-ink-3">{m.label}</span>
              </span>
              <span className="text-body-sm font-bold tabular-nums">{m.score}%</span>
            </Link>
          ))}
        </div>
      </Section>
      <Section title={`Every ${a.name} year`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-body-sm">
            <thead className="text-caption text-ink-3">
              <tr>
                <th className="py-2 text-start font-semibold">Year</th>
                <th className="py-2 text-start font-semibold">Element</th>
                <th className="py-2 text-start font-semibold">From</th>
                <th className="py-2 text-start font-semibold">To</th>
              </tr>
            </thead>
            <tbody>
              {years.map((y) => (
                <tr key={y.year} className="border-t border-line">
                  <td className="py-2 font-semibold">{y.year}</td>
                  <td className="py-2 capitalize text-ink-2">
                    {y.element} {a.name}
                  </td>
                  <td className="py-2 text-ink-2">{fmt(`${y.start}T12:00:00Z`)}</td>
                  <td className="py-2 text-ink-2">{fmt(`${y.end}T12:00:00Z`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-caption text-ink-3">{Object.values(ELEMENT_TEXT).join(" ")}</p>
      </Section>
      <Section title="All twelve animals">
        <div className="flex flex-wrap gap-2">
          {ANIMALS.map((x) => (
            <Link key={x.slug} href={`/chinese-zodiac/${x.slug}`} aria-current={x.slug === slug ? "page" : undefined} className="inline-flex items-center gap-1.5 rounded-full bg-fill-2 px-3.5 py-1.5 text-body-sm font-semibold hover:bg-fill">
              <WorldIcon name={`animal-${x.slug}`} size={24} /> {x.name}
            </Link>
          ))}
        </div>
      </Section>
      <Faq items={faqs} />
      <RelatedTools hrefs={["/chinese-zodiac", "/zodiac-compatibility", "/life-path-number-calculator", "/lo-shu-grid-calculator"]} />
    </SitePage>
  );
}

