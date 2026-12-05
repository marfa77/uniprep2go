import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/stripe/checkout", () => {
  it("redirects without creating a session", async () => {
    const request = new Request(
      "https://uniprep2go.study/api/stripe/checkout?kind=mock_pass&returnPath=%2Fmock-exams%2Fcfa-level-1-readiness-check",
      { method: "GET" },
    );
    const response = await GET(request);
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe(
      "https://uniprep2go.study/mock-exams/cfa-level-1-readiness-check",
    );
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
  });
});