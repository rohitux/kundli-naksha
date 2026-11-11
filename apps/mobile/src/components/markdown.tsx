import type { ReactNode } from "react";
import { View } from "react-native";
import { useTheme } from "@/theme";
import { T } from "@/ui/kit";

/** Minimal markdown for assistant answers: headings, bullets, quotes and bold. */
function inline(text: string, key: string, color: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <T key={`${key}-b${i++}`} weight="semibold" color={color}>
        {m[1]}
      </T>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ text }: { text: string }) {
  const c = useTheme();
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/);
  return (
    <View style={{ gap: 12 }}>
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim().length);
        const els: ReactNode[] = [];
        let list: string[] = [];
        const flush = () => {
          if (!list.length) return;
          els.push(
            <View key={`l${bi}-${els.length}`} style={{ gap: 8, backgroundColor: c.fill, borderRadius: 18, padding: 14 }}>
              {list.map((li, k) => (
                <View key={k} style={{ flexDirection: "row", gap: 10 }}>
                  <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: c.violet, marginTop: 8 }} />
                  <T v="body" color={c.text2} style={{ flex: 1 }}>
                    {inline(li, `${bi}-${k}`, c.text)}
                  </T>
                </View>
              ))}
            </View>,
          );
          list = [];
        };
        lines.forEach((line, li) => {
          const l = line.trim();
          if (/^#{1,4}\s/.test(l)) {
            flush();
            els.push(
              <T key={`h${bi}-${li}`} v="body" weight="semibold" style={{ marginTop: 4 }}>
                {l.replace(/^#{1,4}\s/, "")}
              </T>,
            );
          } else if (/^[-*•]\s/.test(l)) {
            list.push(l.replace(/^[-*•]\s/, ""));
          } else if (/^>\s?/.test(l)) {
            flush();
            els.push(
              <View key={`q${bi}-${li}`} style={{ backgroundColor: c.fill2, borderRadius: 18, padding: 12 }}>
                <T v="body">{inline(l.replace(/^>\s?/, ""), `${bi}-${li}`, c.text)}</T>
              </View>,
            );
          } else {
            flush();
            els.push(
              <T key={`p${bi}-${li}`} v="body" style={{ lineHeight: 25 }}>
                {inline(l, `${bi}-${li}`, c.text)}
              </T>,
            );
          }
        });
        flush();
        return <View key={bi} style={{ gap: 10 }}>{els}</View>;
      })}
    </View>
  );
}
