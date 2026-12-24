import type { NextConfig } from "next";
import path from "node:path";
import {
  RETIRED_LANGUAGE_DECK_REDIRECTS,
  buildRetiredLanguageDeckRedirects,
} from "./src/lib/retired-language-decks";
import { DROPPED_DECK_REDIRECTS } from "./src/lib/dropped-decks";
import { PAUSED_MOCK_VERTICALS } from "./src/lib/mock-exams/paused-mocks";

const LEGACY_PASS_PACK_REDIRECTS = [
  {
    source: "/decks/cfa-level-1-pass-pack",
    destination: "/decks/cfa-level-1-anki-deck",
    permanent: true,
  },
  {
    source: "/decks/cfa-level-1-formula-reference-2026",
    destination: "/decks/cfa-level-1-anki-deck",
    permanent: true,
  },
  {
    source: "/decks/cfa-level-2-formula-reference-2026",
    destination: "/decks/cfa-level-2-anki-deck",
    permanent: true,
  },
  {
    source: "/decks/ptcb-2026-pass-pack",
    destination: "/decks/ptcb-pharmacy-technician-anki-deck",
    permanent: true,
  },
  {
    source: "/decks/ptcb-study-guide-2026",
    destination: "/decks/ptcb-pharmacy-technician-anki-deck",
    permanent: true,
  },
] as const;

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  outputFileTracingIncludes: {
    "/api/telegram": ["./src/data/admin-bot/knowledge.json"],
  },
  async redirects() {
    // Social work has no live mock left after the pause, so its hub would be empty.
    const hubFor = (vertical: string) =>
      vertical === "social-work" ? "/mock-exams" : `/mock-exams/v/${vertical}`;
    const pausedMockRedirects = Object.entries(PAUSED_MOCK_VERTICALS).flatMap(([slug, vertical]) => [
      { source: `/mock-exams/${slug}`, destination: hubFor(vertical), permanent: true },
      { source: `/mock-exams/${slug}/:path*`, destination: hubFor(vertical), permanent: true },
    ]);
    return [
      ...pausedMockRedirects,
      // No standalone pricing page — list prices live on the deck catalog.
      {
        source: "/pricing",
        destination: "/decks",
        permanent: true,
      },
      // Duplicate L&H mock retired 2026-10-15 — same exam as the canonical readiness check.
      {
        source: "/mock-exams/life-health-insurance-readiness-check",
        destination: "/mock-exams/life-and-health-insurance-readiness-check",
        permanent: true,
      },
      // Duplicate ExCPT / VTNE SKUs retired 2026-10-15 — same exams as the 120-item canonical banks.
      {
        source: "/mock-exams/nha-excpt-readiness-check",
        destination: "/mock-exams/pharmacy-technician-excpt-readiness-check",
        permanent: true,
      },
      {
        source: "/mock-exams/nha-excpt-readiness-check/:path*",
        destination: "/mock-exams/pharmacy-technician-excpt-readiness-check/:path*",
        permanent: true,
      },
      {
        source: "/mock-exams/vtne-readiness-check",
        destination: "/mock-exams/veterinary-technician-vtne-readiness-check",
        permanent: true,
      },
      {
        source: "/mock-exams/vtne-readiness-check/:path*",
        destination: "/mock-exams/veterinary-technician-vtne-readiness-check/:path*",
        permanent: true,
      },
      {
        source: "/decks/nha-excpt-anki-deck",
        destination: "/decks/pharmacy-technician-excpt-anki-deck",
        permanent: true,
      },
      {
        source: "/decks/vtne-anki-deck",
        destination: "/decks/veterinary-technician-vtne-anki-deck",
        permanent: true,
      },
      {
        source: "/decks/ptcb-anki-deck",
        destination: "/decks/ptcb-pharmacy-technician-anki-deck",
        permanent: true,
      },
      // Language-exam decks moved to Prep2Go — 301 every per-deck URL to the matching landing.
      ...buildRetiredLanguageDeckRedirects(),
      ...LEGACY_PASS_PACK_REDIRECTS,
      // Decks that will not ship: send the old page to the exam's practice test.
      ...Object.entries(DROPPED_DECK_REDIRECTS).flatMap(([slug, destination]) => [
        { source: `/decks/${slug}`, destination, permanent: true },
        { source: `/${slug}.md`, destination, permanent: true },
      ]),
      // Gaivota comics are sold on Prep2Go (Lemon) — same paths there.
      {
        source: "/comics/gaivota-em-portugal",
        destination: "https://www.prep2go.study/comics/gaivota-em-portugal",
        permanent: true,
      },
      {
        source: "/comics/gaivota-em-portugal/:path*",
        destination: "https://www.prep2go.study/comics/gaivota-em-portugal/:path*",
        permanent: true,
      },
      {
        source: "/ciple-a2-anki-deck-for-portuguese-citizenship",
        destination: RETIRED_LANGUAGE_DECK_REDIRECTS["ciple-a2-european-portuguese-anki-deck"],
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
