// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, expect, it, vi } from "vitest";
import { ClarityScriptsClient } from "./clarity-scripts-client";

const visit = vi.hoisted(() => ({
  stored: null as string | null,
  path: "/mock-exams",
  hostname: "uniprep2go.study",
}));
vi.mock("next/navigation", () => ({ usePathname: () => visit.path }));
vi.mock("@/lib/cookie-consent", () => ({ readCookieConsent: () => visit.stored }));
// Render script props as inert markup so nothing is fetched.
vi.mock("next/script", () => ({
  default: ({ id, src, children }: { id: string; src?: string; children?: string }) => (
    <i data-id={id} data-src={src}>{children}</i>
  ),
}));

async function render(region: "eu" | "non-eu") {
  const host = document.createElement("div");
  const root = createRoot(host);
  await act(async () => root.render(<ClarityScriptsClient region={region} />));
  const html = host.innerHTML;
  await act(async () => root.unmount());
  return html;
}

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  visit.path = "/mock-exams";
  visit.hostname = "uniprep2go.study";
  vi.stubGlobal("location", { hostname: visit.hostname });
});

it.each([
  ["non-eu", null, "granted"],
  ["non-eu", "rejected", "denied"],
  ["eu", null, "denied"],
  ["eu", "rejected", "denied"],
  ["eu", "accepted", "granted"],
] as const)("%s visitor with choice %s gets Clarity with cookies %s", async (region, stored, signal) => {
  visit.stored = stored;
  const html = await render(region);
  expect(html).toContain("clarity.ms/tag/");
  expect(html).toContain(`"analytics_Storage":"${signal}"`);
});

it("stays off in /admin", async () => {
  visit.path = "/admin/stats";
  expect(await render("non-eu")).toBe("");
});

it("stays off on localhost", async () => {
  visit.hostname = "localhost";
  vi.stubGlobal("location", { hostname: visit.hostname });
  expect(await render("non-eu")).toBe("");
});
