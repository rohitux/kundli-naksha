import { Suspense } from "react";
import type { Metadata } from "next";
import { ReportLanding, REPORT_SLUGS, reportMeta } from "@/components/reports/store";
import { PageFallback } from "@/components/site/site-chrome";
import { limitParams } from "@/lib/prerender";

export function generateStaticParams() {
  return limitParams(REPORT_SLUGS.map((slug) => ({ slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return reportMeta(slug);
}

async function PageInner({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ReportLanding slug={slug} />;
}

export default function Page(props: Parameters<typeof PageInner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
