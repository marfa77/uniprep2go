import {
  GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS,
  isGscHiddenWeakDeckSlug,
  isGscHiddenWeakMockSlug,
} from "./gsc-hidden-skus";
import {
  isMockVerticalHubRoutable,
  mockVerticalHubHref,
  verticalIdFromMockVerticalHubHref,
} from "./mock-vertical-hub";
import { getDeckBySlug } from "./decks";
import { getMockExamConfig } from "./mock-exams/configs";
import { shouldIndexDeck, shouldIndexMockExam } from "./seo";

export const GSC_HIDDEN_WEAK_VERTICAL_HUB_PATHS = GSC_HIDDEN_WEAK_VERTICAL_HUB_IDS.map(
  (id) => `/mock-exams/v/${id}` as const,
);

/** Empty vertical hub (e.g. social-work after paused mocks). */
export const EMPTY_MOCK_VERTICAL_HUB_PATHS = ["/mock-exams/v/social-work"] as const;

const nonRoutableVerticalHubPaths = new Set<string>([
  ...GSC_HIDDEN_WEAK_VERTICAL_HUB_PATHS,
  ...EMPTY_MOCK_VERTICAL_HUB_PATHS,
]);

export function isNonRoutableMockVerticalHubPath(path: string): boolean {
  const normalized = path.split("#")[0]?.split("?")[0] ?? path;
  if (nonRoutableVerticalHubPaths.has(normalized)) {
    return true;
  }
  const verticalId = verticalIdFromMockVerticalHubHref(normalized);
  return verticalId ? !isMockVerticalHubRoutable(verticalId) : false;
}

export function isHiddenWeakMockPath(path: string): boolean {
  const normalized = path.split("#")[0]?.split("?")[0] ?? path;
  if (!normalized.startsWith("/mock-exams/")) {
    return false;
  }
  const rest = normalized.slice("/mock-exams/".length);
  if (rest.startsWith("v/")) {
    return false;
  }
  const slug = rest.split("/")[0];
  return slug ? isGscHiddenWeakMockSlug(slug) : false;
}

export function isHiddenWeakDeckPath(path: string): boolean {
  const normalized = path.split("#")[0]?.split("?")[0] ?? path;
  if (!normalized.startsWith("/decks/")) {
    return false;
  }
  const slug = normalized.slice("/decks/".length).split("/")[0];
  return slug ? isGscHiddenWeakDeckSlug(slug) : false;
}

/**
 * Whether an indexable (Google-indexed) page should emit `<a href>` to this internal path.
 */
export function isInternalHrefLinkableFromIndexableSurface(href: string): boolean {
  if (!href.startsWith("/")) {
    return true;
  }
  const path = href.split("#")[0]?.split("?")[0] ?? href;
  if (isNonRoutableMockVerticalHubPath(path)) {
    return false;
  }
  if (isHiddenWeakMockPath(path)) {
    return false;
  }
  if (isHiddenWeakDeckPath(path)) {
    return false;
  }
  if (path.startsWith("/mock-exams/") && !path.startsWith("/mock-exams/v/")) {
    const slug = path.slice("/mock-exams/".length).split("/")[0];
    if (slug && !shouldIndexMockExam(slug) && getMockExamConfig(slug)) {
      return false;
    }
  }
  if (path.startsWith("/decks/")) {
    const slug = path.slice("/decks/".length).split("/")[0];
    const deck = slug ? getDeckBySlug(slug) : undefined;
    if (deck && !shouldIndexDeck(deck)) {
      return false;
    }
  }
  return true;
}

/** Rewrite broken vertical hub targets; leave hidden SKU paths unchanged (filter with isInternalHrefLinkable). */
export function coerceMockVerticalHubHref(href: string): string {
  if (!href.startsWith("/")) {
    return href;
  }
  const hashIdx = href.indexOf("#");
  const queryIdx = href.indexOf("?");
  const pathEnd = Math.min(
    hashIdx === -1 ? href.length : hashIdx,
    queryIdx === -1 ? href.length : queryIdx,
  );
  const path = href.slice(0, pathEnd);
  const suffix = href.slice(pathEnd);
  const verticalId = verticalIdFromMockVerticalHubHref(path);
  if (!verticalId) {
    return href;
  }
  return `${mockVerticalHubHref(verticalId)}${suffix}`;
}

const INTERNAL_MARKDOWN_LINK = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

/** Drop or rewrite internal markdown links for indexable surfaces (hub intros, SEO copy). */
export function sanitizeInternalMarkdownLinks(markdown: string): string {
  return markdown.replace(INTERNAL_MARKDOWN_LINK, (full, label: string, href: string) => {
    const resolved = coerceMockVerticalHubHref(href);
    if (!isInternalHrefLinkableFromIndexableSurface(resolved)) {
      return label;
    }
    return `[${label}](${resolved})`;
  });
}