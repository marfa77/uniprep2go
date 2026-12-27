// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { readCertificateClaims, saveCertificateName } from "@/lib/certificates/certificate-claims";
import { CertificateEarnedCard } from "./certificate-earned-card";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
afterEach(() => vi.unstubAllGlobals());

it("saves the claim, fills in the last name and shows the finished certificate", async () => {
  const saved = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
  });
  saveCertificateName("Maria Gonzalez");
  const fetchMock = vi.fn(async () => Response.json({
    ok: true,
    certificate: { id: "UP-7K3M-9QXA", name: "Maria Gonzalez", examTitle: "AAPC CPC Practice Test", score: 87 },
  }));
  vi.stubGlobal("fetch", fetchMock);
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  const claim = { id: "UP-7K3M-9QXA", key: "k" };
  await act(async () => root.render(<CertificateEarnedCard claim={claim} examSlug="aapc-cpc-readiness-check" locale="en" />));

  expect(readCertificateClaims()).toEqual([{ ...claim, examSlug: "aapc-cpc-readiness-check" }]);
  expect(host.querySelector("input")!.value).toBe("Maria Gonzalez");
  await act(async () => host.querySelector("form")!.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));

  expect(fetchMock).toHaveBeenCalledWith("/api/certificates/UP-7K3M-9QXA", expect.objectContaining({ method: "POST" }));
  expect(host.querySelector("a")!.getAttribute("href")).toBe("/certificates/UP-7K3M-9QXA");
  expect(host.querySelector("img")!.getAttribute("src")).toContain("/certificates/UP-7K3M-9QXA/image");
  await act(async () => root.unmount());
});
