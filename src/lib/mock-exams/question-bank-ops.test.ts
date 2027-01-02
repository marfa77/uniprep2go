import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearQuestionBankOpsCache,
  fetchLiveQuestionBankFromOps,
  fetchQuestionBankFromOps,
  getLiveQuestionBank,
  loadLiveQuestionBank,
  OPS_LIVE_BANK_REVALIDATE_SEC,
  opsLiveBankSlugTag,
} from "./question-bank-ops";

describe("question-bank-ops", () => {
  it("uses 5-minute ISR and per-slug cache tags", () => {
    expect(OPS_LIVE_BANK_REVALIDATE_SEC).toBe(300);
    expect(opsLiveBankSlugTag("sie-full-mock")).toBe("ops-live-bank:sie-full-mock");
  });

  afterEach(() => {
    clearQuestionBankOpsCache();
    vi.unstubAllGlobals();
    delete process.env.PREP2GO_SUPABASE_URL;
    delete process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY;
  });

  it("maps ops RPC rows into MockQuestion shape", async () => {
    process.env.PREP2GO_SUPABASE_URL = "https://example.supabase.co";
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY = "test-service-role";

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      text: async () =>
        JSON.stringify([
          {
            id: "life-in-the-uk-readiness-check-values-001",
            examSlug: "life-in-the-uk-readiness-check",
            topicId: "values",
            prompt: "What are the fundamental principles of British life?",
            options: [
              { id: "a", text: "Democracy / the rule of law" },
              { id: "b", text: "A passport" },
            ],
            correctOptionId: "a",
            explanation: "British values.",
            distractorExplanations: { b: "That is citizenship, not values." },
            difficulty: "medium",
            sourceNote: "ops",
          },
        ]),
    });
    vi.stubGlobal("fetch", fetchMock);

    const questions = await fetchQuestionBankFromOps("life-in-the-uk-readiness-check");

    expect(questions).toHaveLength(1);
    expect(questions[0]?.distractorExplanations.b).toContain("citizenship");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.supabase.co/rest/v1/rpc/ops_get_mock_bank",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ p_slug: "life-in-the-uk-readiness-check" }),
      }),
    );
  });

  it("fails closed when Prep2Go credentials are missing", async () => {
    await expect(fetchQuestionBankFromOps("life-in-the-uk-readiness-check")).rejects.toThrow(
      /PREP2GO_SUPABASE/,
    );
  });

  it("reads live banks from the ready-only RPC", async () => {
    process.env.PREP2GO_SUPABASE_URL = "https://example.supabase.co";
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY = "test-service-role";
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => JSON.stringify([]),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchLiveQuestionBankFromOps("life-in-the-uk-readiness-check")).resolves.toEqual([]);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.supabase.co/rest/v1/rpc/ops_get_live_mock_bank",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ p_slug: "life-in-the-uk-readiness-check" }),
      }),
    );
  });

  it("does not fall back to git JSON when live ops bank is empty", async () => {
    process.env.PREP2GO_SUPABASE_URL = "https://example.supabase.co";
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY = "test-service-role";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => JSON.stringify([]),
      }),
    );

    const result = await loadLiveQuestionBank("life-in-the-uk-readiness-check");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("not_ready");
    const questions = await getLiveQuestionBank("life-in-the-uk-readiness-check");
    expect(questions).toEqual([]);
  });

  it("does not fall back to git JSON when ops bank fails validation", async () => {
    process.env.PREP2GO_SUPABASE_URL = "https://example.supabase.co";
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY = "test-service-role";
    const slug = "naturalisation-francaise-readiness-check";
    const staleRow = {
      id: `${slug}-institutions-001`,
      examSlug: slug,
      topicId: "institutions",
      prompt: "Stale ops row?",
      options: [
        { id: "a", text: "A" },
        { id: "b", text: "B" },
      ],
      correctOptionId: "a",
      explanation: "Stale.",
      distractorExplanations: {},
      difficulty: "medium",
      sourceNote: "ops-stale",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () =>
          JSON.stringify(Array.from({ length: 60 }, (_, i) => ({ ...staleRow, id: `${staleRow.id}-${i}` }))),
      }),
    );

    const result = await loadLiveQuestionBank(slug);
    expect(result.ok).toBe(false);
    const questions = await getLiveQuestionBank(slug);
    expect(questions).toEqual([]);
  });

  it("serves bundled git bank on preview when Supabase credentials are missing", async () => {
    process.env.VERCEL_ENV = "preview";
    delete process.env.PREP2GO_SUPABASE_URL;
    delete process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY;

    const slug = "dubai-rera-broker-readiness-check";
    const result = await loadLiveQuestionBank(slug);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.questions.length).toBeGreaterThanOrEqual(120);
    }

    delete process.env.VERCEL_ENV;
  });

  it("serves bundled git bank on Vercel production for Dubai only when ops is empty", async () => {
    process.env.VERCEL_ENV = "production";
    process.env.PREP2GO_SUPABASE_URL = "https://example.supabase.co";
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY = "test-service-role";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => JSON.stringify([]),
      }),
    );

    const dubai = "dubai-rera-broker-readiness-check";
    const dubaiResult = await loadLiveQuestionBank(dubai);
    expect(dubaiResult.ok).toBe(true);

    const other = "fl-real-estate-readiness-check";
    const otherResult = await loadLiveQuestionBank(other);
    expect(otherResult.ok).toBe(false);
    if (!otherResult.ok) expect(otherResult.reason).toBe("not_ready");

    delete process.env.VERCEL_ENV;
  });

  it("serves bundled git bank on Vercel preview when ops is empty", async () => {
    process.env.VERCEL_ENV = "preview";
    process.env.PREP2GO_SUPABASE_URL = "https://example.supabase.co";
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY = "test-service-role";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        text: async () => JSON.stringify([]),
      }),
    );

    const slug = "dubai-rera-broker-readiness-check";
    const result = await loadLiveQuestionBank(slug);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.questions.length).toBeGreaterThanOrEqual(120);
    }

    delete process.env.VERCEL_ENV;
  });

  it("returns rpc_error when the live RPC fails", async () => {
    process.env.PREP2GO_SUPABASE_URL = "https://example.supabase.co";
    process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY = "test-service-role";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        text: async () => "error",
      }),
    );

    const result = await loadLiveQuestionBank("life-in-the-uk-readiness-check");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("rpc_error");
  });

  it("serves git bundled bank for fullBankWaitlist mocks when ops credentials are missing", async () => {
    delete process.env.PREP2GO_SUPABASE_URL;
    delete process.env.PREP2GO_SUPABASE_SERVICE_ROLE_KEY;
    const result = await loadLiveQuestionBank("dha-registered-nurse-readiness-check");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.questions.length).toBeGreaterThanOrEqual(25);
    }
  });
});