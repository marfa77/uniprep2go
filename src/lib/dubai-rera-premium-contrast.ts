/**
 * WCAG AA (4.5:1) contrast tokens for Dubai dark chrome — backgrounds and foreground pairs.
 * Used by automated contrast tests; keep in sync with dubai-rera-premium-styles.tsx.
 */

export const DUBAI_PREMIUM_BG_LANDING = "#080c12";
export const DUBAI_PREMIUM_BG_PRACTICE = "#0f141c";
export const DUBAI_PREMIUM_BG_PANEL = "#101820";

export const DUBAI_PREMIUM_FG_BODY = "#f2ebe0";
export const DUBAI_PREMIUM_FG_MUTED = "#d4cdc3";
export const DUBAI_PREMIUM_FG_LINK = "#f0dca8";
export const DUBAI_PREMIUM_FG_HEADING = "#f5edd8";
export const DUBAI_PREMIUM_FG_ACCENT = "#e8d49a";
export const DUBAI_PREMIUM_FG_EYEBROW = "#d4bc7a";

/** Pairs that must meet WCAG AA normal text (4.5:1) on Dubai dark surfaces. */
export const DUBAI_WCAG_FOREGROUND_PAIRS: ReadonlyArray<{
  name: string;
  foreground: string;
  background: string;
}> = [
  { name: "body on landing", foreground: DUBAI_PREMIUM_FG_BODY, background: DUBAI_PREMIUM_BG_LANDING },
  { name: "body on practice", foreground: DUBAI_PREMIUM_FG_BODY, background: DUBAI_PREMIUM_BG_PRACTICE },
  { name: "muted on landing", foreground: DUBAI_PREMIUM_FG_MUTED, background: DUBAI_PREMIUM_BG_LANDING },
  { name: "muted on practice", foreground: DUBAI_PREMIUM_FG_MUTED, background: DUBAI_PREMIUM_BG_PRACTICE },
  { name: "link on landing", foreground: DUBAI_PREMIUM_FG_LINK, background: DUBAI_PREMIUM_BG_LANDING },
  { name: "link on practice", foreground: DUBAI_PREMIUM_FG_LINK, background: DUBAI_PREMIUM_BG_PRACTICE },
  { name: "heading on panel", foreground: DUBAI_PREMIUM_FG_HEADING, background: DUBAI_PREMIUM_BG_PANEL },
  { name: "accent link on panel", foreground: DUBAI_PREMIUM_FG_ACCENT, background: DUBAI_PREMIUM_BG_PANEL },
  { name: "eyebrow on landing", foreground: DUBAI_PREMIUM_FG_EYEBROW, background: DUBAI_PREMIUM_BG_LANDING },
  { name: "footer muted on landing", foreground: DUBAI_PREMIUM_FG_MUTED, background: DUBAI_PREMIUM_BG_LANDING },
  { name: "footer link on landing", foreground: DUBAI_PREMIUM_FG_LINK, background: DUBAI_PREMIUM_BG_LANDING },
  { name: "cream panel body", foreground: "#18140f", background: "#fffaf0" },
  { name: "cream panel muted", foreground: "#4f493e", background: "#fffaf0" },
  { name: "mode toggle on white", foreground: "#5f5749", background: "#ffffff" },
  { name: "mode toggle selected on navy", foreground: "#ffffff", background: "#1f3a5f" },
];

function hexToRgb(hex: string): [number, number, number] {
  const normalized = hex.replace("#", "").trim();
  const value =
    normalized.length === 3
      ? normalized
          .split("")
          .map((c) => c + c)
          .join("")
      : normalized;
  const n = Number.parseInt(value, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function channelLuminance(channel: number): number {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance per WCAG 2.1. */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

export function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = relativeLuminance(foregroundHex);
  const l2 = relativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsWcagAaNormalText(foregroundHex: string, backgroundHex: string, minRatio = 4.5): boolean {
  return contrastRatio(foregroundHex, backgroundHex) >= minRatio;
}