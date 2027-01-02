import type { ReactNode } from "react";
import { dubaiPremium } from "@/lib/dubai-rera-broker-premium";

export function DubaiReraPremiumPanel({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      className={`${dubaiPremium.card} ${dubaiPremium.cardInset} ${className}`.trim()}
      id={id}
    >
      {children}
    </div>
  );
}