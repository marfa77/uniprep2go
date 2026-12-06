import { afterEach, describe, expect, it, vi } from "vitest";
import { hasFullAccess, loadStudyDeck, previewCards } from "./deck-store";
import { studyInvitePayload } from "./bot";
import { bindTelegramExamPass, resetTelegramStudyBindMemoryForTests } from "./telegram-bind-store";

afterEach(() => {
  vi.unstubAllEnvs();
  resetTelegramStudyBindMemoryForTests();
});

describe("study deck", () => {
  it("loads the CFA Level 1 deck with every topic and unique ids", async () => {
    const deck = await loadStudyDeck("cfa-level-1-anki-deck");
    expect(deck?.cards.length).toBe(348);
    expect(new Set(deck?.cards.map((c) => c.id)).size).toBe(348);
    expect(new Set(deck?.cards.map((c) => c.topic)).size).toBe(10);
    expect(deck?.cards.every((c) => c.front && c.back)).toBe(true);
    expect(await loadStudyDeck("nope")).toBeNull();
  });

  it("previews three cards per topic", async () => {
    const deck = await loadStudyDeck("cfa-level-1-anki-deck");
    const preview = previewCards(deck!.cards);
    expect(preview).toHaveLength(30);
  });

  it("grants full access via env allowlist or telegram exam bind", async () => {
    vi.stubEnv("STUDY_FULL_ACCESS", "");
    vi.stubEnv("STUDY_FULL_ACCESS_TELEGRAM_IDS", "7, 42");
    expect(await hasFullAccess({ id: 42 }, "cfa-level-1-anki-deck")).toBe(true);
    expect(await hasFullAccess({ id: 5 }, "cfa-level-1-anki-deck")).toBe(false);
    await bindTelegramExamPass({
      telegramUserId: 5,
      examSlug: "cfa-level-1-readiness-check",
      licenseHash: "h",
    });
    expect(await hasFullAccess({ id: 5 }, "cfa-level-1-anki-deck")).toBe(true);
    vi.stubEnv("STUDY_FULL_ACCESS", "all");
    expect(await hasFullAccess({ id: 5 }, "cfa-level-1-anki-deck")).toBe(true);
  });

  it("loads belgium flanders MO deck from manifest", async () => {
    const deck = await loadStudyDeck("belgium-flanders-mo-anki-deck");
    expect(deck?.cards.length).toBe(300);
  });

  it("invites learners with a web_app button to /tg", () => {
    const p = studyInvitePayload(1, { deckSlug: "cfa-level-1-anki-deck" });
    expect(p.reply_markup.inline_keyboard[0][0].web_app.url).toContain("/tg?deck=cfa-level-1-anki-deck");
  });
});
