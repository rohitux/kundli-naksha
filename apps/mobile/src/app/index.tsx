import { Redirect } from "expo-router";
import { useAppState } from "@/lib/store";

export default function Entry() {
  const hasProfile = useAppState((s) => s.profiles.length > 0);
  return <Redirect href={hasProfile ? "/today" : "/start"} />;
}
