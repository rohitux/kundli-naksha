import { limitParams } from "@/lib/prerender";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PageFallback, SIGN_SLUGS } from "@/components/site/site-chrome";
import { YearlySignBody, yearlySignMeta } from "@/components/site/yearly-view";

export function generateStaticParams() {
  return limitParams(SIGN_SLUGS.map((sign) => ({ sign })));
}

export async function generateMetadata({ params }: { params: Promise<{ sign: string }> }): Promise<Metadata> {
  const { sign } = await params;
  return yearlySignMeta(sign, "hi");
}

async function PageInner({ params }: { params: Promise<{ sign: string }> }) {
  const { sign } = await params;
  return <YearlySignBody sign={sign} lang="hi" />;
}

export default function Page(props: { params: Promise<{ sign: string }> }) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
