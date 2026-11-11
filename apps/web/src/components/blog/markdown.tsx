import Link from "next/link";
import type { ReactNode } from "react";
import { headingId } from "@/lib/blog";

/**
 * A small Markdown renderer for blog articles: headings, paragraphs, lists, tables, callouts
 * (> lines) and inline bold, italic, code and links. Internal links use next/link.
 */
function inline(text: string, key = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[2]) out.push(<strong key={k}>{inline(m[2], k)}</strong>);
    else if (m[3]) out.push(<em key={k}>{inline(m[3], k)}</em>);
    else if (m[4]) out.push(<code key={k}>{m[4]}</code>);
    else if (m[5] && m[6]) {
      const href = m[6];
      out.push(
        href.startsWith("/") ? (
          <Link key={k} href={href}>
            {inline(m[5], k)}
          </Link>
        ) : (
          <a key={k} href={href} rel="noopener" target="_blank">
            {inline(m[5], k)}
          </a>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

export function Markdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const line = lines[i]!;
    if (!line.trim()) {
      i++;
      continue;
    }
    const h = line.match(/^(#{2,4}) (.+)$/);
    if (h) {
      const text = h[2]!;
      const id = headingId(text.replace(/[*`]/g, ""));
      const Tag = (h[1]!.length === 2 ? "h2" : h[1]!.length === 3 ? "h3" : "h4") as "h2" | "h3" | "h4";
      blocks.push(
        <Tag key={k++} id={id}>
          {inline(text)}
        </Tag>,
      );
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i]!.startsWith("|")) rows.push(lines[i++]!);
      const [head, , ...body] = rows;
      blocks.push(
        <div key={k++} className="table-wrap">
          <table>
            <thead>
              <tr>
                {cells(head!).map((c, j) => (
                  <th key={j} scope="col">
                    {inline(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>
                  {cells(r).map((c, j) => (j === 0 ? <th key={j} scope="row">{inline(c)}</th> : <td key={j}>{inline(c)}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (line.startsWith(">")) {
      const parts: string[] = [];
      while (i < lines.length && lines[i]!.startsWith(">")) parts.push(lines[i++]!.replace(/^>\s?/, ""));
      blocks.push(
        <aside key={k++} className="callout">
          {parts
            .join("\n")
            .split(/\n{2,}/)
            .map((p, j) => (
              <p key={j}>{inline(p.replace(/\n/g, " "))}</p>
            ))}
        </aside>,
      );
      continue;
    }
    if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i]!)) {
        let item = lines[i++]!.replace(/^(- |\d+\. )/, "");
        while (i < lines.length && /^ {2,}\S/.test(lines[i]!)) item += " " + lines[i++]!.trim();
        items.push(item);
      }
      const L = ordered ? "ol" : "ul";
      blocks.push(
        <L key={k++}>
          {items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </L>,
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i]!.trim() && !/^(#{2,4} |\||>|- |\d+\. )/.test(lines[i]!)) para.push(lines[i++]!.trim());
    blocks.push(<p key={k++}>{inline(para.join(" "))}</p>);
  }
  return <>{blocks}</>;
}

/** Inline-only rendering for short strings (FAQ answers, the quick answer). */
export function InlineMd({ text }: { text: string }) {
  return <>{inline(text)}</>;
}
