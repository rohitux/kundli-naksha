/**
 * Custom glass icons for the world tools, Chinese zodiac animals and dream
 * symbols, drawn in the same style as the site's main icon set.
 * Files live in /public/icons/world/<name>.png. Server-safe: no hooks.
 */
export function WorldIcon({ name, size = 48, className, alt = "" }: { name: string; size?: number; className?: string; alt?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/icons/world/${name}.png`} alt={alt} width={size} height={size} aria-hidden={alt ? undefined : true} draggable={false} className={`inline-block shrink-0 object-contain ${className ?? ""}`} style={{ width: size, height: size }} />
  );
}
