"use client";

import { useMemo, useSyncExternalStore } from "react";

/**
 * Current time as an external store: null during server prerender and
 * hydration, then the real time, refreshed every minute.
 */
let current = 0;
let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!timer) {
    timer = setInterval(() => {
      current = Date.now();
      for (const l of listeners) l();
    }, 60000);
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

const getSnapshot = () => {
  if (!current) current = Date.now();
  return current;
};
const getServerSnapshot = () => 0;

export function useNow(): Date | null {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => (snap ? new Date(snap) : null), [snap]);
}
