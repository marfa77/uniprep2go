import { POSTMOCK_OFFER_REMINDER_LEAD_MS } from "./constants";
import type { PostmockOfferRecord } from "./store";
import { postmockOfferIsValid } from "./store";

export function postmockOfferReminderEligible(
  record: PostmockOfferRecord,
  now = Date.now(),
): boolean {
  if (!record.offerEmail || record.remindedAt || record.usedAt) return false;
  if (!postmockOfferIsValid(record, now)) return false;
  const msLeft = Date.parse(record.expiresAt) - now;
  return msLeft > 0 && msLeft <= POSTMOCK_OFFER_REMINDER_LEAD_MS;
}