/**
 * Hosts with a size cap on the build output (AWS Amplify) set PRERENDER_LIMIT so only the first few
 * pages of each kind are built ahead; the rest render on their first visit and are then cached.
 */
export function limitParams<T>(list: T[]): T[] {
  const n = Number(process.env.PRERENDER_LIMIT);
  return Number.isFinite(n) && n > 0 ? list.slice(0, n) : list;
}
