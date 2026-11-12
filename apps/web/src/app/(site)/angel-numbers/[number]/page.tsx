import { Suspense } from "react";
import type { Metadata } from "next";
import { PageFallback } from "@/components/site/site-chrome";
import { AngelBody, angelMeta } from "@/components/world/server";
import { limitParams } from "@/lib/prerender";
import { WORLD_SLUGS } from "@/lib/world/slugs";

export function generateStaticParams() {
  return limitParams(WORLD_SLUGS.angel.map((number) => ({ number })));
}

export async function generateMetadata({ params }: { params: Promise<{ number: string }> }): Promise<Metadata> {
  const { number } = await params;
  return angelMeta(number);
}

async function PageInner({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return <AngelBody slug={number} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
