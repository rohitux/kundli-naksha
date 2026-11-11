import { PageIntro, SitePage, ToolCard, TOOLS } from "@/components/site/site-chrome";
import { GlassIcon } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <SitePage>
      <PageIntro eyebrow="404" title="This page isn't in our chart" art={<GlassIcon name="nakshatra" size={84} />}>
        The link may be old or mistyped. These free tools might be what you were looking for.
      </PageIntro>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.slice(0, 9).map((t) => (
          <ToolCard key={t.href} t={t} compact />
        ))}
      </div>
    </SitePage>
  );
}
