import { limitParams } from "@/lib/prerender";
import type { Metadata } from "next";
import { Suspense } from "react";
import { RashiBody, rashiMeta } from "@/components/site/guide-bodies";
import { PageFallback, SIGN_SLUGS } from "@/components/site/site-chrome";

type Props = { params: Promise<{ sign: string }> };

export function generateStaticParams() {
  return limitParams(SIGN_SLUGS.map((sign) => ({ sign })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return rashiMeta((await params).sign, "hi");
}

async function PageInner({ params }: Props) {
  const { sign } = await params;
  return <RashiBody sign={sign} lang="hi" />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
