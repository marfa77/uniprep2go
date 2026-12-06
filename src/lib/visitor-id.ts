import { safeLocalGet, safeLocalSet } from "./safe-storage";

export const VISITOR_ID_STORAGE_KEY = "uniprep2go:visitorId";

export function getOrCreateVisitorId() {
  if (typeof window === "undefined") {
    return undefined;
  }

  const existing = safeLocalGet(VISITOR_ID_STORAGE_KEY);

  if (existing) {
    return existing;
  }

  const visitorId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? `vis_${crypto.randomUUID()}`
      : `vis_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  safeLocalSet(VISITOR_ID_STORAGE_KEY, visitorId);
  return visitorId;
}