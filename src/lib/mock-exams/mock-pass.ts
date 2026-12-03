/**
 * Mock Pass — server-side product ids + re-exports safe for UI bundles.
 */

export * from "./mock-pass-buyer";

/** Legacy Gumroad product id (license verify only — never import this module from client components). */
export const MOCK_PASS_PRODUCT_ID = "4oP7OGKWPk4Tlp2ayeOQ7w==";
export const MOCK_PASS_PRODUCT_URL = "https://pixidstudio.gumroad.com/l/uniprep-mock-pass";
export const MOCK_PASS_CHECKOUT_URL = `${MOCK_PASS_PRODUCT_URL}?wanted=true`;