"use client";

import { useCallback } from "react";
import { useAppState } from "../store";
import type { Locale } from "../types";
import en, { type Messages } from "./en";
import hi from "./hi";

export const LOCALES: Array<{ code: Locale; native: string; english: string; ready: boolean }> = [
  { code: "en", native: "English", english: "English", ready: true },
  { code: "hi", native: "हिन्दी", english: "Hindi", ready: true },
  { code: "bn", native: "বাংলা", english: "Bengali", ready: false },
  { code: "mr", native: "मराठी", english: "Marathi", ready: false },
  { code: "gu", native: "ગુજરાતી", english: "Gujarati", ready: false },
  { code: "ta", native: "தமிழ்", english: "Tamil", ready: false },
  { code: "te", native: "తెలుగు", english: "Telugu", ready: false },
  { code: "kn", native: "ಕನ್ನಡ", english: "Kannada", ready: false },
  { code: "ml", native: "മലയാളം", english: "Malayalam", ready: false },
  { code: "pa", native: "ਪੰਜਾਬੀ", english: "Punjabi", ready: false },
];

const dictionaries: Partial<Record<Locale, unknown>> = { en, hi };

type Join<K, P> = K extends string ? (P extends string ? `${K}.${P}` : never) : never;
type Paths<T> = T extends string ? never : { [K in keyof T]: T[K] extends string ? K : Join<K, Paths<T[K]>> }[keyof T];
export type MessageKey = Paths<Messages>;

function lookup(dict: unknown, path: string): string | undefined {
  let cur: unknown = dict;
  for (const part of path.split(".")) {
    if (cur && typeof cur === "object" && part in (cur as Record<string, unknown>)) cur = (cur as Record<string, unknown>)[part];
    else return undefined;
  }
  return typeof cur === "string" ? cur : undefined;
}

export function translate(locale: Locale, key: MessageKey, vars?: Record<string, string | number>): string {
  let s = lookup(dictionaries[locale], key) ?? lookup(en, key) ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export function useT() {
  const locale = useAppState((s) => s.settings.locale);
  const t = useCallback((key: MessageKey, vars?: Record<string, string | number>) => translate(locale, key, vars), [locale]);
  return { t, locale };
}
