import { Suspense } from "react";
import type { Metadata } from "next";
import { PageFallback } from "@/components/site/site-chrome";
import { DreamBody, dreamMeta } from "@/components/world/server";
import { limitParams } from "@/lib/prerender";
import { WORLD_SLUGS } from "@/lib/world/slugs";

export function generateStaticParams() {
  return limitParams(WORLD_SLUGS.dream.map((symbol) => ({ symbol })));
}

export async function generateMetadata({ params }: { params: Promise<{ symbol: string }> }): Promise<Metadata> {
  const { symbol } = await params;
  return dreamMeta(symbol);
}

async function PageInner({ params }: { params: Promise<{ symbol: string }> }) {
  const { symbol } = await params;
  return <DreamBody slug={symbol} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
