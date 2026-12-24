// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GoogleAnalytics } from "./google-analytics";

const choice = vi.hoisted(() => ({ stored: null as string | null }));
// The hook reports "no choice yet", as it does on the first pass during hydration.
vi.mock("@/lib/use-analytics-consent-state", () => ({
  useAnalyticsConsentState: () => ({ region: "eu", storedConsent: null }),
}));
vi.mock("@/lib/cookie-consent", () => ({ readCookieConsent: () => choice.stored }));

const loadedIds: string[] = [];
const ahrefsLoaded = () => loadedIds.includes("ahrefs-analytics-loader");

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  // Record the script tag only; attaching it would make happy-dom try to fetch it.
  vi.spyOn(document.head, "appendChild").mockImplementation((node) => {
    loadedIds.push((node as HTMLElement).id);
    return node;
  });
  window.gtag = vi.fn();
});
afterEach(() => {
  vi.restoreAllMocks();
  loadedIds.length = 0;
});

it.each([
  ["rejected", false],
  [null, true],
])("stored choice %s: analytics scripts load = %s", async (stored, loads) => {
  choice.stored = stored;
  const root = createRoot(document.createElement("div"));
  await act(async () => root.render(<GoogleAnalytics />));
  expect(ahrefsLoaded()).toBe(loads);
  expect(vi.mocked(window.gtag!).mock.calls.some(([cmd]) => cmd === "config")).toBe(loads);
  await act(async () => root.unmount());
});
