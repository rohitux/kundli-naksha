import { Suspense } from "react";
import { PageSkeleton } from "@/components/shell/page-states";
import { ProfilesView } from "./profiles-view";

export const metadata = { title: "Profiles" };

export default function ProfilesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProfilesView />
    </Suspense>
  );
}
