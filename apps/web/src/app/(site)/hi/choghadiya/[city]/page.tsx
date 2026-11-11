import { limitParams } from "@/lib/prerender";
import { PageFallback } from "@/components/site/site-chrome";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ChoghadiyaBody, choghadiyaMeta } from "@/components/site/bodies";
import { CITIES } from "@/lib/site/cities";

export function generateStaticParams() {
  return limitParams(CITIES.map((c) => ({ city: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  return choghadiyaMeta(city, "hi");
}

async function PageInner({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  return <ChoghadiyaBody slug={city} lang={"hi"} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
