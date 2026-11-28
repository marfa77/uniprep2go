/**
 * UniPrep2Go Bank Pass — $19 Gumroad license for the on-site question-bank carousel.
 * Separate from Mock Pass. A Mock Pass key does not open the carousel.
 *
 * Kill switch: BANK_PAYWALL=off → the carousel is open, no key.
 * Cookie HMAC uses MOCK_PASS_SECRET (fallback LEARN_ACCESS_SECRET).
 */

export const BANK_PASS_NAME = "UniPrep2Go Bank Pass";
export const BANK_PASS_PRICE_USD = 19;
export const BANK_PASS_OFFER = `$${BANK_PASS_PRICE_USD} for the question bank on the site`;

/** Permalink we sell. Env overrides the published product id. */
export const BANK_PASS_PRODUCT_URL = "https://pixidstudio.gumroad.com/l/uniprep-bank-pass";
export const BANK_PASS_CHECKOUT_URL = `${BANK_PASS_PRODUCT_URL}?wanted=true`;
export const BANK_PASS_PRODUCT_ID = "aKRTMGyQq85TUkcGRue1ew==";

export const FREE_CAROUSEL_CARDS = 9;
export const CARDS_PER_GAP_TOPIC = 3;
export const MAX_GAP_TOPICS = 3;
export const MAX_EXCLUDE_IDS = 25;
export const CARD_PAGE_SIZE = 20;

export function isBankPaywallEnabled(): boolean {
  const value = process.env.BANK_PAYWALL?.trim().toLowerCase();
  return !(value === "off" || value === "false" || value === "0" || value === "no");
}

export function bankPassProductId(): string {
  return process.env.GUMROAD_BANK_PASS_PRODUCT_ID?.trim() || BANK_PASS_PRODUCT_ID;
}
