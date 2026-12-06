import { createHmac, timingSafeEqual } from "node:crypto";

/** Telegram user as passed in Mini App initData (subset we use). */
export type TelegramWebAppUser = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
};

export type InitDataResult =
  | { ok: true; user: TelegramWebAppUser; authDate: number; startParam: string | null }
  | { ok: false; reason: "missing" | "bad_hash" | "expired" | "no_user" | "no_token" };

/** 24 hours, the window Telegram recommends for treating initData as fresh. */
export const INIT_DATA_MAX_AGE_SECONDS = 24 * 60 * 60;

/**
 * Validate Telegram Mini App initData.
 * https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 * secret_key = HMAC_SHA256(key = "WebAppData", data = bot_token)
 * hash       = hex(HMAC_SHA256(key = secret_key, data = data_check_string))
 */
export function validateTelegramInitData(
  initData: string | null | undefined,
  botToken: string | null | undefined = process.env.TELEGRAM_BOT_TOKEN,
  options: { nowSeconds?: number; maxAgeSeconds?: number } = {},
): InitDataResult {
  if (!botToken) return { ok: false, reason: "no_token" };
  if (!initData || initData.length > 4096) return { ok: false, reason: "missing" };

  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash || !/^[a-f0-9]{64}$/i.test(hash)) return { ok: false, reason: "bad_hash" };
  params.delete("hash");

  const dataCheckString = [...params.entries()]
    .map(([k, v]) => `${k}=${v}`)
    .sort()
    .join("\n");

  const secretKey = createHmac("sha256", "WebAppData").update(botToken).digest();
  const expected = createHmac("sha256", secretKey).update(dataCheckString).digest();
  const given = Buffer.from(hash, "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return { ok: false, reason: "bad_hash" };
  }

  const authDate = Number(params.get("auth_date"));
  const now = options.nowSeconds ?? Math.floor(Date.now() / 1000);
  const maxAge = options.maxAgeSeconds ?? INIT_DATA_MAX_AGE_SECONDS;
  if (!Number.isFinite(authDate) || now - authDate > maxAge) return { ok: false, reason: "expired" };

  let user: TelegramWebAppUser | null = null;
  try {
    const raw = params.get("user");
    user = raw ? (JSON.parse(raw) as TelegramWebAppUser) : null;
  } catch {
    user = null;
  }
  if (!user || typeof user.id !== "number") return { ok: false, reason: "no_user" };

  return { ok: true, user, authDate, startParam: params.get("start_param") };
}

/** Test helper: build signed initData the way Telegram does. */
export function signTelegramInitDataForTest(fields: Record<string, string>, botToken: string): string {
  const params = new URLSearchParams(fields);
  const dataCheckString = [...params.entries()]
    .map(([k, v]) => `${k}=${v}`)
    .sort()
    .join("\n");
  const secretKey = createHmac("sha256", "WebAppData").update(botToken).digest();
  params.set("hash", createHmac("sha256", secretKey).update(dataCheckString).digest("hex"));
  return params.toString();
}
