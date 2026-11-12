"use client";

import { HD_CHANNELS, type HdCenter, humanDesign } from "@naksha/engine";
import { useMemo, useState } from "react";
import { cx } from "@/components/ui/primitives";
import { HD_AUTHORITY, HD_CENTER_INFO, HD_PROFILE, HD_TYPE } from "@/lib/world/hd";
import { type Birth, BirthInput, birthReady, birthUtc, EMPTY_BIRTH, Eyebrow, Headline, ShareButton, StatTile, useStamp, WaitingOrb, WPanel } from "./kit";
import { WorldIcon } from "./world-icon";

/** Center shapes and anchor points on a 300 × 470 bodygraph. */
const SHAPE: Record<HdCenter, { d: string; at: [number, number]; tone: string }> = {
  head: { d: "M150 14 L184 66 L116 66 Z", at: [150, 50], tone: "#f5c451" },
  ajna: { d: "M116 82 L184 82 L150 134 Z", at: [150, 98], tone: "#5fd38d" },
  throat: { d: "M126 150 H174 V198 H126 Z", at: [150, 174], tone: "#c08a52" },
  g: { d: "M150 214 L184 248 L150 282 L116 248 Z", at: [150, 248], tone: "#f5c451" },
  heart: { d: "M196 262 L230 254 L220 290 Z", at: [215, 268], tone: "#e5484d" },
  sacral: { d: "M126 306 H174 V354 H126 Z", at: [150, 330], tone: "#e5484d" },
  "solar-plexus": { d: "M274 300 L274 360 L222 330 Z", at: [256, 330], tone: "#c08a52" },
  spleen: { d: "M26 300 L26 360 L78 330 Z", at: [44, 330], tone: "#c08a52" },
  root: { d: "M126 404 H174 V452 H126 Z", at: [150, 428], tone: "#c08a52" },
};

function Bodygraph({ defined, channels }: { defined: HdCenter[]; channels: Array<[number, number]> }) {
  const on = new Set(channels.map(([a, b]) => `${a}-${b}`));
  // Spread parallel channels between the same two centers.
  const seen = new Map<string, number>();
  return (
    <svg viewBox="0 0 300 470" className="mx-auto w-full max-w-[300px]" role="img" aria-label="Human Design bodygraph">
      {HD_CHANNELS.map(([a, b, ca, cb]) => {
        const pair = [ca, cb].sort().join();
        const k = seen.get(pair) ?? 0;
        seen.set(pair, k + 1);
        const [x1, y1] = SHAPE[ca].at;
        const [x2, y2] = SHAPE[cb].at;
        const len = Math.hypot(x2 - x1, y2 - y1) || 1;
        const off = (k - 1) * 7;
        const nx = (-(y2 - y1) / len) * off;
        const ny = ((x2 - x1) / len) * off;
        const active = on.has(`${a}-${b}`);
        return <line key={`${a}-${b}`} x1={x1 + nx} y1={y1 + ny} x2={x2 + nx} y2={y2 + ny} className={cx("hd-channel", active && "is-on")} strokeWidth={active ? 5 : 3} strokeLinecap="round" />;
      })}
      {(Object.keys(SHAPE) as HdCenter[]).map((c, i) => {
        const d = defined.includes(c);
        return <path key={c} d={SHAPE[c].d} className={cx("hd-center", d && "is-on")} style={{ ["--c" as string]: SHAPE[c].tone, animationDelay: `${i * 70}ms` }} strokeLinejoin="round" />;
      })}
    </svg>
  );
}

