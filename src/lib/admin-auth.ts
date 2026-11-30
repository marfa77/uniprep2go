import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE_NAME = "admin_session";
export const ADMIN_COOKIE_PATH = "/admin";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const TOKEN_LABEL = "uniprep2go-admin-session-v1";

export function getAdminPassword(): string | null {
  const password = process.env.ADMIN_DASHBOARD_PASSWORD;
  return password && password.length > 0 ? password : null;
}

function sha256(value: string) {
  return createHash("sha256").update(value).digest();
}

/** Constant-time comparison; both sides are hashed so lengths always match. */
export function safeEqual(a: string, b: string) {
  return timingSafeEqual(sha256(a), sha256(b));
}

export function verifyAdminPassword(submitted: string, password: string) {
  return safeEqual(submitted, password);
}

/** Session token: HMAC-SHA256 of a fixed label keyed by the password. */
export function createAdminToken(password: string) {
  return createHmac("sha256", password).update(TOKEN_LABEL).digest("hex");
}

export function verifyAdminToken(token: string | undefined | null, password: string) {
  if (!token) return false;
  return safeEqual(token, createAdminToken(password));
}
