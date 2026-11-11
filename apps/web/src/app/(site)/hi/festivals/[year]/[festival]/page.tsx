import { limitParams } from "@/lib/prerender";
import { PageFallback } from "@/components/site/site-chrome";
import { Suspense } from "react";
import type { Metadata } from "next";
import { FestivalDetailBody, festivalDetailMeta } from "@/components/site/bodies";
import { FESTIVAL_YEARS, majorFestivalIds } from "@/lib/site/festivals";

export function generateStaticParams() {
  return limitParams(FESTIVAL_YEARS.flatMap((y) => majorFestivalIds(y).map((festival) => ({ year: String(y), festival }))));
}

export async function generateMetadata({ params }: { params: Promise<{ year: string; festival: string }> }): Promise<Metadata> {
  const { year, festival } = await params;
  return festivalDetailMeta(year, festival, "hi");
}

async function PageInner({ params }: { params: Promise<{ year: string; festival: string }> }) {
  const { year, festival } = await params;
  return <FestivalDetailBody year={year} festival={festival} lang={"hi"} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
