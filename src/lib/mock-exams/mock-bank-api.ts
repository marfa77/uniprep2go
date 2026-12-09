import { MOCK_PRACTICE_UNAVAILABLE_MESSAGE } from "./mock-bank-availability";

export function mockBankUnavailableJson(status = 503) {
  return Response.json(
    { ok: false, code: "bank_unavailable", message: MOCK_PRACTICE_UNAVAILABLE_MESSAGE },
    { status },
  );
}