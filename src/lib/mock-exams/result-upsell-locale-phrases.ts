import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

type DeckUpsellPhrases = {
  spacedRepCards: (cardCount: number | undefined) => string;
  deckShort: (cardCount: number | undefined) => string;
  deckPriceSuffix: (priceLabel: string, discounted: boolean, percentOff?: number) => string;
  packBundleNote: (savingsNote?: string) => string;
  fullMockVerbPassDiagnostic: string;
  fullMockVerbDefault: string;
};

const EN: DeckUpsellPhrases = {
  spacedRepCards: (cardCount) =>
    cardCount
      ? `${cardCount} spaced-repetition flashcards`
      : "the spaced-repetition flashcards",
  deckShort: (cardCount) => (cardCount ? `${cardCount} cards` : "Anki deck"),
  deckPriceSuffix: (priceLabel, discounted, percentOff) =>
    ` for ${priceLabel}${discounted && percentOff ? ` (${percentOff}% off after your diagnostic)` : ""}`,
  packBundleNote: (savingsNote) =>
    `Anki + companion PDF in one checkout${savingsNote ? ` · ${savingsNote}` : ""}. Anki alone stays available below.`,
  fullMockVerbPassDiagnostic: "Confirm on",
  fullMockVerbDefault: "Take",
};

const FR: DeckUpsellPhrases = {
  spacedRepCards: (cardCount) =>
    cardCount
      ? `${cardCount} cartes à répétition espacée`
      : "les cartes à répétition espacée",
  deckShort: (cardCount) => (cardCount ? `${cardCount} cartes` : "deck Anki"),
  deckPriceSuffix: (priceLabel, discounted, percentOff) =>
    ` pour ${priceLabel}${discounted && percentOff ? ` (${percentOff} % de réduction après votre diagnostic)` : ""}`,
  packBundleNote: (savingsNote) =>
    `Anki + PDF compagnon en un paiement${savingsNote ? ` · ${savingsNote}` : ""}. Anki seul reste disponible ci-dessous.`,
  fullMockVerbPassDiagnostic: "Confirmer sur",
  fullMockVerbDefault: "Lancer",
};

