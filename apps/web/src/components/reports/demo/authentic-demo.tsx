"use client";

/**
 * Before / after for the patri variant. One ReportDoc renders all three;
 * only the variant prop and the serif class change.
 */
import { useState } from "react";
import { ReportDoc } from "@/components/reports/report-doc";
import Link from "next/link";
import type { Report } from "@/lib/reports/build";

export function AuthenticDemo({ report, locked = false }: { report: Report; locked?: boolean }) {
  const [level, setLevel] = useState(1);
  return (
    <>
      <div className="no-print sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-elev/95 px-4 py-3 backdrop-blur">
        <p className="text-body-sm text-ink-2">Marriage report, sample data.</p>
        <div className="flex items-center gap-1 rounded-full bg-fill p-1">
          {[
            { v: 0, label: "Current" },
            { v: 1, label: "Authentic" },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => setLevel(b.v)}
              aria-pressed={level === b.v}
              className={`rounded-full px-4 py-1.5 text-body-sm font-semibold transition-colors ${level === b.v ? "bg-primary text-on-primary" : "text-ink-2 hover:bg-hover hover:text-ink"}`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 py-8">
        <ReportDoc
          report={report}
          unlocked={!locked}
          sample
          variant={level > 0 ? "patri" : "app"}
          cta={
            <Link href="#" className="pro-glow pressable inline-flex h-12 items-center gap-2 rounded-full px-6 text-body font-semibold">
              Unlock my report
            </Link>
          }
        />
      </div>
    </>
  );
}
