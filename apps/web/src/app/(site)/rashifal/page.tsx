import { Suspense } from "react";
import { PageFallback } from "@/components/site/site-chrome";
import { RashifalIndexBody, rashifalIndexMeta } from "@/components/site/bodies";

export const metadata = rashifalIndexMeta("en");

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <RashifalIndexBody lang={"en"} />
    </Suspense>
  );
}
