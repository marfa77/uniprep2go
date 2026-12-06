import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";
import { isAdminTelegramChat } from "@/lib/study/telegram-admin";

vi.mock("@/lib/admin-bot/agent", () => ({
  clearAdminBotHistory: vi.fn(),
  customReport: vi.fn(),
  handleAdminBotMessage: vi.fn(),
}));

vi.mock("@/lib/telegram-notify", () => ({
  rememberTelegramNotifyChatId: vi.fn(),
}));

vi.mock("@/lib/telegram-client", () => ({
  sendTelegramMessage: vi.fn(async () => true),
}));

vi.mock("@/lib/telegram-stats", () => ({
  shouldResetStats: () => false,
  shouldResetAllStats: () => false,
  shouldReturnStats: (text: string) => text.startsWith("/stats"),
  shouldSyncPrices: () => false,
  shouldPartnerDigest: () => false,
  shouldPartnerPayoutReport: () => false,
  shouldPartnerPaid: () => false,
  toTelegramStatsMessages: vi.fn(),
  toTelegramResetMessage: vi.fn(),
  toTelegramResetAllMessage: vi.fn(),
  toTelegramSyncMessage: vi.fn(),
}));

vi.mock("@/lib/partner-telegram", () => ({
  parsePartnerPaidCommand: vi.fn(),
  parsePartnerPayoutMonth: vi.fn(),
  sendPartnerDigests: vi.fn(),
  shouldPartnerDigest: () => false,
  shouldPartnerPaid: () => false,
  shouldPartnerPayoutReport: () => false,
  toPartnerPayoutReportMessage: vi.fn(),
}));

vi.mock("@/lib/study/telegram-learner", () => ({
  handleLearnerPrivateMessage: vi.fn(async () => undefined),
}));

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("telegram webhook", () => {
  it("routes learners to handleLearnerPrivateMessage, not /stats", async () => {
    const { handleLearnerPrivateMessage } = await import("@/lib/study/telegram-learner");
    vi.stubEnv("TELEGRAM_CHAT_ID", "100");
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "test-token");

    const res = await POST(
      new Request("https://uniprep2go.study/api/telegram", {
        method: "POST",
        body: JSON.stringify({
          message: {
            text: "/stats",
            from: { id: 42 },
            chat: { id: 42, type: "private" },
          },
        }),
      }),
    );
    expect(res.status).toBe(200);
    expect(handleLearnerPrivateMessage).toHaveBeenCalledWith(
      expect.objectContaining({ telegramUserId: 42, text: "/stats" }),
    );
    expect(isAdminTelegramChat(42)).toBe(false);
  });
});