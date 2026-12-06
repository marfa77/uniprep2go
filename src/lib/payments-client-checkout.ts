import {
  publicBankPassCheckoutPath,
  publicExamPassCheckoutPath,
  publicExamPassCheckoutUrl,
  publicExamPassScopeLine,
  publicMockPassCheckoutPath,
  publicMockPassCheckoutUrl,
  publicSiteCheckoutFooterLine,
} from "@/lib/public-buy-surfaces";
import { absoluteUrl } from "@/lib/site";

/** Pass from the server into client components — never read PAYMENTS_PROVIDER in the browser. */
export type ClientPaymentsCheckout = {
  useStripeCheckout: boolean;
};

export type MockExamCheckoutLinks = ClientPaymentsCheckout & {
  /** Exam Pass checkout for this mock SKU. */
  mockPassCheckoutUrl: string;
  examPassCheckoutUrl: string;
  skuFullyOwned: boolean;
};

export type BankPassCheckoutLinks = ClientPaymentsCheckout & {
  bankPassCheckoutUrl: string;
  examPassCheckoutUrl: string;
  skuFullyOwned: boolean;
};

export function resolveMockExamCheckoutLinks(mockSlug: string): MockExamCheckoutLinks {
  const returnPath = `/mock-exams/${mockSlug}`;
  const examPassCheckoutUrl =
    publicExamPassCheckoutPath({ examSlug: mockSlug, returnPath }) ?? publicMockPassCheckoutPath(returnPath);
  return {
    useStripeCheckout: true,
    mockPassCheckoutUrl: examPassCheckoutUrl,
    examPassCheckoutUrl,
    skuFullyOwned: false,
  };
}

export function resolveBankPassCheckoutLinks(examSlug: string): BankPassCheckoutLinks {
  const returnPath = `/mock-exams/${examSlug}/cards`;
  const examPassCheckoutUrl =
    publicExamPassCheckoutPath({ examSlug, returnPath }) ?? publicBankPassCheckoutPath(returnPath);
  return {
    useStripeCheckout: true,
    bankPassCheckoutUrl: examPassCheckoutUrl,
    examPassCheckoutUrl,
    skuFullyOwned: false,
  };
}

/** Canonical exam-pass money URL for JSON-LD / llms facts (absolute). */
export function examPassPublicCheckoutUrl(mockSlug: string): string | null {
  return publicExamPassCheckoutUrl({ examSlug: mockSlug, returnPath: `/mock-exams/${mockSlug}` });
}

/** @deprecated */
export function mockPassPublicCheckoutUrl(returnPath = "/mock-exams"): string {
  const mockSlug = returnPath.match(/^\/mock-exams\/([^/]+)/)?.[1];
  return (
    (mockSlug ? publicExamPassCheckoutUrl({ examSlug: mockSlug, returnPath }) : null) ??
    publicExamPassCheckoutUrl({ returnPath }) ??
    publicMockPassCheckoutUrl(returnPath) ??
    absoluteUrl(publicMockPassCheckoutPath(returnPath))
  );
}

export const mockPassLicenseScopeLine = publicExamPassScopeLine;

export const siteCheckoutProvidersFooterLine = publicSiteCheckoutFooterLine;