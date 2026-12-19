import { afterEach, describe, expect, it, vi } from "vitest";
import { writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { ensureGumroadAccessToken, resolveGumroadAccessToken } from "./gumroad-auth.mjs";

// Never read a developer's CLI credentials or write into the real checkout.
vi.mock("node:fs", () => ({
  existsSync: () => false,
  readFileSync: vi.fn(),
  writeFileSync: vi.fn(),
}));
vi.mock("node:child_process", () => ({ execSync: vi.fn(() => "test-only-cli-value\n") }));

describe("gumroad auth resolution", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("prefers an existing environment value without calling the CLI or persisting it", () => {
    vi.stubEnv("GUMROAD_ACCESS_TOKEN", "test-only-env-value");
    expect(resolveGumroadAccessToken()).toEqual({ token: "test-only-env-value", source: "env" });
    ensureGumroadAccessToken({ persist: true });
    expect(execSync).not.toHaveBeenCalled();
    expect(writeFileSync).not.toHaveBeenCalled();
  });

  it("persists CLI tokens into .env.local when missing", () => {
    vi.stubEnv("GUMROAD_ACCESS_TOKEN", undefined);
    expect(ensureGumroadAccessToken({ persist: true }).source).toBe("cli-command");
    expect(writeFileSync).toHaveBeenCalledWith(
      expect.stringMatching(/\.env\.local$/),
      "GUMROAD_ACCESS_TOKEN=test-only-cli-value\n",
      { encoding: "utf8", mode: 0o600 },
    );
  });
});
