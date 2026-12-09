"use client";

import { createContext, useContext } from "react";

export type MockRunnerPhase = "question" | "review";

export type MockFocusScrollApi = {
  resetScroll: (options?: { focusTargetId?: string }) => void;
};

export const MockFocusScrollContext = createContext<MockFocusScrollApi | null>(null);

export function useMockFocusScroll() {
  return useContext(MockFocusScrollContext);
}

/** Scroll the mock session container (and window) to top. Testable without React. */
export function resetMockFocusScroll(
  scrollRoot: HTMLElement | null | undefined,
  options?: { focusTargetId?: string },
) {
  if (scrollRoot) {
    scrollRoot.scrollTop = 0;
  }
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
  const focusId = options?.focusTargetId;
  if (focusId && typeof document !== "undefined") {
    const node = document.getElementById(focusId);
    if (node && "focus" in node && typeof node.focus === "function") {
      node.focus({ preventScroll: true });
    }
  }
}

export function mockFocusScrollResetKey(screen: string, runnerPhase: MockRunnerPhase) {
  return screen === "exam" ? `exam-${runnerPhase}` : screen;
}