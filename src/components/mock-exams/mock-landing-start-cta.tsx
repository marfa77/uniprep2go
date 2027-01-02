"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { btnFocus, cx } from "@/lib/ui-button-classes";

export type MockLandingStartCtaProps = {
  id?: string;
  label: string;
  /** Short line under the inline button, e.g. question count + signup. */
  hint?: string;
  onClick: () => void;
  disabled: boolean;
  starting: boolean;
  /** Fixed bottom duplicate on narrow screens (hidden from `sm` up). */
  stickyOnMobile?: boolean;
  className?: string;
};

const primaryClass = cx(
  "min-h-[52px] w-full rounded-[6px] bg-navy px-3 text-base font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60",
  btnFocus,
);

function StartButton({
  buttonId,
  label,
  onClick,
  disabled,
  starting,
}: {
  buttonId?: string;
  label: string;
  onClick: () => void;
  disabled: boolean;
  starting: boolean;
}) {
  return (
    <button
      type="button"
      id={buttonId}
      onClick={onClick}
      disabled={disabled || starting}
      aria-busy={starting}
      className={primaryClass}
    >
      {starting ? "Starting…" : label}
    </button>
  );
}

export function MockLandingStartCta({
  id = "mock-landing-start-btn",
  label,
  hint,
  onClick,
  disabled,
  starting,
  stickyOnMobile = true,
  className,
}: MockLandingStartCtaProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const sticky =
    stickyOnMobile && mounted && !disabled
      ? createPortal(
          <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-[#f8f5ed]/95 px-5 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:hidden">
            <div className="mx-auto max-w-2xl">
              <StartButton
                buttonId={`${id}-sticky`}
                label={label}
                disabled={disabled}
                onClick={onClick}
                starting={starting}
              />
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className={className}>
      <StartButton
        buttonId={id}
        label={label}
        disabled={disabled}
        onClick={onClick}
        starting={starting}
      />
      {hint ? (
        <p
          className="mt-2 text-center text-[13px] leading-snug text-muted"
          id={`${id}-hint`}
        >
          {hint}
        </p>
      ) : null}
      {sticky}
      {/* Room for the fixed bar so the disclaimer is not hidden behind it. */}
      {stickyOnMobile ? <div className="h-2 sm:hidden" aria-hidden /> : null}
    </div>
  );
}