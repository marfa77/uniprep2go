"use client";

import { useState, type ReactNode } from "react";
import { isInternalStripeCheckoutHref } from "@/lib/stripe/checkout-url";
import { postStripeCheckoutAndRedirect } from "@/lib/stripe/start-checkout-client";

type InternalStripeCheckoutCtaProps = {
  checkoutPath: string;
  className: string;
  children: ReactNode;
  /** Fires before the POST; use for analytics. */
  onActivate?: () => void;
  disabled?: boolean;
  /** Render as inline underline link (e.g. in prose). */
  variant?: "button" | "inline-link";
};

export function InternalStripeCheckoutCta({
  checkoutPath,
  className,
  children,
  onActivate,
  disabled,
  variant = "button",
}: InternalStripeCheckoutCtaProps) {
  const [busy, setBusy] = useState(false);

  if (!isInternalStripeCheckoutHref(checkoutPath)) {
    return (
      <a className={className} href={checkoutPath} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  }

  const activate = async () => {
    if (disabled || busy) return;
    onActivate?.();
    setBusy(true);
    try {
      await postStripeCheckoutAndRedirect(checkoutPath);
    } catch (error) {
      console.error("[stripe/checkout] client start failed", error);
      setBusy(false);
    }
  };

  if (variant === "inline-link") {
    return (
      <button
        className={className}
        disabled={disabled || busy}
        onClick={() => void activate()}
        type="button"
      >
        {children}
      </button>
    );
  }

  return (
    <button
      className={className}
      disabled={disabled || busy}
      onClick={() => void activate()}
      type="button"
    >
      {children}
    </button>
  );
}