import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticlePage, articleMeta } from "@/components/blog/blog-pages";
import { PageFallback } from "@/components/site/site-chrome";
import { liveArticlesAtBuild } from "@/lib/blog";
import { limitParams } from "@/lib/prerender";

type Props = { params: Promise<{ slug: string }> };

// Amplify caps the build output: build a few articles ahead, the rest render on first visit and are cached.
export async function generateStaticParams() {
  return limitParams(liveArticlesAtBuild().map((a) => ({ slug: a.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return articleMeta((await params).slug);
}

async function PageInner({ params }: Props) {
  return <ArticlePage slug={(await params).slug} />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
