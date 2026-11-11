"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type Item = { slug: string; title: string; description: string; category: string; keywords: string };

/** Instant search over article titles, descriptions and keywords. The full list stays crawlable below. */
export function BlogSearch({ items }: { items: Item[] }) {
  const [q, setQ] = useState("");
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    const words = t.split(/\s+/);
    return items.filter((a) => words.every((w) => `${a.title} ${a.description} ${a.keywords} ${a.category}`.toLowerCase().includes(w))).slice(0, 8);
  }, [q, items]);
  return (
    <div className="relative mt-7 max-w-xl">
      <label className="surface flex h-14 items-center gap-3 rounded-full px-5 focus-within:ring-2 focus-within:ring-violet/50">
        <Search className="size-5 text-ink-3" aria-hidden />
        <span className="sr-only">Search articles</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: Nadi dosha, 7th house, Saturn Mahadasha…" className="h-full w-full bg-transparent text-body outline-none placeholder:text-ink-3" />
      </label>
      {q.trim().length >= 2 ? (
        <div className="surface absolute inset-x-0 top-16 z-20 overflow-hidden rounded-[24px] p-2 shadow-xl" role="listbox" aria-label="Search results">
          {hits.length ? (
            hits.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="block rounded-[16px] px-4 py-3 hover:bg-fill">
                <span className="block text-body font-semibold">{a.title}</span>
                <span className="mt-0.5 line-clamp-1 block text-body-sm text-ink-3">{a.description}</span>
              </Link>
            ))
          ) : (
            <p className="px-4 py-3 text-body-sm text-ink-3">No articles match yet. Try a planet, house or dosha name.</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