export function HumanDesignTool() {
  const [b, setB] = useState<Birth>(EMPTY_BIRTH);
  const ok = birthReady(b, { place: true, time: true }) && b.timeKnown;
  const hd = useMemo(() => (ok ? humanDesign(birthUtc(b)) : null), [b, ok]);
  useStamp("/human-design-chart", !!hd);
  const t = hd ? HD_TYPE[hd.type] : null;
  return (
    <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <WPanel>
        <BirthInput value={b} onChange={setB} timeHint="Human Design needs your birth time; even an hour can change the chart." />
        {!b.timeKnown ? <p className="mt-3 text-body-sm text-sun">A Human Design chart can&apos;t be calculated without a birth time.</p> : null}
      </WPanel>
      <div aria-live="polite">
        {hd && t ? (
          <div className="flex flex-col gap-4">
            <Headline icon={<WorldIcon name="hd" size={52} />} tone={t.tone} label="Your type" action={<ShareButton text={`I'm a ${t.name} (${hd.profile}) in Human Design.`} />}>
              You are a <strong>{t.name}</strong> ({t.share} of people), profile <strong>{hd.profile}</strong>, with <strong>{HD_AUTHORITY[hd.authority].name}</strong> authority.
            </Headline>
            <div className="grid gap-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <WPanel className="rise-in">
                <Bodygraph defined={hd.definedCenters} channels={hd.channels} />
                <p className="mt-2 text-center text-caption text-ink-3">Coloured centers are defined; white centers are open.</p>
              </WPanel>
              <div className="flex flex-col gap-3">
                <WPanel tone={t.tone}>
                  <Eyebrow>{t.name}</Eyebrow>
                  <p className="mt-2 text-body-sm text-ink-2">{t.body}</p>
                </WPanel>
                <div className="grid grid-cols-2 gap-3">
                  <StatTile label="Strategy" value={<span className="text-body">{t.strategy}</span>} />
                  <StatTile label="Signature" value={<span className="text-body">{t.signature}</span>} tone="var(--mint)" />
                  <StatTile label="Not-self theme" value={<span className="text-body">{t.notSelf}</span>} tone="var(--coral)" />
                  <StatTile label="Definition" value={<span className="text-body capitalize">{hd.definition.replace("-", " ")}</span>} />
                </div>
              </div>
            </div>
            <WPanel>
              <Eyebrow>Authority · {HD_AUTHORITY[hd.authority].name}</Eyebrow>
              <p className="mt-2 text-body text-ink-2">{HD_AUTHORITY[hd.authority].body}</p>
              <Eyebrow>
                <span className="mt-5 block">Profile {hd.profile}</span>
              </Eyebrow>
              <p className="mt-2 text-body text-ink-2">{HD_PROFILE[hd.profile] ?? "A rare profile combination."}</p>
            </WPanel>
            <WPanel>
              <Eyebrow>Defined centers</Eyebrow>
              <div className="mt-2 flex flex-wrap gap-2">
                {hd.definedCenters.length ? (
                  hd.definedCenters.map((c) => (
                    <span key={c} className="inline-flex h-9 items-center rounded-full px-3.5 text-body-sm font-semibold" style={{ background: `color-mix(in oklab, ${SHAPE[c].tone} 20%, transparent)` }} title={HD_CENTER_INFO[c].theme}>
                      {HD_CENTER_INFO[c].name}
                    </span>
                  ))
                ) : (
                  <span className="text-body-sm text-ink-2">None: all nine centers are open.</span>
                )}
              </div>
              <Eyebrow>
                <span className="mt-5 block">Channels</span>
              </Eyebrow>
              <p className="mt-2 text-body-sm text-ink-2">{hd.channels.length ? hd.channels.map(([a, b2]) => `${a}–${b2}`).join(" · ") : "No complete channels."}</p>
              <Eyebrow>
                <span className="mt-5 block">Incarnation cross gates</span>
              </Eyebrow>
              <p className="mt-2 text-body-sm text-ink-2">
                {hd.crossGates[0]}/{hd.crossGates[1]} | {hd.crossGates[2]}/{hd.crossGates[3]} (personality Sun/Earth | design Sun/Earth)
              </p>
            </WPanel>
            <details className="surface rounded-[22px] px-5 py-3">
              <summary className="cursor-pointer text-body-sm font-semibold">All 26 activations</summary>
              <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 pb-2 text-body-sm">
                <p className="font-semibold text-rose">Design (red)</p>
                <p className="font-semibold">Personality (black)</p>
                {hd.activations
                  .filter((x) => x.side === "design")
                  .map((d, i) => {
                    const p = hd.activations.filter((x) => x.side === "personality")[i]!;
                    return [
                      <p key={`d${i}`} className="text-ink-2 capitalize">
                        {d.body.replace("-", " ")} {d.gate}.{d.line}
                      </p>,
                      <p key={`p${i}`} className="text-ink-2 capitalize">
                        {p.body.replace("-", " ")} {p.gate}.{p.line}
                      </p>,
                    ];
                  })}
              </div>
            </details>
          </div>
        ) : (
          <WaitingOrb icon="hd" title="Your bodygraph appears here" body="Enter your birth date, exact time and place." />
        )}
      </div>
    </div>
  );
}
