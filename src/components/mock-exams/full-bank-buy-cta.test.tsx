// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FullBankBuyCta } from "./full-bank-buy-cta";
import { FULL_BANK_BUY_ACK_MESSAGE } from "@/lib/mock-exams/gulf-demand-exam-pass";

const trackMockEvent = vi.fn();
vi.mock("./mock-analytics", () => ({ trackMockEvent: (...args: unknown[]) => trackMockEvent(...args) }));

describe("FullBankBuyCta", () => {
  let container: HTMLDivElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    trackMockEvent.mockClear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("tracks demand with a normal buy button only — no email field or waitlist copy", () => {
    act(() => {
      root.render(
        <FullBankBuyCta
          compact
          deckSlug="dha-registered-nurse-anki-deck"
          mockSlug="dha-registered-nurse-readiness-check"
        />,
      );
    });

    const button = container.querySelector("button");
    expect(button?.textContent?.toLowerCase()).toContain("exam pass");
    expect(container.querySelector('input[type="email"]')).toBeNull();
    expect(container.textContent?.toLowerCase()).not.toContain("waitlist");
    expect(container.textContent?.toLowerCase()).not.toContain("notify");

    act(() => {
      button?.click();
    });

    expect(trackMockEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "full_bank_buy_click",
        mockSlug: "dha-registered-nurse-readiness-check",
        deckSlug: "dha-registered-nurse-anki-deck",
      }),
    );
    expect(container.querySelector('input[type="email"]')).toBeNull();
    expect(container.textContent).toContain(FULL_BANK_BUY_ACK_MESSAGE);
    expect(container.textContent?.toLowerCase()).not.toContain("exam pass · active");
  });
});