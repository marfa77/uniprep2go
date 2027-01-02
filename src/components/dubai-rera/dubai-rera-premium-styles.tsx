/** Scoped contrast overrides — active under [data-dubai-premium]. */
export function DubaiReraPremiumStyles() {
  return (
    <style>{`
      [data-dubai-premium] { color: #e0d6c8; }
      [data-dubai-premium] [class*="18140f"],
      [data-dubai-premium] [class*="4f493e"],
      [data-dubai-premium] [class*="5f5749"] {
        color: #e0d6c8 !important;
      }
      [data-dubai-premium] [class*="1f3a5f"]:not(button):not([class*="btn"]) {
        color: #e8d49a !important;
      }
      [data-dubai-premium] .text-muted,
      [data-dubai-premium] [class*="text-muted"] {
        color: #e0d6c8 !important;
      }
      [data-dubai-premium] #start-mock a:not(.bg-navy):not([class*="btn"]),
      [data-dubai-premium] #start-mock summary,
      [data-dubai-premium] header a[href="#start-mock"] {
        color: #e8d49a !important;
      }
      [data-dubai-premium] h2,
      [data-dubai-premium] h3,
      [data-dubai-premium] summary {
        color: #f0dca8 !important;
      }
      [data-dubai-premium] a {
        text-decoration-color: rgba(232, 212, 154, 0.45);
      }
      [data-dubai-premium] [data-mock-sample],
      [data-dubai-premium] [data-deck-sample] {
        color: #18140f !important;
      }
      [data-dubai-premium] [data-mock-sample] *,
      [data-dubai-premium] [data-deck-sample] * {
        color: inherit !important;
      }
      [data-dubai-premium] [data-mock-sample] .text-muted,
      [data-dubai-premium] [data-deck-sample] .text-muted {
        color: #4f493e !important;
      }
      [data-dubai-premium] #start-mock dt {
        color: #b8954a !important;
      }
      [data-dubai-premium] #start-mock dd {
        color: #18140f !important;
      }
      [data-dubai-premium] #start-mock .text-sm {
        color: #4f493e !important;
      }
      [data-dubai-premium-practice] header {
        border-bottom-color: rgba(201, 169, 98, 0.25) !important;
        background: #0f141c !important;
      }
      [data-dubai-premium-practice] header a.font-serif {
        color: #f2ebe0 !important;
      }
    `}</style>
  );
}