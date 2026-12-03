import {
  publicBankPassCheckoutPath,
  publicMockPassCheckoutPath,
  publicMockPassCheckoutUrl,
  publicMockPassScopeLine,
  publicSiteCheckoutFooterLine,
} from "@/lib/public-buy-surfaces";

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
  const returnPath = `/mock-exams/${mockSlug}`;
  return {
    useStripeCheckout: true,
    mockPassCheckoutUrl: publicMockPassCheckoutPath(returnPath),
  };
}

export function resolveBankPassCheckoutLinks(examSlug: string): BankPassCheckoutLinks {
  const returnPath = `/mock-exams/${examSlug}/cards`;
  return {
    useStripeCheckout: true,
    bankPassCheckoutUrl: publicBankPassCheckoutPath(returnPath),
  };
}

/** Canonical mock-pass money URL for JSON-LD / llms facts (absolute). */
export const mockPassPublicCheckoutUrl = publicMockPassCheckoutUrl;

export const mockPassLicenseScopeLine = publicMockPassScopeLine;

export const siteCheckoutProvidersFooterLine = publicSiteCheckoutFooterLine;