import { Suspense } from "react";
import { BlogIndex, blogIndexMeta } from "@/components/blog/blog-pages";
import { PageFallback } from "@/components/site/site-chrome";

export const metadata = blogIndexMeta;

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <BlogIndex />
    </Suspense>
  );
}
