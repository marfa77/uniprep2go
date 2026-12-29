import { trackFunnelEvent } from "@/components/funnel-tracker";
import { waitForBeginCheckoutConversion } from "@/lib/gtag";

/** What the server returns: a client secret for the window, or the address of Stripe's own page. */
export type CheckoutStart = { url?: string | null; clientSecret?: string | null; publishableKey?: string | null };

type EmbeddedCheckout = { mount: (element: HTMLElement) => void; destroy: () => void };
type StripeJs = (key: string) => {
  initEmbeddedCheckout: (options: { clientSecret: string }) => Promise<EmbeddedCheckout>;
};

// Must match the API version in ./client.ts.
const STRIPE_JS_URL = "https://js.stripe.com/basil/stripe.js";
const LOAD_TIMEOUT_MS = 10_000;
const LOADING_NOTE_MAX_MS = 8_000;

/** The page path on the event says which exam it was. Counting must never get in the way of a payment. */
function trackStep(name: "checkout_form_shown" | "checkout_window_closed" | "checkout_failed", detail: string) {
  try {
    trackFunnelEvent({ name, deckSlug: "unknown-product", source: `checkout:${detail}` });
  } catch (error) {
    console.error("[stripe/checkout] step not counted", error);
  }
}

let stripeJs: Promise<StripeJs> | null = null;

function loadStripeJs(): Promise<StripeJs> {
  stripeJs ??= new Promise<StripeJs>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = STRIPE_JS_URL;
    script.onload = () => {
      const loaded = (window as Window & { Stripe?: StripeJs }).Stripe;
      if (loaded) resolve(loaded);
      else reject(new Error("Stripe.js did not start"));
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Stripe.js did not load"));
    };
    document.head.append(script);
  }).catch((error) => {
    stripeJs = null;
    throw error;
  });
  return stripeJs;
}

function withTimeout<T>(promise: Promise<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("Stripe.js timed out")), LOAD_TIMEOUT_MS);
    promise.then(resolve, reject).finally(() => window.clearTimeout(timer));
  });
}

/** Opens an empty checkout window over the page at once, so the buyer sees that the click worked. */
function openCheckoutWindow() {
  const pageOverflow = document.body.style.overflow;
  // Only what is on the page now: Stripe may add its own bank confirmation window later.
  const page = [...document.body.children].filter(
    (element): element is HTMLElement => element instanceof HTMLElement && !element.inert,
  );
  let checkout: EmbeddedCheckout | null = null;
  let isOpen = true;
  let reportClosed = () => {};
  const closed = new Promise<void>((resolve) => (reportClosed = resolve));

  const overlay = document.createElement("div");
  overlay.className = "fixed inset-0 z-[100] overflow-y-auto bg-[#18140f]/60 sm:px-4 sm:py-8";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Checkout");
  const panel = document.createElement("div");
  panel.className = "relative mx-auto min-h-full w-full max-w-[1000px] bg-white pb-6 sm:min-h-0 sm:rounded-[8px]";
  const bar = document.createElement("div");
  bar.className = "sticky top-0 z-10 flex justify-end bg-white p-2 sm:rounded-[8px]";
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = "Close";
  closeButton.className =
    "min-h-11 rounded-[6px] px-4 font-semibold text-navy hover:bg-[#f3efe5] focus-visible:outline-2 focus-visible:outline-navy";
  const loading = document.createElement("p");
  loading.className = "pointer-events-none absolute inset-x-0 top-40 px-6 text-center text-lg text-muted";
  loading.setAttribute("role", "status");
  loading.textContent = "Loading secure payment…";
  const mount = document.createElement("div");
  mount.className = "min-h-[420px]";
  bar.append(closeButton);
  panel.append(bar, mount, loading);
  overlay.append(panel);

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    document.removeEventListener("keydown", onKeyDown);
    checkout?.destroy();
    overlay.remove();
    page.forEach((element) => (element.inert = false));
    document.body.style.overflow = pageOverflow;
    reportClosed();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") close();
  };

  document.body.append(overlay);
  page.forEach((element) => (element.inert = true));
  document.body.style.overflow = "hidden";
  closeButton.addEventListener("click", close);
  document.addEventListener("keydown", onKeyDown);
  closeButton.focus();

  return {
    close,
    closed,
    isOpen: () => isOpen,
    show(ready: EmbeddedCheckout) {
      checkout = ready;
      ready.mount(mount);
      // Stripe does not say when the form is drawn. Its frame starts at a fixed height and changes
      // it once the form is in.
      const hideLoading = () => {
        observer.disconnect();
        window.clearTimeout(timer);
        loading.remove();
      };
      let firstHeight = 0;
      const observer = new ResizeObserver(() => {
        const height = mount.querySelector("iframe")?.offsetHeight ?? 0;
        if (firstHeight && height !== firstHeight) hideLoading();
        else firstHeight = height;
      });
      observer.observe(mount);
      const timer = window.setTimeout(hideLoading, LOADING_NOTE_MAX_MS);
    },
  };
}

/**
 * Opens the payment over the current page. Falls back to Stripe's own page when the window is
 * switched off on the server or Stripe.js is blocked.
 */
export async function openStripeCheckout(
  start: (embedded: boolean) => Promise<CheckoutStart>,
): Promise<"closed" | "redirected"> {
  const opener = document.activeElement;
  const view = openCheckoutWindow();
  let formShown = false;
  const returnFocus = () =>
    // The buy button is disabled until the caller hears that the window closed.
    window.setTimeout(() => {
      if (opener instanceof HTMLElement) opener.focus();
    }, 50);

  try {
    // Fetch Stripe.js while the server creates the session: each takes a second or more.
    // A failure is handled below, where the loader is asked again.
    void loadStripeJs().catch(() => {});
    let session = await start(true);
    const conversionSent = waitForBeginCheckoutConversion();
    if (view.isOpen() && session.clientSecret && session.publishableKey) {
      const { clientSecret, publishableKey } = session;
      try {
        const checkout = await withTimeout(
          loadStripeJs().then((stripe) => stripe(publishableKey).initEmbeddedCheckout({ clientSecret })),
        );
        if (view.isOpen()) {
          view.show(checkout);
          formShown = true;
          trackStep("checkout_form_shown", "window");
        } else checkout.destroy();
        await view.closed;
      } catch (error) {
        console.error("[stripe/checkout] window failed, using Stripe's page", error);
        if (view.isOpen()) session = await start(false);
      }
    }
    if (!view.isOpen()) {
      trackStep("checkout_window_closed", formShown ? "after_form" : "while_loading");
      returnFocus();
      return "closed";
    }
    if (!session.url) throw new Error("Could not start checkout.");
    // Only leaving the page could cut the conversion ping short.
    await conversionSent;
    trackStep("checkout_form_shown", "stripe_page");
    window.location.assign(session.url);
    // Going back from Stripe's page can restore this one as it was left.
    window.addEventListener("pagehide", view.close, { once: true });
    return "redirected";
  } catch (error) {
    const wasOpen = view.isOpen();
    view.close();
    returnFocus();
    // The buyer already closed the window, so there is nothing to report.
    if (!wasOpen) {
      trackStep("checkout_window_closed", "while_loading");
      return "closed";
    }
    trackStep("checkout_failed", "not_started");
    throw error;
  }
}
