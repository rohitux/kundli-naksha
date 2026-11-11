import { YearlyIndexBody, yearlyIndexMeta } from "@/components/site/yearly-view";

export const metadata = yearlyIndexMeta("en");

export default function Page() {
  return <YearlyIndexBody lang="en" />;
}
