// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { openStripeCheckout } from "./embedded-checkout-client";

vi.mock("@/lib/gtag", () => ({ waitForBeginCheckoutConversion: async () => {} }));

const track = vi.hoisted(() => vi.fn());
vi.mock("@/components/funnel-tracker", () => ({ trackFunnelEvent: track }));
/** What was counted, as "event source". */
const steps = () => track.mock.calls.map(([event]) => `${event.name} ${event.source}`);

const HOSTED = { url: "https://checkout.stripe.test/pay" };
const EMBEDDED = { clientSecret: "cs_secret", publishableKey: "pk_test_1" };
const destroy = vi.fn();
const mount = vi.fn();
const assign = vi.fn();
const start = vi.fn(async (embedded: boolean) => (embedded ? EMBEDDED : HOSTED));

/** Plays the network: calls onload or onerror for the Stripe.js tag. */
function serveStripeJs(result: "loads" | "blocked", init = async () => ({ mount, destroy })) {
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
  // Never reach the real network: tests that need Stripe.js serve it themselves.
  serveStripeJs("blocked");
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  [destroy, mount, assign, start, track].forEach((mock) => mock.mockReset());
  start.mockImplementation(async (embedded: boolean) => (embedded ? EMBEDDED : HOSTED));
});

it("goes to Stripe's page when the server gives no client secret", async () => {
  expect(await openStripeCheckout(async () => HOSTED)).toBe("redirected");
  expect(assign).toHaveBeenCalledWith(HOSTED.url);
  expect(steps()).toEqual(["checkout_form_shown checkout:stripe_page"]);
});

it("still takes the payment when counting breaks", async () => {
  track.mockImplementation(() => {
    throw new Error("storage blocked");
  });
  expect(await openStripeCheckout(async () => HOSTED)).toBe("redirected");
  expect(assign).toHaveBeenCalledWith(HOSTED.url);
});

it("falls back to Stripe's page when Stripe.js is blocked", async () => {
  serveStripeJs("blocked");
  expect(await openStripeCheckout(start)).toBe("redirected");
  expect(start.mock.calls).toEqual([[true], [false]]);
  expect(assign).toHaveBeenCalledWith(HOSTED.url);
  window.dispatchEvent(new Event("pagehide"));
  expect(document.querySelector('[role="dialog"]')).toBeNull();
});

it("shows a loading window at once, and closing it early cancels", async () => {
  let answer = (_: typeof HOSTED) => {};
  const result = openStripeCheckout(() => new Promise((resolve) => (answer = resolve)));
  expect(document.querySelector('[role="status"]')!.textContent).toBe("Loading secure payment…");
  document.querySelector<HTMLButtonElement>('[role="dialog"] button')!.click();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  answer(HOSTED);
  expect(await result).toBe("closed");
  expect(assign).not.toHaveBeenCalled();
  expect(steps()).toEqual(["checkout_window_closed checkout:while_loading"]);
});

it("closes the window and reports the error when checkout cannot start", async () => {
  await expect(openStripeCheckout(async () => Promise.reject(new Error("down")))).rejects.toThrow("down");
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  expect(document.querySelector("main")!.inert).toBe(false);
  expect(steps()).toEqual(["checkout_failed checkout:not_started"]);
});

it("opens over the page, and closing gives the page back", async () => {
  serveStripeJs("loads");
  const buy = document.querySelector("button")!;
  buy.focus();
  const result = openStripeCheckout(start);
  buy.disabled = true;
  buy.blur();
  await vi.waitFor(() => expect(mount).toHaveBeenCalledOnce());
  expect(document.querySelector("main")!.inert).toBe(true);
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  expect(await result).toBe("closed");
  buy.disabled = false;
  expect(steps()).toEqual(["checkout_form_shown checkout:window", "checkout_window_closed checkout:after_form"]);
  expect(destroy).toHaveBeenCalledOnce();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
  expect(document.querySelector("main")!.inert).toBe(false);
  await vi.waitFor(() => expect(document.activeElement).toBe(buy));
  expect(assign).not.toHaveBeenCalled();
});

it("fetches Stripe.js before the server has answered", async () => {
  vi.resetModules();
  const fresh = await import("./embedded-checkout-client");
  serveStripeJs("loads");
  let answer = (_: typeof HOSTED) => {};
  const result = fresh.openStripeCheckout(() => new Promise((resolve) => (answer = resolve)));
  expect(document.head.append).toHaveBeenCalledOnce();
  answer(HOSTED);
  expect(await result).toBe("redirected");
});
