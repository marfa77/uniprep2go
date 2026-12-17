import { examPassAccessLabel, type ExamPassAccessUi } from "@/components/checkout/exam-pass-access-cta";
import {
  CIVIC_API_ERROR_EN,
  getCivicApiErrorCopy,
  type CivicApiErrorCopy,
} from "./civic-mock-api-error-copy";
import { getCivicMockFlowCopy } from "./civic-mock-flow-copy";
import { getCivicSiteNavCopy } from "./civic-mock-site-nav-copy";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";

export type CivicClientErrorKind = "session_load" | "start" | "score" | "key_redeem";

const PRACTICE_UNAVAILABLE_EN = "This practice test is temporarily unavailable.";

function isCivicNonEnglish(locale: MockRunnerUiLocale | null | undefined): locale is MockRunnerUiLocale {
  return Boolean(locale && locale !== "en");
}

function messageStartsWith(message: string | undefined, english: string): boolean {
  if (!message) return false;
  return message === english || message.startsWith(english.slice(0, 24));
}

export function mapApiMessageToLocalized(
  locale: MockRunnerUiLocale,
  code: string | undefined,
  message: string | undefined,
): string | null {
  const api = getCivicApiErrorCopy(locale);
  const nav = getCivicSiteNavCopy(locale);

  if (message === PRACTICE_UNAVAILABLE_EN || messageStartsWith(message, PRACTICE_UNAVAILABLE_EN)) {
    return nav.practiceTestUnavailable;
  }

  if (code === "forbidden") {
    if (messageStartsWith(message, CIVIC_API_ERROR_EN.sessionExpiredRestart)) {
      return api.sessionExpiredRestart;
    }
    return api.startFromLandingFirst;
  }
  if (code === "store") return api.couldNotCheckAttempts;
  if (code === "no_attempts") return api.noAttemptsLeftOnKey;

  const pairs: Array<[keyof CivicApiErrorCopy, string]> = [
    ["startFromLandingFirst", CIVIC_API_ERROR_EN.startFromLandingFirst],
    ["sessionExpiredRestart", CIVIC_API_ERROR_EN.sessionExpiredRestart],
    ["couldNotCheckAttempts", CIVIC_API_ERROR_EN.couldNotCheckAttempts],
    ["stripeKeyInvalid", CIVIC_API_ERROR_EN.stripeKeyInvalid],
    ["mockPassKeyInvalid", CIVIC_API_ERROR_EN.mockPassKeyInvalid],
    ["bankPassKeyInvalid", CIVIC_API_ERROR_EN.bankPassKeyInvalid],
    ["missingAttemptSeed", CIVIC_API_ERROR_EN.missingAttemptSeed],
    ["unlockTemporarilyUnavailable", CIVIC_API_ERROR_EN.unlockTemporarilyUnavailable],
    ["unlockFailedRetry", CIVIC_API_ERROR_EN.unlockFailedRetry],
    ["couldNotReachGumroad", CIVIC_API_ERROR_EN.couldNotReachGumroad],
    ["pasteMockPassKey", CIVIC_API_ERROR_EN.pasteMockPassKey],
    ["pasteBankPassKey", CIVIC_API_ERROR_EN.pasteBankPassKey],
    ["noAttemptsLeftOnKey", CIVIC_API_ERROR_EN.noAttemptsLeftOnKey],
    ["mockPassRefunded", CIVIC_API_ERROR_EN.mockPassRefunded],
    ["bankPassRefunded", CIVIC_API_ERROR_EN.bankPassRefunded],
    ["fullMocksNeedExamPass", CIVIC_API_ERROR_EN.fullMocksNeedExamPass],
  ];

  for (const [key, en] of pairs) {
    if (messageStartsWith(message, en)) {
      return api[key];
    }
  }

  if (message?.includes("Stripe activation key")) return api.stripeKeyInvalid;
  if (message?.includes("Mock Pass license")) return api.mockPassKeyInvalid;
  if (message?.includes("Bank Pass license")) return api.bankPassKeyInvalid;
  if (message?.includes("Mock Pass purchase was refunded")) return api.mockPassRefunded;
  if (message?.includes("Bank Pass purchase was refunded")) return api.bankPassRefunded;

  return null;
}

function genericForKind(locale: MockRunnerUiLocale | null | undefined, kind: CivicClientErrorKind): string {
  const flow = getCivicMockFlowCopy(locale ?? "en");
  switch (kind) {
    case "session_load":
      return flow.sessionLoadFailed;
    case "start":
      return flow.couldNotStartMock;
    case "score":
      return flow.couldNotScoreAttempt;
    case "key_redeem":
      return flow.keyRedeemFailed;
  }
}

/** English pages keep server text; civic non-English never show raw English API messages. */
export function resolveCivicClientErrorMessage(
  locale: MockRunnerUiLocale | null | undefined,
  input: { kind: CivicClientErrorKind; code?: string; message?: string },
): string {
  if (!isCivicNonEnglish(locale)) {
    return (
      input.message ||
      genericForKind(null, input.kind)
    );
  }
  const mapped = mapApiMessageToLocalized(locale, input.code, input.message);
  if (mapped) return mapped;
  return genericForKind(locale, input.kind);
}

export function civicExamPassActiveDisplayLabel(
  locale: MockRunnerUiLocale | null | undefined,
  examPassUnlocked: boolean,
  access: ExamPassAccessUi,
): string {
  if (!examPassUnlocked) {
    return examPassAccessLabel(access) ?? "Exam Pass · active";
  }
  if (isCivicNonEnglish(locale)) {
    return getCivicMockFlowCopy(locale).examPassActiveFallback;
  }
  return examPassAccessLabel(access) ?? "Exam Pass · active";
}