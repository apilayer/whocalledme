/**
 * A small per-IP limiter for number lookups. Every uncached lookup spends a numverify
 * request, so one visitor (or bot) mustn't be able to drain the monthly quota. In-memory
 * is enough for a single long-running server; behind several instances, each keeps its
 * own count, which only makes the limit more generous.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, { count: number; reset: number }>();

export function allowLookup(ip: string): { ok: boolean; retryInMin: number } {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return { ok: true, retryInMin: 0 };
  }
  entry.count += 1;
  return { ok: entry.count <= MAX_PER_WINDOW, retryInMin: Math.ceil((entry.reset - now) / 60000) };
}

/** First address in x-forwarded-for (the client), falling back to x-real-ip. */
export function clientIp(h: Headers): string {
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}
