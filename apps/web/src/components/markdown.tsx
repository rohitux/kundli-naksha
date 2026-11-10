import { Fragment, type ReactNode } from "react";

/** Minimal, safe markdown for assistant answers: headings, bullets, quotes, bold. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <strong key={`${key}-b${i++}`} className="font-semibold text-ink">
        {m[1]}
      </strong>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ text }: { text: string }) {
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/);
  return (
    <div className="flex flex-col gap-3.5">
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim().length);
        if (!lines.length) return null;
        const elements: ReactNode[] = [];
        let list: string[] = [];
        const flush = () => {
          if (list.length) {
            elements.push(
              <ul key={`l${bi}-${elements.length}`} className="flex flex-col gap-2 rounded-[20px] bg-card-2/70 p-4">
                {list.map((li, k) => (
                  <li key={k} className="relative ps-5 text-body leading-relaxed text-ink-2 before:absolute before:start-0 before:top-[0.6em] before:size-2 before:rounded-full before:bg-gradient-to-br before:from-violet before:to-rose">
                    {inline(li, `${bi}-${k}`)}
                  </li>
                ))}
              </ul>,
            );
            list = [];
          }
        };
        lines.forEach((line, li) => {
          const l = line.trim();
          if (/^#{1,4}\s/.test(l)) {
            flush();
            elements.push(
              <h3 key={`h${bi}-${li}`} className="mt-1.5 text-body font-semibold text-ink">
                {l.replace(/^#{1,4}\s/, "")}
              </h3>,
            );
          } else if (/^[-*•]\s/.test(l)) {
            list.push(l.replace(/^[-*•]\s/, ""));
          } else if (/^>\s?/.test(l)) {
            flush();
            elements.push(
              <blockquote key={`q${bi}-${li}`} className="rounded-[20px] bg-now/10 px-4 py-3 text-body text-ink">
                {inline(l.replace(/^>\s?/, ""), `${bi}-${li}`)}
              </blockquote>,
            );
          } else {
            flush();
            elements.push(
              <p key={`p${bi}-${li}`} className="text-body leading-[1.65] text-ink">
                {inline(l, `${bi}-${li}`)}
              </p>,
            );
          }
        });
        flush();
        return <Fragment key={bi}>{elements}</Fragment>;
      })}
    </div>
  );
}
