/** Lowercase trim for purchase matching and buyer sessions. */
export function normalizeBuyerEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidBuyerEmail(raw: string): boolean {
  const normalized = normalizeBuyerEmail(raw);
  if (normalized.length < 3 || normalized.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}