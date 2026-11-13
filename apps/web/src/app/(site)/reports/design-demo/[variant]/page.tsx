/**
 * Design demo — the same generated report in three manuscript treatments, so
 * the direction can be chosen before anything ships. Not indexed, not linked
 * from the site; delete this route once a direction is picked.
 */
import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Manuscript, type Variant } from "@/components/reports/demo/manuscript";
import { AuthenticDemo } from "@/components/reports/demo/authentic-demo";
import { sampleReport } from "@/lib/reports/sample";
import { REPORTS, type ReportKind } from "@/lib/reports/catalog";

const VARIANTS: Array<{ id: Variant; name: string; line: string }> = [
  { id: "patri", name: "Janam Patri", line: "the full roll — ochre margin bands, head panel, red page furniture" },
  { id: "pothi", name: "Pothi", line: "the Murty book page — two inks, no ornament, maximum restraint" },
  { id: "panchang", name: "Panchang", line: "the almanac register — dense two-colour grids, numbers forward" },
];

export const metadata: Metadata = { title: "Report design demo", robots: { index: false, follow: false } };
export function generateStaticParams() {
  return [{ variant: "patri" }];
}

async function Inner({ params, searchParams }: { params: Promise<{ variant: string }>; searchParams: Promise<{ r?: string; locked?: string }> }) {
  const { variant } = await params;
  const { r, locked } = await searchParams;
  const v = VARIANTS.find((x) => x.id === variant);
  if (!v && variant !== "authentic") notFound();
  const kind = (REPORTS.find((x) => x.kind === r)?.kind ?? "marriage") as ReportKind;
  const report = await sampleReport(kind);
  /* The additive layer on the existing design: a before/after of the real
     component, not a new one. */
  if (!v) return <AuthenticDemo report={report} locked={locked === "1"} />;
  const link = { font: "inherit", fontSize: "0.8rem", textDecoration: "none" } as const;
  return (
    <>
      <nav
        className="no-print"
        style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem 1.25rem", alignItems: "center", padding: "0.75rem 1rem", background: "#14110d", color: "#8e856f", fontFamily: "Georgia, serif" }}
      >
        <span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Direction</span>
        {VARIANTS.map((x) => (
          <Link key={x.id} href={`/reports/design-demo/${x.id}?r=${kind}`} style={{ ...link, color: x.id === v.id ? "#efe6d4" : "#8e856f" }}>
            {x.name}
          </Link>
        ))}
        <span style={{ marginInlineStart: "auto", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Report</span>
        {REPORTS.map((x) => (
          <Link key={x.kind} href={`/reports/design-demo/${v.id}?r=${x.kind}`} style={{ ...link, color: x.kind === kind ? "#efe6d4" : "#8e856f" }}>
            {x.short}
          </Link>
        ))}
      </nav>
      <Manuscript report={report} variant={v.id} />
    </>
  );
}

export default function Page(props: Parameters<typeof Inner>[0]) {
  return (
    <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
      <Inner {...props} />
    </Suspense>
  );
}
