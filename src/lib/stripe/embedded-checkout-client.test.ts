// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { openStripeCheckout } from "./embedded-checkout-client";

vi.mock("@/lib/gtag", () => ({ waitForBeginCheckoutConversion: async () => {} }));

const HOSTED = { url: "https://checkout.stripe.test/pay" };
const EMBEDDED = { clientSecret: "cs_secret", publishableKey: "pk_test_1" };
const destroy = vi.fn();
const assign = vi.fn();
const start = vi.fn(async (embedded: boolean) => (embedded ? EMBEDDED : HOSTED));

/** Plays the network: calls onload or onerror for the Stripe.js tag. */
function serveStripeJs(result: "loads" | "blocked", init = async () => ({ mount: vi.fn(), destroy })) {
  vi.spyOn(document.head, "append").mockImplementation((node) => {
    const script = node as HTMLScriptElement;
    queueMicrotask(() => {
      if (result === "blocked") return script.onerror?.(new Event("error"));
      vi.stubGlobal("Stripe", () => ({ initEmbeddedCheckout: init }));
      script.onload?.(new Event("load"));
    });
  });
}

beforeEach(() => {
  document.body.innerHTML = "<main><button>Buy</button></main>";
  vi.stubGlobal("location", { assign });
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  [destroy, assign, start].forEach((mock) => mock.mockClear());
});

it("goes to Stripe's page when the server gives no client secret", async () => {
  expect(await openStripeCheckout(async () => HOSTED)).toBe("redirected");
  expect(assign).toHaveBeenCalledWith(HOSTED.url);
});

it("falls back to Stripe's page when Stripe.js is blocked", async () => {
  serveStripeJs("blocked");
  expect(await openStripeCheckout(start)).toBe("redirected");
  expect(start.mock.calls).toEqual([[true], [false]]);
  expect(assign).toHaveBeenCalledWith(HOSTED.url);
  expect(document.querySelector('[role="dialog"]')).toBeNull();
});

it("opens over the page, and closing gives the page back", async () => {
  serveStripeJs("loads");
  const buy = document.querySelector("button")!;
  buy.focus();
  const result = openStripeCheckout(start);
  buy.disabled = true;
  buy.blur();
  await vi.waitFor(() => expect(document.querySelector('[role="dialog"]')).not.toBeNull());
  expect(document.querySelector("main")!.inert).toBe(true);
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  expect(await result).toBe("closed");
  buy.disabled = false;
  expect(destroy).toHaveBeenCalledOnce();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  expect(document.querySelector("main")!.inert).toBe(false);
  await vi.waitFor(() => expect(document.activeElement).toBe(buy));
  expect(assign).not.toHaveBeenCalled();
});
