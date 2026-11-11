import { BabyNamesIndexBody, babyNamesIndexMeta } from "@/components/site/guide-bodies";

export const metadata = babyNamesIndexMeta("en");

export default function Page() {
  return <BabyNamesIndexBody lang="en" />;
}
