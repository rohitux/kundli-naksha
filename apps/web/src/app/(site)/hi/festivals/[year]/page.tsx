import { limitParams } from "@/lib/prerender";
import { PageFallback } from "@/components/site/site-chrome";
import { Suspense } from "react";
import type { Metadata } from "next";
import { FestivalYearBody, festivalYearMeta } from "@/components/site/bodies";
import { FESTIVAL_YEARS } from "@/lib/site/festivals";

export function generateStaticParams() {
  return limitParams(FESTIVAL_YEARS.map((y) => ({ year: String(y) })));
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const { year } = await params;
  return festivalYearMeta(year, "hi");
}

async function PageInner({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return <FestivalYearBody year={year} lang={"hi"} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
