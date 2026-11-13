/** The paid report's sample, in Hindi. The interpretation is still English;
 *  the document's own chrome, the chart and the dates are Hindi. */
import { Suspense } from "react";
import type { Metadata } from "next";
import { REPORT_SLUGS, ReportSamplePage } from "@/components/reports/store";
import { PageFallback } from "@/components/site/site-chrome";
import { reportBySlug } from "@/lib/reports/catalog";
import { pageMeta } from "@/lib/site/seo";
import { limitParams } from "@/lib/prerender";

export function generateStaticParams() {
  return limitParams(REPORT_SLUGS.map((slug) => ({ slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = reportBySlug(slug);
  if (!r) return {};
  return pageMeta({
    title: `${r.shortHi} का नमूना: ख़रीदने से पहले हर पन्ना देखें`,
    description: `${r.shortHi} की पूरी नमूना रिपोर्ट — जन्म कुंडली, दशा और हर अध्याय, एक काल्पनिक जन्म विवरण पर। ख़रीदने से पहले पूरा पढ़ें।`,
    path: `/hi/reports/${r.slug}/sample`,
    absolute: true,
    languages: { en: `/reports/${r.slug}/sample`, hi: `/hi/reports/${r.slug}/sample` },
    locale: "hi_IN",
  });
}

async function Inner({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ReportSamplePage slug={slug} locale="hi" />;
}

export default function Page(props: Parameters<typeof Inner>[0]) {
  return (
    <Suspense fallback={<PageFallback />}>
      <Inner {...props} />
    </Suspense>
  );
}
