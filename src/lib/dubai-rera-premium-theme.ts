/**
 * Dubai RERA premium — WCAG-oriented surface tokens (dark Gulf chrome + light reading panels).
 * Injected via DubaiReraPremiumStyles; keep pairs in dubai-rera-premium-contrast.ts aligned.
 */

/** CSS custom properties + surface rules for [data-dubai-premium]. */
export function dubaiPremiumThemeCss(): string {
  return `
      [data-dubai-premium] {
        --dp-bg: #080c12;
        --dp-fg: #f2ebe0;
        --dp-fg-muted: #d4cdc3;
        --dp-fg-subtle: #c9bfb0;
        --dp-fg-link: #f0dca8;
        --dp-fg-heading: #f5edd8;
        --dp-fg-accent: #e8d49a;
        --dp-border: rgba(201, 169, 98, 0.35);
        color: var(--dp-fg);
      }
      [data-dubai-premium] [data-dubai-surface="light"],
      [data-dubai-premium] [data-dubai-light-surface],
      [data-dubai-premium] [data-mock-sample],
      [data-dubai-premium] [data-deck-sample],
      [data-dubai-premium] details[class*="fffaf0"],
      [data-dubai-premium] :is(section, div, ul, li, article)[class*="fffaf0"],
      [data-dubai-premium] :is(section, div, ul, li, article)[class*="f7f3ea"] {
        --dp-bg: #fffaf0;
        --dp-fg: #18140f;
        --dp-fg-muted: #4f493e;
        --dp-fg-subtle: #5f5749;
        --dp-fg-link: #1f3a5f;
        --dp-fg-heading: #18140f;
        --dp-fg-accent: #1f3a5f;
        --dp-border: rgba(24, 20, 15, 0.12);
      }
      [data-dubai-premium] [data-mock-sample],
      [data-dubai-premium] [data-deck-sample] {
        background-color: var(--dp-bg);
        border: 1px solid var(--dp-border);
        border-radius: 1rem;
        padding: 1.25rem 1.5rem;
      }
      [data-dubai-premium] [data-dubai-surface="dark"] {
        --dp-bg: #0f141c;
      }
      [data-dubai-premium] fieldset.bg-white {
        --dp-fg: #18140f;
        --dp-fg-muted: #5f5749;
        --dp-fg-heading: #18140f;
        --dp-fg-link: #1f3a5f;
        background-color: #ffffff;
        color: var(--dp-fg);
      }
      [data-dubai-premium] #deck-hero-cta {
        --dp-fg: #f2ebe0;
        --dp-fg-muted: #d4cdc3;
        --dp-fg-heading: #f5edd8;
        --dp-fg-accent: #e8d49a;
        --dp-fg-link: #f0dca8;
      }
      [data-dubai-premium] footer {
        --dp-fg-muted: #d4cdc3;
        --dp-fg-subtle: #c9bfb0;
        --dp-fg-link: #f0dca8;
        --dp-fg: #f2ebe0;
      }
      ${surfaceTextRules(
        '[data-dubai-premium] [data-dubai-surface="light"], [data-dubai-premium] [data-dubai-light-surface], [data-dubai-premium] [data-mock-sample], [data-dubai-premium] [data-deck-sample], [data-dubai-premium] details[class*="fffaf0"], [data-dubai-premium] :is(section, div, ul, li, article)[class*="fffaf0"], [data-dubai-premium] :is(section, div, ul, li, article)[class*="f7f3ea"]',
      )}
      ${surfaceTextRules("[data-dubai-premium] footer")}
      ${surfaceTextRules("[data-dubai-premium] #deck-hero-cta")}
      ${surfaceTextRules("[data-dubai-premium] #start-mock")}
      ${surfaceTextRules("[data-dubai-premium] #start-mock fieldset.bg-white")}
      ${darkLegacyClassRemap()}
      ${lightLegacyClassRemap()}
      [data-dubai-premium] #how-it-works > h2 {
        color: #f5edd8 !important;
      }
      [data-dubai-premium] #how-it-works > p a {
        color: #f0dca8 !important;
      }
      [data-dubai-premium] #start-mock fieldset.bg-white label span {
        color: #5f5749 !important;
        background-color: transparent !important;
      }
      [data-dubai-premium] #start-mock fieldset.bg-white label:has(:checked) span {
        color: #ffffff !important;
        background-color: #1f3a5f !important;
      }
      [data-dubai-premium] nav[aria-label] a {
        color: var(--dp-fg-link) !important;
      }
      [data-dubai-premium] nav[aria-label] span[aria-current="page"] {
        color: var(--dp-fg) !important;
      }
      [data-dubai-premium] .dubai-topic-matrix table.max-sm\\:block thead {
        display: none;
      }
      @media (max-width: 639px) {
        [data-dubai-premium] .dubai-topic-matrix tbody tr {
          display: block;
          margin: 0.5rem;
          padding: 0.75rem;
          border-radius: 1rem;
          border: 1px solid rgba(24, 20, 15, 0.1);
          background: #fffaf0;
        }
        [data-dubai-premium] .dubai-topic-matrix tbody td {
          display: block;
          padding: 0.25rem 0;
        }
        [data-dubai-premium] .dubai-topic-matrix tbody td::before {
          content: attr(data-label);
          display: block;
          font-family: ui-monospace, monospace;
          font-size: 0.65rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #7a6e5a;
          margin-bottom: 0.15rem;
        }
      }
      [data-dubai-premium] #certificate {
        --dp-fg: #e0d6c8;
        --dp-fg-muted: #d4cdc3;
        --dp-fg-link: #f0dca8;
      }
      [data-dubai-premium] .text-navy:not(fieldset *) {
        color: var(--dp-fg-accent) !important;
      }
      [data-dubai-premium] hr.border-line {
        border-color: var(--dp-border) !important;
      }
      [data-dubai-premium] :is(button, a).bg-navy,
      [data-dubai-premium] :is(button, a)[class*=" bg-navy "],
      [data-dubai-premium] :is(button, a).peer-checked\\:bg-navy,
      [data-dubai-premium] :is(button, a).bg-navy-deep {
        color: #fffaf0 !important;
      }
      [data-dubai-premium] [data-deck-sticky-checkout] {
        --dp-fg: #18140f;
        --dp-fg-muted: #4f493e;
        --dp-fg-heading: #18140f;
        --dp-fg-link: #1f3a5f;
        color: #18140f;
        background-color: rgb(255 250 240 / 0.95);
      }
      [data-dubai-premium] [data-deck-sticky-checkout] a.border-navy,
      [data-dubai-premium] [data-deck-sticky-checkout] a[class*="border-navy"] {
        color: #1f3a5f !important;
        background-color: #ffffff !important;
      }
      [data-dubai-premium] [data-deck-sticky-checkout] .bg-navy,
      [data-dubai-premium] [data-deck-sticky-checkout] a.bg-navy {
        color: #fffaf0 !important;
      }
      [data-dubai-premium]:not([data-dubai-light-surface]) .text-muted,
      [data-dubai-premium] [data-dubai-surface="dark"] .text-muted,
      [data-dubai-premium] .bg-\\[\\#0f141c\\] .text-muted,
      [data-dubai-premium] .bg-\\[\\#080c12\\] .text-muted {
        color: #d4cdc3 !important;
      }
      [data-dubai-premium]
        :is(p, li, span, label, div, dd, dt, td, th, h1, h2, h3, h4, h5, h6, summary, figcaption):not(a) {
        text-decoration: none !important;
      }
      [data-dubai-premium] footer nav a,
      [data-dubai-premium] footer a {
        color: #f0dca8 !important;
      }
      [data-dubai-premium] footer nav a:hover,
      [data-dubai-premium] footer a:hover {
        color: #f5edd8 !important;
      }
    `;
}

