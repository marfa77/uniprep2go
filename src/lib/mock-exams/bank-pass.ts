/**
 * Bank Pass — server-side product ids + re-exports safe for UI bundles.
 */

export * from "./bank-pass-buyer";

/** Legacy Gumroad product (license verify only). */
export const BANK_PASS_PRODUCT_URL = "https://pixidstudio.gumroad.com/l/uniprep-bank-pass";
export const BANK_PASS_CHECKOUT_URL = `${BANK_PASS_PRODUCT_URL}?wanted=true`;
export const BANK_PASS_PRODUCT_ID = "aKRTMGyQq85TUkcGRue1ew==";

export function bankPassProductId(): string {
  return process.env.GUMROAD_BANK_PASS_PRODUCT_ID?.trim() || BANK_PASS_PRODUCT_ID;
}