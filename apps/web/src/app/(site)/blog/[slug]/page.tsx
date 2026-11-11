import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticlePage, articleMeta } from "@/components/blog/blog-pages";
import { PageFallback } from "@/components/site/site-chrome";
import { liveArticles } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

// Every live article is built ahead (they are small); scheduled ones render on their first visit.
export async function generateStaticParams() {
  return (await liveArticles()).map((a) => ({ slug: a.slug }));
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
