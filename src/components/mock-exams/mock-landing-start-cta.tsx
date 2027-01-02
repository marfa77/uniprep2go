"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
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
  /** Sticky bar surface (default light practice page). */
  stickyBarClassName?: string;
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

const STICKY_PAD_VAR = "--mock-sticky-cta-pad";
/** Hide sticky before footer links scroll under the fixed bar. */
const FOOTER_STICKY_ROOT_MARGIN_BOTTOM_PX = 88;

export function MockLandingStartCta({
  id = "mock-landing-start-btn",
  label,
  hint,
  onClick,
  disabled,
  starting,
  stickyOnMobile = true,
  className,
  stickyBarClassName = "border-t border-line bg-[#f8f5ed]/95 backdrop-blur-sm",
}: MockLandingStartCtaProps) {
  const [mounted, setMounted] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const inlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || !stickyOnMobile || disabled) {
      setShowSticky(false);
      return;
    }
    const inline = inlineRef.current;
    if (!inline) return;

    const footer = document.querySelector("footer");
    const observers: IntersectionObserver[] = [];
    const visible = { inline: false, footer: false };

    const footerInStickyZone = () => {
      if (!footer) return false;
      const top = footer.getBoundingClientRect().top;
      return top < window.innerHeight - FOOTER_STICKY_ROOT_MARGIN_BOTTOM_PX;
    };

    const sync = () => {
      const footerNear = visible.footer || footerInStickyZone();
      setShowSticky(!visible.inline && !footerNear);
    };

    const inlineObs = new IntersectionObserver(
      (entries) => {
        visible.inline = entries.some((e) => e.isIntersecting);
        sync();
      },
      { root: null, threshold: 0.12 },
    );
    inlineObs.observe(inline);
    observers.push(inlineObs);

    if (footer) {
      const footerTarget = footer.querySelector("nav") ?? footer;
      const footerObs = new IntersectionObserver(
        (entries) => {
          visible.footer = entries.some((e) => e.isIntersecting);
          sync();
        },
        {
          root: null,
          threshold: 0,
          rootMargin: `0px 0px -${FOOTER_STICKY_ROOT_MARGIN_BOTTOM_PX}px 0px`,
        },
      );
      footerObs.observe(footerTarget);
      observers.push(footerObs);
    } else {
      visible.footer = false;
    }
    const onScroll = () => sync();
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [disabled, mounted, stickyOnMobile]);

  useEffect(() => {
    const root = document.documentElement;
    if (showSticky) {
      root.dataset.mockStickyPad = "";
      root.style.setProperty(STICKY_PAD_VAR, "calc(4.75rem + env(safe-area-inset-bottom))");
    } else {
      delete root.dataset.mockStickyPad;
      root.style.removeProperty(STICKY_PAD_VAR);
    }
    return () => {
      delete root.dataset.mockStickyPad;
      root.style.removeProperty(STICKY_PAD_VAR);
    };
  }, [showSticky]);

  const sticky =
    showSticky && mounted
      ? createPortal(
          <div
            className={cx(
              "fixed inset-x-0 bottom-0 z-50 px-5 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden",
              stickyBarClassName,
            )}
          >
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
    <div className={className} ref={inlineRef}>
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
    </div>
  );
}