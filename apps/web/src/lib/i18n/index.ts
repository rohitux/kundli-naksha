"use client";

import { type MessageKey, translate } from "@naksha/core/i18n";
import { useCallback } from "react";
import { useAppState } from "../store";

export { LOCALES, type MessageKey, type Messages, translate } from "@naksha/core/i18n";

export function useT() {
  const locale = useAppState((s) => s.settings.locale);
  const t = useCallback((key: MessageKey, vars?: Record<string, string | number>) => translate(locale, key, vars), [locale]);
  return { t, locale };
}
