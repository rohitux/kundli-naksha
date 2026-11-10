import { Suspense } from "react";
import { PageSkeleton } from "@/components/shell/page-states";
import { KundliView } from "./kundli-view";

export const metadata = { title: "Kundli" };

export default function KundliPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <KundliView />
    </Suspense>
  );
}
