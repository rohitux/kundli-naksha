import { limitParams } from "@/lib/prerender";
import { PageFallback } from "@/components/site/site-chrome";
import { Suspense } from "react";
import type { Metadata } from "next";
import { RashifalSignBody, rashifalSignMeta } from "@/components/site/bodies";
import { SIGN_SLUGS } from "@/components/site/site-chrome";

export function generateStaticParams() {
  return limitParams(SIGN_SLUGS.map((sign) => ({ sign })));
}

export async function generateMetadata({ params }: { params: Promise<{ sign: string }> }): Promise<Metadata> {
  const { sign } = await params;
  return rashifalSignMeta(sign, "en");
}

async function PageInner({ params }: { params: Promise<{ sign: string }> }) {
  const { sign } = await params;
  return <RashifalSignBody sign={sign} lang={"en"} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
