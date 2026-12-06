import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getLocalStorage,
  safeLocalGet,
  safeLocalSet,
  safeParseJson,
  safeSessionGet,
} from "./safe-storage";

describe("safe-storage", () => {
  const originalWindow = globalThis.window;

  afterEach(() => {
    if (originalWindow === undefined) {
      // @ts-expect-error restore test stub
      delete globalThis.window;
    } else {
      vi.stubGlobal("window", originalWindow);
    }
  });

  it("returns null when the localStorage getter throws SecurityError", () => {
    vi.stubGlobal("window", {
      get localStorage() {
        throw new DOMException("The operation is insecure.", "SecurityError");
      },
      get sessionStorage() {
        throw new DOMException("The operation is insecure.", "SecurityError");
      },
    });

    expect(getLocalStorage()).toBeNull();
    expect(safeLocalGet("uniprep2go:firstTouch")).toBeNull();
    expect(() => safeLocalSet("key", "value")).not.toThrow();
    expect(safeSessionGet("key")).toBeNull();
  });

  it("safeParseJson returns null on invalid JSON", () => {
    expect(safeParseJson("{not json")).toBeNull();
    expect(safeParseJson(null)).toBeNull();
    expect(safeParseJson('{"a":1}')).toEqual({ a: 1 });
  });
});