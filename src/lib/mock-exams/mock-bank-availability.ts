export const MOCK_PRACTICE_UNAVAILABLE_MESSAGE =
  "This practice test is temporarily unavailable.";

export type LiveQuestionBankFailureReason =
  | "missing_credentials"
  | "rpc_error"
  | "not_ready"
  | "not_runnable"
  | "insufficient_serveable";

export function logLiveQuestionBankFailure(
  slug: string,
  reason: LiveQuestionBankFailureReason,
  detail?: string,
) {
  const suffix = detail ? `: ${detail}` : "";
  console.error(`[live-mock-bank] ${slug} ${reason}${suffix}`);
}