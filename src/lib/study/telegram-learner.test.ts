import { afterEach, describe, expect, it, vi } from "vitest";
import {
  handleLearnerPrivateMessage,
  learnerBlockedFromAdminCommand,
} from "./telegram-learner";
import {
  bindTelegramExamPass,
  resetTelegramStudyBindMemoryForTests,
  telegramUserOwnsExamSlug,
} from "./telegram-bind-store";
import {
  resetTelegramStartTokenMemoryForTests,
  storeTelegramStartToken,
} from "./telegram-start-token";

vi.mock("@/lib/telegram-client", () => ({
  sendTelegramMessage: vi.fn(async () => true),
}));

vi.mock("@/lib/study/bot", () => ({
  sendStudyInvite: vi.fn(async () => true),
}));

vi.mock("@/lib/exam-sku-access", () => ({
  verifyExamPassLicense: vi.fn(async (key: string) => {
    if (key.toLowerCase() === "uniprep-exam-test") {
      return {
        ok: true as const,
        examSlug: "cfa-level-1-readiness-check",
        deckSlug: "cfa-level-1-anki-deck",
        email: "a@b.c",
        saleId: "sess_test",
      };
    }
    return { ok: false as const, message: "bad key" };
  }),
}));

afterEach(() => {
  resetTelegramStudyBindMemoryForTests();
  resetTelegramStartTokenMemoryForTests();
  vi.unstubAllEnvs();
});

describe("telegram learner", () => {
  it("blocks admin commands for non-admin chats", () => {
    vi.stubEnv("TELEGRAM_CHAT_ID", "99");
    expect(learnerBlockedFromAdminCommand(42)).toBe(true);
    expect(learnerBlockedFromAdminCommand("99")).toBe(false);
  });

  it("binds exam pass from /start token", async () => {
    await storeTelegramStartToken("tok123", {
      examSlug: "cfa-level-1-readiness-check",
      licenseHash: "abc",
      deckSlug: "cfa-level-1-anki-deck",
      saleId: "sess_1",
    });
    await handleLearnerPrivateMessage({
      chatId: 7,
      text: "/start tok123",
      telegramUserId: 555,
    });
    expect(await telegramUserOwnsExamSlug(555, "cfa-level-1-readiness-check")).toBe(true);
  });

  it("binds from pasted UNIPREP-EXAM key", async () => {
    await handleLearnerPrivateMessage({
      chatId: 7,
      text: "UNIPREP-EXAM-test",
      telegramUserId: 888,
    });
    expect(await telegramUserOwnsExamSlug(888, "cfa-level-1-readiness-check")).toBe(true);
  });
});

describe("telegram bind store", () => {
  it("stores sale metadata", async () => {
    await bindTelegramExamPass({
      telegramUserId: 1,
      examSlug: "belgium-flanders-mo-readiness-check",
      licenseHash: "h1",
      saleId: "s1",
      email: "x@y.z",
    });
    expect(await telegramUserOwnsExamSlug(1, "belgium-flanders-mo-readiness-check")).toBe(true);
  });
});