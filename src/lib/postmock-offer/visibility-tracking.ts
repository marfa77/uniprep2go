export const POSTMOCK_OFFER_VIEW_THRESHOLD = 0.5;

export type PostmockOfferVisibilityCallbacks = {
  onMounted: () => void;
  onVisible: () => void;
};

/** Wire IntersectionObserver for post-mock offer view (>=50% visible, once). */
export function observePostmockOfferVisibility(
  element: HTMLElement,
  offerKey: string,
  callbacks: PostmockOfferVisibilityCallbacks,
  seenKeys: Set<string>,
): () => void {
  callbacks.onMounted();

  if (seenKeys.has(offerKey)) {
    return () => undefined;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.target !== element) continue;
        if (entry.intersectionRatio < POSTMOCK_OFFER_VIEW_THRESHOLD) continue;
        if (seenKeys.has(offerKey)) continue;
        seenKeys.add(offerKey);
        callbacks.onVisible();
        observer.disconnect();
      }
    },
    { threshold: [POSTMOCK_OFFER_VIEW_THRESHOLD] },
  );

  observer.observe(element);
  return () => observer.disconnect();
}