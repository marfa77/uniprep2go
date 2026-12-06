import { getCatalogDeckBySlug } from "@/lib/decks";
import { resolveExamSkuFromMockSlug } from "@/lib/exam-sku";
import type { StripePurchaseRecord } from "@/lib/stripe/fulfillment-store";

export function stripePurchaseLabel(record: StripePurchaseRecord): string {
  if (record.kind === "exam_pass" && record.examSlug) {
    const sku = resolveExamSkuFromMockSlug(record.examSlug);
    return sku?.productTitle ?? `Exam Pass · ${record.examSlug}`;
  }
  if (record.kind === "deck" && record.deckSlug) {
    const deck = getCatalogDeckBySlug(record.deckSlug);
    return deck?.title ?? record.deckSlug;
  }
  if (record.kind === "mock_pass") return "UniPrep2Go Mock Pass";
  if (record.kind === "bank_pass") return "UniPrep2Go Bank Pass";
  if (record.kind === "catalog_key") return "UniPrep2Go catalog (all decks & PDFs)";
  return record.kind;
}