import { dubaiPremiumThemeCss } from "@/lib/dubai-rera-premium-theme";

/** Scoped contrast tokens — active under [data-dubai-premium] (landing + practice + deck). */
export function DubaiReraPremiumStyles() {
  return <style>{dubaiPremiumThemeCss()}</style>;
}