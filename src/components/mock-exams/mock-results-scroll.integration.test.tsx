// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import {
  MockFocusScrollContext,
  resetMockFocusScroll,
} from "./mock-focus-scroll";

function ScrollHarness({
  scrollResetKey,
  onScrollRoot,
}: {
  scrollResetKey: string;
  onScrollRoot: (el: HTMLDivElement) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      onScrollRoot(scrollRef.current);
    }
  }, [onScrollRoot]);

  const api = {
    resetScroll: () => resetMockFocusScroll(scrollRef.current),
  };

  useEffect(() => {
    api.resetScroll();
  }, [scrollResetKey]);

  return createElement(
    MockFocusScrollContext.Provider,
    { value: api },
    createElement(
      "div",
      {
        ref: scrollRef,
        "data-testid": "mock-scroll",
        style: { height: "300px", overflow: "auto" },
      },
      createElement("div", { style: { height: "4000px" } }, "tall"),
    ),
  );
}

describe("mock results scroll integration", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("resets scrollTop to zero when the results screen key is applied after a deep review scroll", async () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);

    let scrollEl: HTMLDivElement | null = null;
    const capture = (el: HTMLDivElement) => {
      scrollEl = el;
    };

    await act(async () => {
      root.render(createElement(ScrollHarness, { scrollResetKey: "exam-review", onScrollRoot: capture }));
    });

    expect(scrollEl).not.toBeNull();
    scrollEl!.scrollTop = 2992;
    expect(scrollEl!.scrollTop).toBe(2992);

    await act(async () => {
      root.render(createElement(ScrollHarness, { scrollResetKey: "results", onScrollRoot: capture }));
    });

    expect(scrollEl!.scrollTop).toBe(0);

    root.unmount();
    host.remove();
  });
});