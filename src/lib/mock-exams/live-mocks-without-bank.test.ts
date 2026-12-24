import { describe, expect, it } from "vitest";
import { getAllMockExams } from "./configs";
import { LIVE_MOCKS_WITHOUT_BANK } from "./live-mocks-without-bank";
import { isMockExamRunnable } from "./question-bank";

describe("LIVE_MOCKS_WITHOUT_BANK", () => {
  it("lists exactly the live mocks whose bank cannot fill a session", () => {
    const actual = getAllMockExams()
      .filter((mock) => mock.status === "live" && !isMockExamRunnable(mock.slug))
      .map((mock) => mock.slug);
    expect([...LIVE_MOCKS_WITHOUT_BANK].sort()).toEqual(actual.sort());
  });
});
