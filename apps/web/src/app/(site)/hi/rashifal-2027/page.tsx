import { YearlyIndexBody, yearlyIndexMeta } from "@/components/site/yearly-view";

export const metadata = yearlyIndexMeta("hi");

export default function Page() {
  return <YearlyIndexBody lang="hi" />;
}
