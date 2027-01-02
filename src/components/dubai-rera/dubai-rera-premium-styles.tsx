/** Scoped contrast overrides — active under [data-dubai-premium] (landing + practice + deck). */
export function DubaiReraPremiumStyles() {
  return (
    <style>{`
      [data-dubai-premium] {
        color: #f2ebe0;
      }
      [data-dubai-premium] a:not([class*="bg-"]):not(button):not([role="button"]) {
        color: #f0dca8 !important;
        text-decoration: underline;
        text-underline-offset: 0.2em;
        text-decoration-color: rgba(240, 220, 168, 0.55);
      }
      [data-dubai-premium] a:not([class*="bg-"]):hover {
        color: #f5edd8 !important;
      }
      [data-dubai-premium] .text-muted,
      [data-dubai-premium] [class*="4f493e"],
      [data-dubai-premium] [class*="5f5749"] {
        color: #d4cdc3 !important;
      }
      [data-dubai-premium] [class*="18140f"]:not(button):not([class*="bg-navy"]):not(fieldset *),
      [data-dubai-premium] .text-ink:not(fieldset *) {
        color: #f2ebe0 !important;
      }
      [data-dubai-premium] [class*="7a6e5a"] {
        color: #d9d0c4 !important;
      }
      [data-dubai-premium] [class*="1f3a5f"]:not(button):not([class*="btn"]):not([class*="bg-navy"]) {
        color: #e8d49a !important;
      }
      [data-dubai-premium] h1:not([data-mock-sample] *):not([data-deck-sample] *),
      [data-dubai-premium] h2:not([data-mock-sample] *):not([data-deck-sample] *),
      [data-dubai-premium] h3:not([data-mock-sample] *):not([data-deck-sample] *),
      [data-dubai-premium] summary:not([data-mock-sample] *) {
        color: #f5edd8 !important;
      }
      [data-dubai-premium] nav[aria-label] {
        color: #c9bfb0 !important;
      }
      [data-dubai-premium] nav[aria-label] a {
        color: #f0dca8 !important;
      }
      [data-dubai-premium] nav[aria-label] span[aria-current="page"] {
        color: #f2ebe0 !important;
      }
      [data-dubai-premium] #start-mock {
        color: #f2ebe0;
      }
      [data-dubai-premium] #start-mock .text-muted,
      [data-dubai-premium] #start-mock #mode-caption,
      [data-dubai-premium] #start-mock details p.text-muted {
        color: #d4cdc3 !important;
      }
      [data-dubai-premium] #start-mock details.text-navy,
      [data-dubai-premium] #start-mock details summary {
        color: #f5edd8 !important;
      }
      [data-dubai-premium] #start-mock a {
        color: #f0dca8 !important;
      }
      [data-dubai-premium] #start-mock hr.border-line {
        border-color: rgba(201, 169, 98, 0.35);
      }
      [data-dubai-premium] #start-mock fieldset.bg-white {
        color: #18140f;
      }
      [data-dubai-premium] #start-mock fieldset.bg-white .text-muted {
        color: #5f5749 !important;
      }
      [data-dubai-premium] #start-mock fieldset.bg-white .peer-checked\\:text-white {
        color: #fff !important;
      }
      [data-dubai-premium] [data-mock-sample],
      [data-dubai-premium] [data-deck-sample] {
        color: #18140f !important;
      }
      [data-dubai-premium] [data-mock-sample] *,
      [data-dubai-premium] [data-deck-sample] * {
        color: inherit;
      }
      [data-dubai-premium] [data-mock-sample] .text-muted,
      [data-dubai-premium] [data-deck-sample] .text-muted {
        color: #4f493e !important;
      }
      [data-dubai-premium] #start-mock dt {
        color: #c9a962 !important;
      }
      [data-dubai-premium] #start-mock dd {
        color: #18140f !important;
      }
      [data-dubai-premium] #certificate p,
      [data-dubai-premium] #certificate a {
        color: #e0d6c8 !important;
      }
      [data-dubai-premium] #certificate a {
        color: #f0dca8 !important;
        text-decoration: underline;
      }
    `}</style>
  );
}