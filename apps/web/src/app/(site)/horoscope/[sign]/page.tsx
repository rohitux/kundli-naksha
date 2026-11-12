import { Suspense } from "react";
import type { Metadata } from "next";
import { PageFallback } from "@/components/site/site-chrome";
import { HoroscopeSignBody, horoscopeSignMeta } from "@/components/world/server";
import { limitParams } from "@/lib/prerender";
import { WORLD_SLUGS } from "@/lib/world/slugs";

export function generateStaticParams() {
  return limitParams(WORLD_SLUGS.horoscope.map((sign) => ({ sign })));
}

export async function generateMetadata({ params }: { params: Promise<{ sign: string }> }): Promise<Metadata> {
  const { sign } = await params;
  return await horoscopeSignMeta(sign);
}

async function PageInner({ params }: { params: Promise<{ sign: string }> }) {
  const { sign } = await params;
  return <HoroscopeSignBody slug={sign} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
