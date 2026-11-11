import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryPage, categoryMeta } from "@/components/blog/blog-pages";
import { PageFallback } from "@/components/site/site-chrome";
import { CATEGORIES } from "@/lib/blog";
import { limitParams } from "@/lib/prerender";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return limitParams(CATEGORIES.map((c) => ({ category: c.id })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return categoryMeta((await params).category);
}

async function PageInner({ params }: Props) {
  return <CategoryPage id={(await params).category} />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageInner {...props} />
    </Suspense>
  );
}
