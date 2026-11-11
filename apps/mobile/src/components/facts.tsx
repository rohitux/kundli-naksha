import { View } from "react-native";
import { useTheme } from "@/theme";
import { T } from "@/ui/kit";

/** Two-column grid of small labelled facts, used in detail sheets. */
export function Facts({ rows }: { rows: Array<[string, string]> }) {
  const c = useTheme();
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {rows.map(([k, v]) => (
        <View key={k} style={{ width: "48%", flexGrow: 1, backgroundColor: c.fill, borderRadius: 16, padding: 12 }}>
          <T v="micro" color={c.text3}>
            {k}
          </T>
          <T v="bodySm" weight="semibold" style={{ marginTop: 2 }}>
            {v}
          </T>
        </View>
      ))}
    </View>
  );
}

