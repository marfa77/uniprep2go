// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
import {
  observePostmockOfferVisibility,
  POSTMOCK_OFFER_VIEW_THRESHOLD,
} from "./visibility-tracking";

describe("postmock offer visibility tracking", () => {
  it("fires mounted immediately and view only when intersection ratio meets threshold", () => {
    const element = document.createElement("section");
    document.body.appendChild(element);

    const onMounted = vi.fn();
    const onVisible = vi.fn();
    const seen = new Set<string>();

    type IOCallback = (entries: IntersectionObserverEntry[]) => void;
    let observerCallback: IOCallback | null = null;

    class MockIntersectionObserver {
      constructor(callback: IOCallback) {
        observerCallback = callback;
      }
      observe() {}
      disconnect() {}
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

    observePostmockOfferVisibility(element, "token-a:results", { onMounted, onVisible }, seen);

    expect(onMounted).toHaveBeenCalledTimes(1);
    expect(onVisible).not.toHaveBeenCalled();

    observerCallback?.([
      {
        target: element,
        intersectionRatio: POSTMOCK_OFFER_VIEW_THRESHOLD - 0.1,
        isIntersecting: true,
      } as IntersectionObserverEntry,
    ]);
    expect(onVisible).not.toHaveBeenCalled();

    observerCallback?.([
      {
        target: element,
        intersectionRatio: POSTMOCK_OFFER_VIEW_THRESHOLD,
        isIntersecting: true,
      } as IntersectionObserverEntry,
    ]);
    expect(onVisible).toHaveBeenCalledTimes(1);

    observerCallback?.([
      {
        target: element,
        intersectionRatio: 1,
        isIntersecting: true,
      } as IntersectionObserverEntry,
    ]);
    expect(onVisible).toHaveBeenCalledTimes(1);

    vi.unstubAllGlobals();
    element.remove();
  });
});