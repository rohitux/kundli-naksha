import { limitParams } from "@/lib/prerender";
import type { Metadata } from "next";
import { Suspense } from "react";
import { GrahaBody, grahaMeta } from "@/components/site/guide-bodies";
import { PageFallback } from "@/components/site/site-chrome";
import { PLANET_SLUGS } from "@/lib/site/guides";

type Props = { params: Promise<{ planet: string }> };

export function generateStaticParams() {
  return limitParams(PLANET_SLUGS.map((planet) => ({ planet })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return grahaMeta((await params).planet, "hi");
}

async function PageInner({ params }: Props) {
  const { planet } = await params;
  return <GrahaBody planet={planet} lang="hi" />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
