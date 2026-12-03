/**
 * Bank Pass constants safe for client bundles — no legacy checkout hostnames in source.
 */

export const BANK_PASS_NAME = "UniPrep2Go Bank Pass";
export const BANK_PASS_PRICE_USD = 19;
export const BANK_PASS_OFFER = `$${BANK_PASS_PRICE_USD} for the question bank on the site`;

export const FREE_CAROUSEL_CARDS = 9;
export const CARDS_PER_GAP_TOPIC = 3;
export const MAX_GAP_TOPICS = 3;
export const MAX_EXCLUDE_IDS = 25;
export const CARD_PAGE_SIZE = 20;

export function isBankPaywallEnabled(): boolean {
  const value = process.env.BANK_PAYWALL?.trim().toLowerCase();
  return !(value === "off" || value === "false" || value === "0" || value === "no");
}