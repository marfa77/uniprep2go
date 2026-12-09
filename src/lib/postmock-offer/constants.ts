import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";

export const POSTMOCK_OFFER_DISCOUNT_PERCENT = 25;
export const POSTMOCK_OFFER_DURATION_HOURS = 24;
export const POSTMOCK_OFFER_DURATION_MS = POSTMOCK_OFFER_DURATION_HOURS * 60 * 60 * 1000;

/** Send the one reminder when this many ms remain before `expiresAt`. */
export const POSTMOCK_OFFER_REMINDER_LEAD_HOURS = 4;
export const POSTMOCK_OFFER_REMINDER_LEAD_MS = POSTMOCK_OFFER_REMINDER_LEAD_HOURS * 60 * 60 * 1000;

export const POSTMOCK_OFFER_LIST_PRICE_USD = EXAM_PASS_PRICE_USD;
export const POSTMOCK_OFFER_DISCOUNTED_PRICE_USD =
  Math.round(POSTMOCK_OFFER_LIST_PRICE_USD * (100 - POSTMOCK_OFFER_DISCOUNT_PERCENT)) / 100;

export const POSTMOCK_OFFER_REDIS_PREFIX = "postmock:offer:";
export const POSTMOCK_OFFER_REDIS_TTL_SEC = POSTMOCK_OFFER_DURATION_HOURS * 60 * 60 + 60 * 60;

export const POSTMOCK_OFFER_REMINDER_ZSET_KEY = "postmock:offer:reminder-due";
export const POSTMOCK_OFFER_EMAIL_INDEX_PREFIX = "postmock:offer:email:";
export const POSTMOCK_OFFER_SUPPRESS_PREFIX = "postmock:offer:suppress:";