const ES: DeckUpsellPhrases = {
  spacedRepCards: (n) => (n ? `${n} tarjetas de repetición espaciada` : "las tarjetas de repetición espaciada"),
  deckShort: (n) => (n ? `${n} tarjetas` : "mazo Anki"),
  deckPriceSuffix: (price, d, pct) =>
    ` por ${price}${d && pct ? ` (${pct} % de descuento tras tu diagnóstico)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF complementario en un pago${s ? ` · ${s}` : ""}. Anki por separado sigue disponible abajo.`,
  fullMockVerbPassDiagnostic: "Confirmar en",
  fullMockVerbDefault: "Hacer",
};

const DE: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} Karteikarten mit verteilter Wiederholung` : "die Karteikarten mit verteilter Wiederholung",
  deckShort: (n) => (n ? `${n} Karten` : "Anki-Deck"),
  deckPriceSuffix: (price, d, pct) =>
    ` für ${price}${d && pct ? ` (${pct} % Rabatt nach Ihrem Diagnose-Test)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF-Begleitmaterial in einem Kauf${s ? ` · ${s}` : ""}. Nur Anki weiter unten verfügbar.`,
  fullMockVerbPassDiagnostic: "Bestätigen mit",
  fullMockVerbDefault: "Starten",
};

const NL: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} flashcards met gespreide herhaling` : "de flashcards met gespreide herhaling",
  deckShort: (n) => (n ? `${n} kaarten` : "Anki-deck"),
  deckPriceSuffix: (price, d, pct) =>
    ` voor ${price}${d && pct ? ` (${pct} % korting na je diagnostische test)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF-bundel in één aankoop${s ? ` · ${s}` : ""}. Alleen Anki blijft hieronder beschikbaar.`,
  fullMockVerbPassDiagnostic: "Bevestigen op",
  fullMockVerbDefault: "Starten",
};

const IT: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} flashcard a ripetizione dilazionata` : "le flashcard a ripetizione dilazionata",
  deckShort: (n) => (n ? `${n} carte` : "mazzo Anki"),
  deckPriceSuffix: (price, d, pct) =>
    ` per ${price}${d && pct ? ` (${pct} % di sconto dopo la diagnostica)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF compagno in un acquisto${s ? ` · ${s}` : ""}. Solo Anki resta disponibile sotto.`,
  fullMockVerbPassDiagnostic: "Confermare su",
  fullMockVerbDefault: "Avviare",
};

const PT: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} cartões de repetição espaçada` : "os cartões de repetição espaçada",
  deckShort: (n) => (n ? `${n} cartões` : "baralho Anki"),
  deckPriceSuffix: (price, d, pct) =>
    ` por ${price}${d && pct ? ` (${pct} % de desconto após o diagnóstico)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF complementar numa compra${s ? ` · ${s}` : ""}. Só Anki continua disponível abaixo.`,
  fullMockVerbPassDiagnostic: "Confirmar no",
  fullMockVerbDefault: "Fazer",
};

const CS: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} kartiček s rozloženým opakováním` : "kartičky s rozloženým opakováním",
  deckShort: (n) => (n ? `${n} kartiček` : "balíček Anki"),
  deckPriceSuffix: (price, d, pct) =>
    ` za ${price}${d && pct ? ` (${pct} % sleva po diagnostice)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF doplňek v jedné platbě${s ? ` · ${s}` : ""}. Samostatné Anki zůstává níže.`,
  fullMockVerbPassDiagnostic: "Potvrdit na",
  fullMockVerbDefault: "Spustit",
};

const PL: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} fiszek z odstępami` : "fiszki z odstępami",
  deckShort: (n) => (n ? `${n} fiszek` : "talie Anki"),
  deckPriceSuffix: (price, d, pct) =>
    ` za ${price}${d && pct ? ` (${pct} % zniżki po diagnostyce)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF w jednej płatności${s ? ` · ${s}` : ""}. Samo Anki jest dostępne poniżej.`,
  fullMockVerbPassDiagnostic: "Potwierdź na",
  fullMockVerbDefault: "Uruchom",
};

const DA: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} flashcards med spredt repetition` : "flashcards med spredt repetition",
  deckShort: (n) => (n ? `${n} kort` : "Anki-kort"),
  deckPriceSuffix: (price, d, pct) =>
    ` for ${price}${d && pct ? ` (${pct} % rabat efter din diagnosticering)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF i ét køb${s ? ` · ${s}` : ""}. Kun Anki er stadig tilgængeligt nedenfor.`,
  fullMockVerbPassDiagnostic: "Bekræft på",
  fullMockVerbDefault: "Start",
};

const FI: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} flashcardia jaetulla kertauksella` : "flashcardeja jaetulla kertauksella",
  deckShort: (n) => (n ? `${n} korttia` : "Anki-pakka"),
  deckPriceSuffix: (price, d, pct) =>
    ` hintaan ${price}${d && pct ? ` (${pct} % alennus diagnostiikan jälkeen)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF yhdessä ostossa${s ? ` · ${s}` : ""}. Pelkkä Anki on edelleen alla.`,
  fullMockVerbPassDiagnostic: "Vahvista",
  fullMockVerbDefault: "Aloita",
};

const NB: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} flashcards med spredt repetisjon` : "flashcards med spredt repetisjon",
  deckShort: (n) => (n ? `${n} kort` : "Anki-kortstokk"),
  deckPriceSuffix: (price, d, pct) =>
    ` for ${price}${d && pct ? ` (${pct} % rabatt etter diagnosen)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF i ett kjøp${s ? ` · ${s}` : ""}. Kun Anki er fortsatt tilgjengelig nedenfor.`,
  fullMockVerbPassDiagnostic: "Bekreft på",
  fullMockVerbDefault: "Start",
};

const SV: DeckUpsellPhrases = {
  spacedRepCards: (n) =>
    n ? `${n} flashcards med spridd repetition` : "flashcards med spridd repetition",
  deckShort: (n) => (n ? `${n} kort` : "Anki-kortlek"),
  deckPriceSuffix: (price, d, pct) =>
    ` för ${price}${d && pct ? ` (${pct} % rabatt efter diagnostiken)` : ""}`,
  packBundleNote: (s) =>
    `Anki + PDF i ett köp${s ? ` · ${s}` : ""}. Endast Anki finns kvar nedan.`,
  fullMockVerbPassDiagnostic: "Bekräfta på",
  fullMockVerbDefault: "Starta",
};

const TABLE: Partial<Record<MockRunnerUiLocale, DeckUpsellPhrases>> = {
  fr: FR,
  es: ES,
  de: DE,
  nl: NL,
  it: IT,
  pt: PT,
  cs: CS,
  pl: PL,
  da: DA,
  fi: FI,
  nb: NB,
  sv: SV,
};

export function getResultUpsellDeckPhrases(locale: MockRunnerUiLocale): DeckUpsellPhrases {
  return localeCopyOrEn(locale, TABLE, EN);
}