"use client";

import { useState, type ReactNode } from "react";
import {
  isInternalStripeCheckoutHref,
  normalizeInternalStripeCheckoutHref,
} from "@/lib/stripe/checkout-href-client";
import { postStripeCheckoutAndRedirect } from "@/lib/stripe/start-checkout-client";

const CHECKOUT_ERROR_MESSAGE =
  "Checkout could not start — try again or email support@uniprep2go.study";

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
  const [error, setError] = useState<string | null>(null);
  const stripePath = normalizeInternalStripeCheckoutHref(checkoutPath);

  if (!isInternalStripeCheckoutHref(checkoutPath)) {
    return (
      <a className={className} href={checkoutPath} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  }

  const activate = async () => {
    if (disabled || busy) return;
    if (!stripePath) {
      setError(CHECKOUT_ERROR_MESSAGE);
      return;
    }
    onActivate?.();
    setBusy(true);
    setError(null);
    try {
      if ((await postStripeCheckoutAndRedirect(stripePath)) === "closed") setBusy(false);
    } catch (cause) {
      const detail =
        cause instanceof Error && cause.message && cause.message !== "Could not start checkout."
          ? cause.message
          : null;
      console.error("[stripe/checkout] client start failed", cause);
      setBusy(false);
      setError(detail ?? CHECKOUT_ERROR_MESSAGE);
    }
  };

  const control =
    variant === "inline-link" ? (
      <button
        className={className}
        disabled={disabled || busy}
        onClick={() => void activate()}
        type="button"
      >
        {children}
      </button>
    ) : (
      <button
        className={className}
        disabled={disabled || busy}
        onClick={() => void activate()}
        type="button"
      >
        {children}
      </button>
    );

  if (!error) {
    return control;
  }

  return (
    <span className="inline-flex max-w-full flex-col items-stretch gap-2">
      {control}
      <span className="text-xs font-medium leading-5 text-[#9b1c1c]" role="alert">
        {error}
      </span>
    </span>
  );
}