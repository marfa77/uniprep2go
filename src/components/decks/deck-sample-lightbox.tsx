"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { btnSecondary } from "@/lib/ui-button-classes";
import type { DeckSampleLightboxSlide } from "./deck-sample-lightbox-utils";
import { wrapDeckSampleLightboxIndex } from "./deck-sample-lightbox-utils";

type DeckSampleLightboxContextValue = {
  open: (index: number) => void;
};

const DeckSampleLightboxContext = createContext<DeckSampleLightboxContextValue | null>(
  null,
);

export function DeckSampleLightboxProvider({
  slides,
  children,
}: {
  slides: DeckSampleLightboxSlide[];
  children: ReactNode;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = useCallback(
    (index: number) => {
      if (slides.length === 0) return;
      const safe = wrapDeckSampleLightboxIndex(index, slides.length);
      setOpenIndex(safe);
    },
    [slides.length],
  );

  const close = useCallback(() => {
    setOpenIndex(null);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <DeckSampleLightboxContext.Provider value={value}>
      {children}
      {openIndex !== null && slides.length > 0 ? (
        <DeckSampleLightboxDialog
          index={openIndex}
          onClose={close}
          onIndexChange={setOpenIndex}
          slides={slides}
        />
      ) : null}
    </DeckSampleLightboxContext.Provider>
  );
}

function useDeckSampleLightbox(): DeckSampleLightboxContextValue | null {
  return useContext(DeckSampleLightboxContext);
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => !element.hasAttribute("disabled") && element.tabIndex !== -1);
}

function DeckSampleLightboxDialog({
  slides,
  index,
  onIndexChange,
  onClose,
}: {
  slides: DeckSampleLightboxSlide[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const current = slides[index];
  const showNav = slides.length > 1;

  const goPrev = useCallback(() => {
    onIndexChange(wrapDeckSampleLightboxIndex(index - 1, slides.length));
  }, [index, onIndexChange, slides.length]);

  const goNext = useCallback(() => {
    onIndexChange(wrapDeckSampleLightboxIndex(index + 1, slides.length));
  }, [index, onIndexChange, slides.length]);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const closeButton = panel?.querySelector<HTMLElement>(
      "button[data-deck-sample-lightbox-close]",
    );
    closeButton?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft" && showNav) {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === "ArrowRight" && showNav) {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === "Tab" && panel) {
        const focusables = getFocusableElements(panel);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPadding = body.style.paddingRight;
    const prevHtmlOverflow = html.style.overflow;
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
    html.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPadding;
      html.style.overflow = prevHtmlOverflow;
      previous?.focus?.();
    };
  }, [goNext, goPrev, onClose, showNav]);

  if (!current) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <button
        aria-label="Close sample card preview"
        className="absolute inset-0 cursor-default bg-[#18140f]/65"
        onClick={onClose}
        type="button"
      />
      <div
        aria-labelledby={titleId}
        aria-modal="true"
        className="relative z-10 flex max-h-[min(92dvh,56rem)] w-full max-w-[min(100vw-1.5rem,26rem)] flex-col overflow-hidden rounded-2xl bg-[#fffaf0] shadow-2xl sm:max-w-[26rem]"
        ref={panelRef}
        role="dialog"
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#18140f]/10 px-4 py-3">
          <p className="min-w-0 flex-1 text-sm font-medium leading-snug text-[#18140f]" id={titleId}>
            {current.label}
          </p>
          <span className="shrink-0 text-xs tabular-nums text-[#7a6e5a]">
            {index + 1} / {slides.length}
          </span>
          <button
            className={`${btnSecondary} shrink-0 !min-h-10 !px-3 !py-2 text-sm`}
            data-deck-sample-lightbox-close
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-auto overscroll-contain bg-[#f6efe8] p-3 sm:p-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- full-size static webp, same URL as thumbnail */}
          <img
            alt={`Sample Anki card: ${current.label}`}
            className="mx-auto h-auto w-full max-w-[380px] rounded-xl"
            decoding="async"
            src={current.src}
          />
        </div>

        {showNav ? (
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#18140f]/10 px-4 py-3">
            <button
              className={`${btnSecondary} !min-h-10 flex-1 text-sm`}
              onClick={goPrev}
              type="button"
            >
              Previous
            </button>
            <button
              className={`${btnSecondary} !min-h-10 flex-1 text-sm`}
              onClick={goNext}
              type="button"
            >
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

type DeckSampleImageLinkProps = {
  href: string;
  ariaLabel: string;
  alt: string;
  src: string;
  lightboxIndex?: number;
};

export function DeckSampleImageLink({
  href,
  ariaLabel,
  alt,
  src,
  lightboxIndex,
}: DeckSampleImageLinkProps) {
  const lightbox = useDeckSampleLightbox();
  const canUseLightbox = lightbox !== null && lightboxIndex !== undefined;

  function openLightbox(event: { preventDefault: () => void }) {
    if (!canUseLightbox) return;
    event.preventDefault();
    lightbox.open(lightboxIndex);
  }

  return (
    <a
      aria-label={ariaLabel}
      className="block w-full max-w-[380px]"
      href={href}
      onClick={(event) => openLightbox(event)}
      onKeyDown={(event) => {
        if (!canUseLightbox) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          lightbox.open(lightboxIndex);
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static webp captures, sized by CSS */}
      <img
        alt={alt}
        className="h-auto w-full rounded-xl"
        decoding="async"
        loading="lazy"
        src={src}
      />
    </a>
  );
}