const LIGHT_ENCLAVE =
  ':is([data-dubai-light-surface], [data-mock-sample], [data-deck-sample], details[class*="fffaf0"], :is(section, div, ul, li, article)[class*="fffaf0"], :is(section, div, ul, li, article)[class*="f7f3ea"])';

function darkLegacyClassRemap(): string {
  return `
      [data-dubai-premium] [class*="text-[#5f5749]"],
      [data-dubai-premium] [class*="text-[#4f493e]"],
      [data-dubai-premium] [class*="text-[#7a6e5a]"],
      [data-dubai-premium] [class*="text-[#6d6252]"] {
        color: #d4cdc3 !important;
      }
      [data-dubai-premium] [class*="text-[#18140f]"]:not(button):not([class*="bg-navy"]) {
        color: #f2ebe0 !important;
      }
      [data-dubai-premium] [class*="text-[#1f3a5f]"]:not(button):not([class*="bg-navy"]) {
        color: #e8d49a !important;
      }
      [data-dubai-premium] :is(h1, h2, h3, h4):not(${LIGHT_ENCLAVE} *) {
        color: #f5edd8 !important;
      }
    `;
}

function lightLegacyClassRemap(): string {
  return `
      [data-dubai-premium] ${LIGHT_ENCLAVE} [class*="text-[#5f5749]"],
      [data-dubai-premium] ${LIGHT_ENCLAVE} [class*="text-[#4f493e]"],
      [data-dubai-premium] ${LIGHT_ENCLAVE} [class*="text-[#7a6e5a]"],
      [data-dubai-premium] ${LIGHT_ENCLAVE} [class*="text-[#6d6252]"] {
        color: #4f493e !important;
      }
      [data-dubai-premium] ${LIGHT_ENCLAVE} [class*="text-[#18140f]"] {
        color: #18140f !important;
      }
      [data-dubai-premium] ${LIGHT_ENCLAVE} [class*="text-[#1f3a5f]"] {
        color: #1f3a5f !important;
      }
      [data-dubai-premium] ${LIGHT_ENCLAVE} :is(p, li, span, td, th, h1, h2, h3, h4):not(button):not([class*="text-white"]) {
        color: #18140f !important;
      }
      [data-dubai-premium] ${LIGHT_ENCLAVE} .text-muted {
        color: #4f493e !important;
      }
    `;
}

