import Link from "next/link";
import { CITIES } from "@/lib/site/cities";

/** Links to every city's page for a daily tool (Panchang, Rahu Kaal, Choghadiya). */
export function CityGrid({ base, label, lang = "en" }: { base: string; label: string; lang?: "en" | "hi" }) {
  return (
    <section className="mt-12">
      <h2 className="text-title-2">{lang === "hi" ? `अन्य शहरों का ${label}` : `${label} for other cities`}</h2>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3 lg:grid-cols-5">
        {CITIES.map((c) => (
          <li key={c.slug}>
            <Link href={`${base}/${c.slug}`} className="text-body-sm text-ink-2 hover:text-ink">
              {lang === "hi" && c.hi ? c.hi : c.name}
              {c.hi ? <span className="text-ink-3"> · {lang === "hi" ? c.name : c.hi}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
