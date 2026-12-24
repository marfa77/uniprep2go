import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";
import { getMockEditorialBundle } from "./editorial";

/**
 * True when the practice page has its own written article and FAQ.
 * Such pages drop the generated blocks, which repeated the same facts on every exam.
 */
export function hasWrittenMockPage(slug: string): boolean {
  const bundle = getMockEditorialBundle(slug);
  return civicMockPageUiLocale(slug) === null && Boolean(bundle?.sections.length && bundle.faqs?.length);
}
