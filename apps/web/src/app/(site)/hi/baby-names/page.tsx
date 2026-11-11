import { BabyNamesIndexBody, babyNamesIndexMeta } from "@/components/site/guide-bodies";

export const metadata = babyNamesIndexMeta("hi");

export default function Page() {
  return <BabyNamesIndexBody lang="hi" />;
}
