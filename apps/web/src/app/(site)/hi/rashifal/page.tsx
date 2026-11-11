import { RashifalIndexBody, rashifalIndexMeta } from "@/components/site/bodies";

export const metadata = rashifalIndexMeta("hi");

export default function Page() {
  return <RashifalIndexBody lang={"hi"} />;
}
