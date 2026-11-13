/**
 * The interpretation tables, by language. build.ts picks one with the report's
 * locale; the two modules export the same names in the same order, so the
 * engine code never branches on language.
 */
import type { Locale } from "@naksha/core/types";
import * as EN from "./text";
import * as HI from "./text.hi";

export type Interp = typeof EN;

export const interp = (locale: Locale | "en" | "hi"): Interp => (locale === "hi" ? (HI as unknown as Interp) : EN);
