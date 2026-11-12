import { GlassIcon } from "@/components/ui/primitives";
import { WorldIcon } from "@/components/world/world-icon";
import type { SiteTool } from "@/lib/site/tools-data";

/** A tool's emblem: the glass icon for Vedic tools, the matching custom glass icon for world tools. */
export function ToolGlyph({ t, size = 40, className }: { t: SiteTool; size?: number; className?: string }) {
  if (!t.art) return <GlassIcon name={t.icon} size={size} className={className} />;
  return <WorldIcon name={t.art} size={size} className={className} />;
}
