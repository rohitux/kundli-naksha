import { Suspense } from "react";
import { GocharBody, gocharMeta } from "@/components/site/gochar-body";
import { PageFallback } from "@/components/site/site-chrome";

export const metadata = gocharMeta("hi");

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <GocharBody lang="hi" />
    </Suspense>
  );
}
