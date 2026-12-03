import { BANK_PASS_CHECKOUT_URL } from "@/lib/mock-exams/bank-pass";
import { MOCK_PASS_CHECKOUT_URL } from "@/lib/mock-exams/mock-pass";
import { isStripePayments } from "@/lib/payments-provider";
import { absoluteUrl } from "@/lib/site";
import { stripeCheckoutStartPath } from "@/lib/stripe/checkout-url";

/** Pass from the server into client components — never read PAYMENTS_PROVIDER in the browser. */
export type ClientPaymentsCheckout = {
  useStripeCheckout: boolean;
};

export type MockExamCheckoutLinks = ClientPaymentsCheckout & {
  mockPassCheckoutUrl: string;
};

export type BankPassCheckoutLinks = ClientPaymentsCheckout & {
  bankPassCheckoutUrl: string;
};

export function resolveMockExamCheckoutLinks(mockSlug: string): MockExamCheckoutLinks {
  const useStripeCheckout = isStripePayments();
  const returnPath = `/mock-exams/${mockSlug}`;
  return {
    useStripeCheckout,
    mockPassCheckoutUrl: useStripeCheckout
      ? stripeCheckoutStartPath({ kind: "mock_pass", returnPath })
      : MOCK_PASS_CHECKOUT_URL,
  };
}

export function resolveBankPassCheckoutLinks(examSlug: string): BankPassCheckoutLinks {
  const useStripeCheckout = isStripePayments();
  const returnPath = `/mock-exams/${examSlug}/cards`;
  return {
    useStripeCheckout,
    bankPassCheckoutUrl: useStripeCheckout
      ? stripeCheckoutStartPath({ kind: "bank_pass", returnPath })
      : BANK_PASS_CHECKOUT_URL,
  };
}

/** Canonical mock-pass money URL for JSON-LD / llms facts (absolute). */
export function mockPassPublicCheckoutUrl(): string {
  if (!isStripePayments()) {
    return "https://pixidstudio.gumroad.com/l/uniprep-mock-pass";
  }
  return absoluteUrl(stripeCheckoutStartPath({ kind: "mock_pass", returnPath: "/mock-exams" }));
}

export function mockPassLicenseScopeLine(): string {
  return isStripePayments()
    ? "Any UniPrep2Go mock, Exam or Learn mode; activation key from checkout works on any device"
    : "Any UniPrep2Go mock, Exam or Learn mode; Gumroad license key works on any device";
}

export function siteCheckoutProvidersFooterLine(): string {
  return isStripePayments()
    ? "Stripe on uniprep2go.study for Mock Pass, Bank Pass, decks, and catalog checkout. Legacy Gumroad license keys still unlock."
    : "Gumroad, Lemon Squeezy, and the Prep2Go Immigration App Store";
}