"use client";

import { computeChart } from "@naksha/engine";
import { useMemo } from "react";
import { useNow } from "@/lib/use-now";
import { SkyDial } from "../charts/charts";

/** The real sidereal sky over New Delhi right now, computed in the browser. */
export function LiveSky() {
  const now = useNow();
  const sky = useMemo(() => {
    if (!now) return null;
    const ist = new Date(now.getTime() + 330 * 60000);
    const pad = (n: number) => String(n).padStart(2, "0");
    const chart = computeChart(
      {
        date: `${ist.getUTCFullYear()}-${pad(ist.getUTCMonth() + 1)}-${pad(ist.getUTCDate())}`,
        time: `${pad(ist.getUTCHours())}:${pad(ist.getUTCMinutes())}:00`,
        timeAccuracy: "exact",
        latitude: 28.6139,
        longitude: 77.209,
        timeZone: "Asia/Kolkata",
      },
      undefined,
      now,
    );
    const label = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(now);
    return { chart, label };
  }, [now]);
  return (
    <figure className="w-full">
      <div className="glass-strong rounded-full p-2">
        {sky ? (
          <SkyDial lagnaLongitude={sky.chart.lagna!.longitude} placements={sky.chart.planets} locale="en" mode="simple" animate className="w-full" title="The sky over New Delhi right now" />
        ) : (
          <div className="aspect-square w-full rounded-full" aria-hidden />
        )}
      </div>
      <figcaption className="mt-4 flex items-center justify-center gap-2 text-caption text-ink-2">
        <span className="size-2 rounded-full bg-mint shadow-[0_0_10px_var(--mint)] motion-safe:animate-pulse" aria-hidden />
        {sky ? `Live: the sidereal sky over New Delhi, ${sky.label} IST` : " "}
      </figcaption>
    </figure>
  );
}
