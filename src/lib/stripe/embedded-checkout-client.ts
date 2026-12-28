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

/** Shows the checkout over the page and resolves when the buyer closes it. */
function showCheckoutWindow(checkout: EmbeddedCheckout): Promise<void> {
  return new Promise((resolve) => {
    const pageOverflow = document.body.style.overflow;
    // Only what is on the page now: Stripe may add its own bank confirmation window later.
    const page = [...document.body.children].filter(
      (element): element is HTMLElement => element instanceof HTMLElement && !element.inert,
    );

    const overlay = document.createElement("div");
    overlay.className = "fixed inset-0 z-[100] overflow-y-auto bg-[#18140f]/60 sm:px-4 sm:py-8";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Checkout");

    const panel = document.createElement("div");
    panel.className = "mx-auto min-h-full w-full max-w-[1000px] bg-white pb-6 sm:min-h-0 sm:rounded-[8px]";
    const bar = document.createElement("div");
    bar.className = "sticky top-0 z-10 flex justify-end bg-white p-2 sm:rounded-[8px]";
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    close.className =
      "min-h-11 rounded-[6px] px-4 font-semibold text-navy hover:bg-[#f3efe5] focus-visible:outline-2 focus-visible:outline-navy";
    const mount = document.createElement("div");
    mount.className = "min-h-[420px]";
    bar.append(close);
    panel.append(bar, mount);
    overlay.append(panel);

    const finish = () => {
      document.removeEventListener("keydown", onKeyDown);
      checkout.destroy();
      overlay.remove();
      page.forEach((element) => (element.inert = false));
      document.body.style.overflow = pageOverflow;
      resolve();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };

    document.body.append(overlay);
    try {
      checkout.mount(mount);
    } catch (error) {
      overlay.remove();
      throw error;
    }
    page.forEach((element) => (element.inert = true));
    document.body.style.overflow = "hidden";
    close.addEventListener("click", finish);
    document.addEventListener("keydown", onKeyDown);
    close.focus();
  });
}

/**
 * Opens the payment over the current page. Falls back to Stripe's own page when the window is
 * switched off on the server or Stripe.js is blocked.
 */
export async function openStripeCheckout(
  start: (embedded: boolean) => Promise<CheckoutStart>,
): Promise<"closed" | "redirected"> {
  const opener = document.activeElement;
  let session = await start(true);
  await waitForBeginCheckoutConversion();
  if (session.clientSecret && session.publishableKey) {
    const { clientSecret, publishableKey } = session;
    try {
      const checkout = await withTimeout(
        loadStripeJs().then((stripe) => stripe(publishableKey).initEmbeddedCheckout({ clientSecret })),
      );
      await showCheckoutWindow(checkout);
      // The buy button is disabled until the caller hears that the window closed.
      window.setTimeout(() => {
        if (opener instanceof HTMLElement) opener.focus();
      }, 50);
      return "closed";
    } catch (error) {
      console.error("[stripe/checkout] window failed, using Stripe's page", error);
      session = await start(false);
    }
  }
  if (!session.url) throw new Error("Could not start checkout.");
  window.location.assign(session.url);
  return "redirected";
}