function surfaceTextRules(scope: string): string {
  const textSel = `:where(p, li, span, td, th, dd, dt, label, summary, figcaption, h1, h2, h3, h4, h5, h6):not(button):not([class*="text-white"]):not(.sr-only)`;
  return `
      ${scope} ${textSel} {
        color: var(--dp-fg) !important;
      }
      ${scope} :is(.text-muted, .text-ink) {
        color: var(--dp-fg-muted) !important;
      }
      ${scope} :is(h1, h2, h3, h4) {
        color: var(--dp-fg-heading) !important;
      }
      ${scope} a[href]:not([class*="bg-"]):not(button):not([role="button"]) {
        color: var(--dp-fg-link) !important;
      }
      ${scope} a[href] :not(a) {
        text-decoration: none !important;
      }
      ${scope} [class*="text-[#18140f]"] {
        color: var(--dp-fg) !important;
      }
      ${scope} [class*="text-[#4f493e]"],
      ${scope} [class*="text-[#5f5749]"],
      ${scope} [class*="text-[#7a6e5a]"],
      ${scope} [class*="text-[#6d6252]"] {
        color: var(--dp-fg-muted) !important;
      }
      ${scope} [class*="text-[#1f3a5f]"]:not(button *):not([class*="bg-navy"] *) {
        color: var(--dp-fg-accent) !important;
      }
      ${scope} [class*="text-[#1f3a5f]"].font-semibold,
      ${scope} [class*="text-navy"] {
        color: var(--dp-fg-accent) !important;
      }
    `;
}