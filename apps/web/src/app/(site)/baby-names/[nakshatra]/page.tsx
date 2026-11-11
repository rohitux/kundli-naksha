import { limitParams } from "@/lib/prerender";
import type { Metadata } from "next";
import { Suspense } from "react";
import { BabyNamesBody, babyNamesMeta } from "@/components/site/guide-bodies";
import { PageFallback } from "@/components/site/site-chrome";
import { NAK_SLUGS } from "@/lib/site/guides";

type Props = { params: Promise<{ nakshatra: string }> };

export function generateStaticParams() {
  return limitParams(NAK_SLUGS.map((nakshatra) => ({ nakshatra })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return babyNamesMeta((await params).nakshatra, "en");
}

async function PageInner({ params }: Props) {
  const { nakshatra } = await params;
  return <BabyNamesBody slug={nakshatra} lang="en" />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
