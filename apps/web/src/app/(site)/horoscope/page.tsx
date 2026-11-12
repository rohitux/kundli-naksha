import { Suspense } from "react";
import { PageFallback } from "@/components/site/site-chrome";
import { HoroscopeIndexBody, horoscopeIndexMeta } from "@/components/world/server";

export const metadata = horoscopeIndexMeta();

export default function Page() {
  return (
    <Suspense fallback={<PageFallback />}>
      <HoroscopeIndexBody />
    </Suspense>
  );
}
