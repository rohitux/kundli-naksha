import { readFile } from "node:fs/promises";
import path from "node:path";
import { createPlaceIndex, type PlaceRow } from "@naksha/core/places";
import type { NextRequest } from "next/server";

export type { PlaceResult } from "@naksha/core/places";

let search: ReturnType<typeof createPlaceIndex> | null = null;

async function load() {
  if (search) return search;
  const file = path.join(process.cwd(), "data", "places.json");
  const json = JSON.parse(await readFile(file, "utf8")) as { rows: PlaceRow[] };
  search = createPlaceIndex(json.rows);
  return search;
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const results = (await load())(q);
  return Response.json({ results }, { headers: { "Cache-Control": results.length ? "public, max-age=3600" : "no-store" } });
}
