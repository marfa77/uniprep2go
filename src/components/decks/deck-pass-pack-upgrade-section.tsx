import Link from "next/link";
import type { PricedDeck } from "@/lib/checkout-pricing";
import { formatDeckPriceLabel } from "@/lib/checkout-pricing";
import { btnSecondary } from "@/lib/ui-button-classes";

type DeckPassPackUpgradeSectionProps = {
  passPack: PricedDeck;
};

/** Secondary "also available" card for the Anki + PDF Pass Pack. Lives at the bottom of the page. */
export function DeckPassPackUpgradeSection({ passPack }: DeckPassPackUpgradeSectionProps) {
  const priceLabel = formatDeckPriceLabel(passPack);

  return (
    <section
      className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-5 sm:p-6"
      id="pass-pack-upgrade"
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#1f3a5f]">Pass Pack</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{passPack.shortName}</h3>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-[#4f493e]">
        Two-file download: {passPack.facts.cards} and {passPack.facts.formulas}.
      </p>
      <div className="mt-4">
        <Link className={btnSecondary} href={`/decks/${passPack.slug}`}>
          View Pass Pack — {priceLabel}
        </Link>
      </div>
    </section>
  );
}
