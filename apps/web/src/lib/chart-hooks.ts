"use client";

import {
  type Chart,
  type ChartConfig,
  chartCacheKey,
  computeChart,
  computeYogas,
  currentDasha,
  DEFAULT_CONFIG,
  kaalSarp,
  mangalDosha,
  vimshottari,
} from "@naksha/engine";
import { useMemo } from "react";
import type { Profile, Settings } from "./types";

const chartCache = new Map<string, Chart>();

export function configFromSettings(s: Pick<Settings, "ayanamsha" | "node">): ChartConfig {
  return { ...DEFAULT_CONFIG, ayanamsha: s.ayanamsha, node: s.node };
}

/** Deterministic and cached by the full calculation configuration. */
export function getChart(profile: Profile, settings: Pick<Settings, "ayanamsha" | "node">): Chart {
  const config = configFromSettings(settings);
  const key = chartCacheKey(profile.birth, config);
  let c = chartCache.get(key);
  if (!c) {
    c = computeChart(profile.birth, config);
    chartCache.set(key, c);
  }
  return c;
}

export function useChart(profile: Profile | null, settings: Pick<Settings, "ayanamsha" | "node">): { chart: Chart | null; error: string | null } {
  return useMemo(() => {
    if (!profile) return { chart: null, error: null };
    try {
      return { chart: getChart(profile, settings), error: null };
    } catch (e) {
      return { chart: null, error: e instanceof Error ? e.message : "This chart could not be calculated." };
    }
  }, [profile, settings.ayanamsha, settings.node]); // eslint-disable-line react-hooks/exhaustive-deps
}

export function useDashas(chart: Chart | null) {
  return useMemo(() => {
    if (!chart) return null;
    const moon = chart.planets.find((p) => p.id === "moon")!;
    return vimshottari(moon.longitude, new Date(chart.utc), chart.config.dashaYearDays, 3);
  }, [chart]);
}

export function useCurrentDasha(chart: Chart | null, at: Date | null) {
  const dashas = useDashas(chart);
  return useMemo(() => (dashas && at ? currentDasha(dashas, at) : null), [dashas, at]);
}

export function useYogas(chart: Chart | null) {
  return useMemo(() => (chart ? computeYogas(chart) : []), [chart]);
}

export function useDoshas(chart: Chart | null) {
  return useMemo(() => (chart ? { mangal: mangalDosha(chart), kaalSarp: kaalSarp(chart) } : null), [chart]);
}
