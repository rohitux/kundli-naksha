import { Suspense } from "react";
import { PageFallback } from "@/components/site/site-chrome";
import { PanchangIndexBody, panchangIndexMeta } from "@/components/site/bodies";

export const metadata = panchangIndexMeta("hi");

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <PanchangIndexBody lang={"hi"} />
    </Suspense>
  );
}
