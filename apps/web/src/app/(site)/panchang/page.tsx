import { PanchangIndexBody, panchangIndexMeta } from "@/components/site/bodies";

export const metadata = panchangIndexMeta("en");

export default function Page() {
  return <PanchangIndexBody lang={"en"} />;
}
