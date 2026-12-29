/** Inline marks of our copy: **bold**, [label](url), *italic*. Shared by the renderer and the structured data. */
export const INLINE_MARK =
  /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)|(?<!\*)\*([^*\n]+)\*(?!\*)/g;

/** The words a reader sees once inline marks are rendered. Google wants structured data to match them. */
export function inlineMarkdownToText(text: string): string {
  return text.replace(INLINE_MARK, (_match, bold, label, _href, italic) => bold ?? label ?? italic);
}
