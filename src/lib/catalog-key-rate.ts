const hits = new Map<string, number[]>();

export function resetCatalogKeyRateLimit(): void {
  hits.clear();
}

/** Fixed window per IP. Serverless instances do not share the counter. */
export function allowCatalogKeyAttempt(
  ip: string,
  now: number,
  limit = 30,
  windowMs = 10 * 60 * 1000,
): boolean {
  const prev = (hits.get(ip) ?? []).filter((at) => now - at < windowMs);
  if (prev.length >= limit) {
    hits.set(ip, prev);
    return false;
  }
  prev.push(now);
  hits.set(ip, prev);
  return true;
}
