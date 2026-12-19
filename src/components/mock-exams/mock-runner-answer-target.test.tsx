// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, type ComponentProps } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MockRunner } from "./mock-runner";

vi.mock("./mock-analytics", () => ({ trackMockEvent: vi.fn() }));
vi.mock("@/lib/clarity-mock", () => ({ trackClarityMockFunnelEvent: vi.fn() }));

describe("mock runner answer option tap target", () => {
  it("uses a full-width 48px button with pointer-events disabled on inner content", () => {
    const source = readFileSync(join(__dirname, "mock-runner.tsx"), "utf8");
    expect(source).toContain("min-h-[48px]");
    expect(source).toContain("w-full");
    expect(source).toContain("pointer-events-none");
    expect(source).toContain('touchAction: "manipulation"');
  });
});

describe("practice runner", () => {
  type Props = ComponentProps<typeof MockRunner>;
  let root: Root;

  afterEach(() => {
    act(() => root.unmount());
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function mount(overrides: Partial<Props> = {}) {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const host = document.createElement("div");
    root = createRoot(host);
    const examSlug = "cfa-level-1-readiness-check";
    const props: Props = {
      examSlug,
      practiceTitle: "CFA Level 1",
      attemptSeed: "test",
      freeSession: true,
      config: {
        slug: examSlug,
        shortTitle: "Legacy title",
        durationMinutes: 38,
        topics: [{ id: "ethics", label: "Ethics", targetPercent: 70 }],
      } as Props["config"],
      questions: ["q1", "q2"].map((id) => ({
        id, examSlug, topicId: "ethics", prompt: `Prompt ${id}`,
        difficulty: "medium", sourceNote: "",
        options: [{ id: "a", text: "Alpha" }, { id: "b", text: "Beta" }],
      })),
      onExit: vi.fn(),
      onComplete: vi.fn(),
      ...overrides,
    };
    act(() => root.render(<MockRunner {...props} />));
    const button = (text: string) =>
      Array.from(host.querySelectorAll("button")).find((node) => node.textContent === text)!;
    const options = () => host.querySelectorAll<HTMLButtonElement>('[role="radio"]');
    return { host, button, options, props };
  }

  it("restores answers and clock, navigates and confirms only from review", () => {
    vi.useFakeTimers();
    const { host, button, options, props } = mount({
      initialDraft: { answers: { q1: "a" }, elapsedSeconds: 6 },
      onDraftChange: vi.fn(),
    });
    expect(host.textContent).toContain("CFA Level 1");
    expect(host.textContent).toContain("Ethics · Exam mode");
    expect(host.textContent).toContain("37:54");
    expect(options()[0].getAttribute("aria-checked")).toBe("true");
    act(() => options()[1].click());
    act(() => button("Next question →").click());
    expect(host.querySelector('[role="progressbar"]')?.getAttribute("aria-valuenow")).toBe("2");
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(props.onDraftChange).toHaveBeenCalledWith(expect.objectContaining({
      currentIndex: 1, answers: { q1: "b" },
    }));
    expect(host.textContent).toContain("37:53");
    act(() => button("Review & finish").click());
    expect(props.onComplete).not.toHaveBeenCalled();
    act(() => button("Continue exam").click());
    act(() => button("Previous").click());
    expect(options()[1].getAttribute("aria-checked")).toBe("true");
    act(() => button("Review & finish").click());
    act(() => button("See my results").click());
    expect(props.onComplete).toHaveBeenCalledWith(expect.objectContaining({ answers: { q1: "b" } }));
  });

  it("waits for learn feedback, locks revealed answers and finishes via report", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({
      correctOptionId: "a", isCorrect: false, explanation: "Reason", distractorExplanation: "Trap",
    })));
    const { host, button, options, props } = mount({ mode: "learn", initialDraft: { currentIndex: 1 } });
    expect(host.textContent).toContain("Ethics · Learn mode");
    expect(button("See report").disabled).toBe(true);
    expect(button("Review & finish")).toBeUndefined();
    await act(async () => options()[1].click());
    expect(options()[0].disabled).toBe(true);
    expect(host.textContent).toContain("Reason");
    expect(host.textContent).toContain("Trap");
    act(() => button("See report").click());
    expect(props.onComplete).toHaveBeenCalledOnce();
  });

  it("can retry after a failed answer check and hides an empty free explanation", async () => {
    vi.stubGlobal("fetch", vi.fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(Response.json({ correctOptionId: "a", isCorrect: true, explanation: "" })));
    const { host, options } = mount({ mode: "learn" });
    await act(async () => options()[0].click());
    expect(host.querySelector('[role="alert"]')?.textContent).toContain("retry");
    expect(options()[0].disabled).toBe(false);
    await act(async () => options()[0].click());
    expect(host.querySelector('[role="alert"]')).toBeNull();
    expect(options()[0].disabled).toBe(true);
    expect(host.textContent).not.toContain("Why this is correct");
  });

  it("connects the close control to the existing exit action", () => {
    const { host, props } = mount();
    act(() => host.querySelector<HTMLButtonElement>('[aria-label="Close exam"]')!.click());
    expect(props.onExit).toHaveBeenCalledOnce();
  });

  it("retains legacy controls without a practice title", () => {
    const { host, button } = mount({ practiceTitle: undefined });
    expect(host.textContent).toContain("Legacy title");
    expect(button("Exit")).toBeDefined();
    expect(button("See results")).toBeDefined();
  });
});