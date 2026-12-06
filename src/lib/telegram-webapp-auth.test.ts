import { describe, expect, it } from "vitest";
import { signTelegramInitDataForTest, validateTelegramInitData } from "./telegram-webapp-auth";

const TOKEN = "123456:TEST-token";
const NOW = 1_800_000_000;
const user = JSON.stringify({ id: 42, first_name: "Ann" });

function signed(fields: Record<string, string> = {}) {
  return signTelegramInitDataForTest({ auth_date: String(NOW - 60), query_id: "AAE", user, ...fields }, TOKEN);
}

describe("validateTelegramInitData", () => {
  it("accepts data signed with the bot token", () => {
    const r = validateTelegramInitData(signed({ start_param: "cfa" }), TOKEN, { nowSeconds: NOW });
    expect(r).toMatchObject({ ok: true, user: { id: 42 }, startParam: "cfa" });
  });

  it("rejects a tampered user", () => {
    const tampered = signed().replace(encodeURIComponent('"id":42'), encodeURIComponent('"id":43'));
    expect(validateTelegramInitData(tampered, TOKEN, { nowSeconds: NOW })).toEqual({ ok: false, reason: "bad_hash" });
  });

  it("rejects data signed by another bot", () => {
    expect(validateTelegramInitData(signed(), "999:other", { nowSeconds: NOW })).toEqual({ ok: false, reason: "bad_hash" });
  });

  it("rejects stale data", () => {
    const old = signTelegramInitDataForTest({ auth_date: String(NOW - 2 * 86400), user }, TOKEN);
    expect(validateTelegramInitData(old, TOKEN, { nowSeconds: NOW })).toEqual({ ok: false, reason: "expired" });
  });

  it("requires a user", () => {
    const noUser = signTelegramInitDataForTest({ auth_date: String(NOW) }, TOKEN);
    expect(validateTelegramInitData(noUser, TOKEN, { nowSeconds: NOW })).toEqual({ ok: false, reason: "no_user" });
  });

  it("reports missing input and missing token", () => {
    expect(validateTelegramInitData("", TOKEN)).toEqual({ ok: false, reason: "missing" });
    expect(validateTelegramInitData(signed(), "")).toEqual({ ok: false, reason: "no_token" });
    expect(validateTelegramInitData("user=x&hash=zz", TOKEN)).toEqual({ ok: false, reason: "bad_hash" });
  });
});
