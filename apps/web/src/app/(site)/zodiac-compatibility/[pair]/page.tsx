import { Suspense } from "react";
import type { Metadata } from "next";
import { PageFallback } from "@/components/site/site-chrome";
import { PairBody, pairMeta } from "@/components/world/server";
import { limitParams } from "@/lib/prerender";
import { WORLD_SLUGS } from "@/lib/world/slugs";

export function generateStaticParams() {
  return limitParams(WORLD_SLUGS.pair.map((pair) => ({ pair })));
}

export async function generateMetadata({ params }: { params: Promise<{ pair: string }> }): Promise<Metadata> {
  const { pair } = await params;
  return pairMeta(pair);
}

async function PageInner({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  return <PairBody slug={pair} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
