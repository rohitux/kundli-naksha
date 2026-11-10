"use client";

/**
 * Local-first store. Everything lives in IndexedDB on this device; nothing is
 * sent to a server unless the person asks the AI a question (and then only the
 * active profile's calculated chart facts are sent).
 *
 * The shape mirrors the Postgres schema in docs/03-technical-architecture.md so
 * a sync layer can be added behind the same API.
 */
import { createStore, del, get, set } from "idb-keyval";
import { useSyncExternalStore } from "react";
import { type AppState, DEFAULT_SETTINGS, type Profile, type Settings } from "./types";

const KEYS = ["profiles", "activeProfileId", "settings", "conversations", "matches", "uploads", "insights", "learn", "visits"] as const;
type PersistedKey = (typeof KEYS)[number];

const initial: AppState = {
  ready: false,
  profiles: [],
  activeProfileId: null,
  settings: DEFAULT_SETTINGS,
  conversations: [],
  matches: [],
  uploads: [],
  insights: [],
  learn: { completed: [], quizScores: {} },
  visits: [],
};

let state: AppState = initial;
const listeners = new Set<() => void>();
let idb: ReturnType<typeof createStore> | null = null;
let loadStarted = false;

function db() {
  if (!idb) idb = createStore("naksha", "state");
  return idb;
}

export const blobStore = () => createStore("naksha-files", "files");

function emit() {
  for (const l of listeners) l();
}

async function load() {
  if (loadStarted || typeof window === "undefined") return;
  loadStarted = true;
  try {
    const entries = await Promise.all(KEYS.map(async (k) => [k, await get(k, db())] as const));
    const next: AppState = { ...state, ready: true };
    for (const [k, v] of entries) {
      if (v !== undefined) (next as unknown as Record<string, unknown>)[k] = v;
    }
    next.settings = { ...DEFAULT_SETTINGS, ...next.settings };
    state = next;
  } catch {
    // Private mode or storage blocked: run in memory only.
    state = { ...state, ready: true };
  }
  applySideEffects(state.settings);
  emit();
}

function applySideEffects(s: Settings) {
  if (typeof document === "undefined") return;
  try {
    localStorage.setItem("naksha-theme", s.theme);
    localStorage.setItem("naksha-locale", s.locale);
  } catch {}
  document.documentElement.lang = s.locale;
  const dark = s.theme === "dark" || (s.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  const want = dark ? "dark" : "light";
  if (document.documentElement.dataset.theme !== want) {
    document.documentElement.classList.add("theme-switching");
    document.documentElement.dataset.theme = want;
    void document.documentElement.offsetHeight;
    requestAnimationFrame(() => document.documentElement.classList.remove("theme-switching"));
  }
}

function persist(keys: PersistedKey[]) {
  for (const k of keys) {
    void set(k, state[k], db()).catch(() => {});
  }
}

export const store = {
  get: () => state,
  subscribe(listener: () => void) {
    listeners.add(listener);
    void load();
    return () => listeners.delete(listener);
  },
  update(patch: Partial<Omit<AppState, "ready">>) {
    state = { ...state, ...patch };
    persist(Object.keys(patch) as PersistedKey[]);
    if (patch.settings) applySideEffects(state.settings);
    emit();
  },
  setSettings(patch: Partial<Settings>) {
    store.update({ settings: { ...state.settings, ...patch } });
  },
  upsertProfile(p: Profile) {
    const exists = state.profiles.some((x) => x.id === p.id);
    const profiles = exists ? state.profiles.map((x) => (x.id === p.id ? p : x)) : [...state.profiles, p];
    store.update({ profiles, activeProfileId: state.activeProfileId ?? p.id });
  },
  markVisit(date: string) {
    if (state.visits.includes(date)) return;
    store.update({ visits: [...state.visits, date].slice(-120) });
  },
  removeProfile(id: string) {
    const profiles = state.profiles.filter((p) => p.id !== id);
    store.update({
      profiles,
      activeProfileId: state.activeProfileId === id ? (profiles[0]?.id ?? null) : state.activeProfileId,
      conversations: state.conversations.filter((c) => c.profileId !== id),
      matches: state.matches.filter((m) => m.brideId !== id && m.groomId !== id),
      insights: state.insights.filter((i) => i.profileId !== id),
    });
  },
  async clearAll() {
    for (const k of KEYS) await del(k, db()).catch(() => {});
    try {
      const files = blobStore();
      const { clear } = await import("idb-keyval");
      await clear(files);
    } catch {}
    state = { ...initial, ready: true };
    applySideEffects(state.settings);
    emit();
  },
};

const serverSnapshot = initial;

export function useAppState<T>(selector: (s: AppState) => T): T {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(state),
    () => selector(serverSnapshot),
  );
}

export function useActiveProfile(): Profile | null {
  return useAppState((s) => s.profiles.find((p) => p.id === s.activeProfileId) ?? s.profiles[0] ?? null);
}

export function useSettings(): Settings {
  return useAppState((s) => s.settings);
}

export const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
