import { limitParams } from "@/lib/prerender";
import type { Metadata } from "next";
import { Suspense } from "react";
import { NakshatraBody, nakshatraMeta } from "@/components/site/guide-bodies";
import { PageFallback } from "@/components/site/site-chrome";
import { NAK_SLUGS } from "@/lib/site/guides";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return limitParams(NAK_SLUGS.map((slug) => ({ slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return nakshatraMeta((await params).slug, "en");
}

async function PageInner({ params }: Props) {
  const { slug } = await params;
  return <NakshatraBody slug={slug} lang="en" />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
