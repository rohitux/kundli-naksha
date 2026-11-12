import { TarotIndexBody, tarotIndexMeta } from "@/components/world/server";

export const metadata = tarotIndexMeta();

export default function Page() {
  return <TarotIndexBody />;
}
