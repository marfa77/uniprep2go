// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import {
  mockFocusScrollResetKey,
  resetMockFocusScroll,
} from "./mock-focus-scroll";

describe("mock focus scroll reset", () => {
  it("clears the scroll container and window scroll position", () => {
    const root = document.createElement("div");
    root.style.height = "4000px";
    document.body.appendChild(root);
    root.scrollTop = 1648;
    window.scrollTo(0, 900);

    resetMockFocusScroll(root);

    expect(root.scrollTop).toBe(0);
    expect(window.scrollY).toBe(0);

    root.remove();
  });

  it("focuses the results heading without scrolling again", () => {
    const heading = document.createElement("h2");
    heading.id = "mock-results-heading";
    heading.tabIndex = -1;
    document.body.appendChild(heading);

    resetMockFocusScroll(null, { focusTargetId: "mock-results-heading" });

    expect(document.activeElement).toBe(heading);

    heading.remove();
  });

  it("bumps scroll reset key on review and results transitions", () => {
    expect(mockFocusScrollResetKey("exam", "question")).toBe("exam-question");
    expect(mockFocusScrollResetKey("exam", "review")).toBe("exam-review");
    expect(mockFocusScrollResetKey("results", "question")).toBe("results");
  });
});