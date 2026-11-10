import { Suspense } from "react";
import { PageSkeleton } from "@/components/shell/page-states";
import { AskView } from "./ask-view";

export const metadata = { title: "Ask about your Kundli" };

export default function AskPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AskView />
    </Suspense>
  );
}
