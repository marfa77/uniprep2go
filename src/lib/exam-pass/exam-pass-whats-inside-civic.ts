import { EXAM_PASS_PRICE_USD } from "@/lib/mock-exams/exam-pass-buyer";
import { examPassChargesInEuro } from "@/lib/exam-pass-checkout-pricing";
import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";
import { EXAM_PASS_REFUND_SHORT } from "@/lib/storefront-catalog";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { FR_EXAMEN_CIVIQUE_WHATS_INSIDE } from "@/lib/fr-examen-civique-purchase-path";
import { localeCopyOrEn } from "@/lib/mock-exams/locale-copy-fallback";
import {
  examPassFlipsBullet,
  examPassMocksBullet,
} from "@/lib/exam-pass/exam-pass-whats-inside-default-copy";

export type CivicWhatsInsideCopy = {
  priceHeadline: string;
  heading: string;
  mocks: (questionCount: number, bankSize?: number) => string;
  flips: (bankSize?: number) => string;
  anki: (cardCount: number) => string;
  refund: string;
};

const EN: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · lifetime`,
  heading: "What's inside",
  mocks: (q, bankSize) => examPassMocksBullet(q, bankSize),
  flips: (bankSize) => examPassFlipsBullet(bankSize),
  anki: (n) => `Anki .apkg deck (${n.toLocaleString("en-US")} cards)`,
  refund: EXAM_PASS_REFUND_SHORT,
};

const FR: CivicWhatsInsideCopy = {
  priceHeadline: FR_EXAMEN_CIVIQUE_WHATS_INSIDE.priceHeadline,
  heading: FR_EXAMEN_CIVIQUE_WHATS_INSIDE.heading,
  mocks: (q) => FR_EXAMEN_CIVIQUE_WHATS_INSIDE.mocks(q),
  flips: () => FR_EXAMEN_CIVIQUE_WHATS_INSIDE.flips,
  anki: FR_EXAMEN_CIVIQUE_WHATS_INSIDE.anki,
  refund: FR_EXAMEN_CIVIQUE_WHATS_INSIDE.refund,
};

const ES: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · de por vida`,
  heading: "Qué incluye",
  mocks: (q) =>
    `Simulacros cronometrados completos${q ? ` (${q} preguntas)` : ""} con repeticiones ilimitadas para este examen`,
  flips: () => "Tarjetas volteables en el sitio para el banco de preguntas de este examen",
  anki: (n) => `Mazo Anki .apkg (${n.toLocaleString("es-ES")} tarjetas)`,
  refund: "Reembolso en 14 días si no lo has usado (sin simulacro completo iniciado ni baraja descargada).",
};

const DE: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · lebenslang`,
  heading: "Inhalt",
  mocks: (q) =>
    `Vollständige zeitgesteuerte Simulatoren${q ? ` (${q} Fragen)` : ""} mit unbegrenzten Wiederholungen für diese Prüfung`,
  flips: () => "Karten zum Umdrehen auf der Website für diese Fragenbank",
  anki: (n) => `Anki-.apkg-Deck (${n.toLocaleString("de-DE")} Karten)`,
  refund: "14 Tage Rückerstattung, wenn unbenutzt (kein vollständiger Simulator gestartet, kein Deck heruntergeladen).",
};

const NL: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · levenslang`,
  heading: "Wat zit erin",
  mocks: (q) =>
    `Volledige getimede simulatoren${q ? ` (${q} vragen)` : ""} met onbeperkte herkansen voor dit examen`,
  flips: () => "Omkeerkaarten op de site voor deze vragenbank",
  anki: (n) => `Anki-.apkg-deck (${n.toLocaleString("nl-NL")} kaarten)`,
  refund: "14 dagen restitutie indien ongebruikt (geen volledige simulator gestart, geen deck gedownload).",
};

const IT: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · a vita`,
  heading: "Cosa include",
  mocks: (q) =>
    `Simulazioni a tempo complete${q ? ` (${q} domande)` : ""} con ripetizioni illimitate per questo esame`,
  flips: () => "Card da girare sul sito per il banco di questo esame",
  anki: (n) => `Mazzo Anki .apkg (${n.toLocaleString("it-IT")} carte)`,
  refund: "Rimborso entro 14 giorni se non usato (nessun simulatore completo avviato, nessun mazzo scaricato).",
};

const PT: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · vitalício`,
  heading: "O que inclui",
  mocks: (q) =>
    `Simulacros cronometrados completos${q ? ` (${q} perguntas)` : ""} com repetições ilimitadas para este exame`,
  flips: () => "Cartões para virar no site para o banco deste exame",
  anki: (n) => `Baralho Anki .apkg (${n.toLocaleString("pt-PT")} cartões)`,
  refund: "Reembolso em 14 dias se não tiver usado (sem simulacro completo iniciado nem baralho descarregado).",
};

const CS: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · navždy`,
  heading: "Obsah",
  mocks: (q) =>
    `Plné časované simulátory${q ? ` (${q} otázek)` : ""} s neomezenými opakováními pro tuto zkoušku`,
  flips: () => "Kartičky na webu pro tuto banku otázek",
  anki: (n) => `Balíček Anki .apkg (${n.toLocaleString("cs-CZ")} kartiček)`,
  refund: "Vrácení peněz do 14 dnů, pokud jste produkt nepoužili (nezahájený plný simulátor, nestažený balíček).",
};

const PL: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · na zawsze`,
  heading: "Co zawiera",
  mocks: (q) =>
    `Pełne testy na czas${q ? ` (${q} pytań)` : ""} z nieograniczonymi powtórkami dla tego egzaminu`,
  flips: () => "Fiszki na stronie dla banku tego egzaminu",
  anki: (n) => `Talie Anki .apkg (${n.toLocaleString("pl-PL")} fiszek)`,
  refund: "Zwrot w ciągu 14 dni, jeśli nie użyto (bez rozpoczętego pełnego symulatora, bez pobranej talii).",
};

const DA: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · livstid`,
  heading: "Indhold",
  mocks: (q) =>
    `Fuld tidsafgrænset prøve${q ? ` (${q} spørgsmål)` : ""} med ubegrænsede forsøg for denne prøve`,
  flips: () => "Spørgsmålskort på sitet for denne bank",
  anki: (n) => `Anki .apkg (${n.toLocaleString("da-DK")} kort)`,
  refund: "14 dages refusion, hvis ubrugt (intet fuldt forsøg startet, intet deck hentet).",
};

const FI: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · elinikäinen`,
  heading: "Sisältö",
  mocks: (q) =>
    `Täydet ajastetut simulaattorit${q ? ` (${q} kysymystä)` : ""} rajoittamattomilla uusinnoilla tälle kokeelle`,
  flips: () => "Sivuston kysymyskortit tälle pankille",
  anki: (n) => `Anki .apkg -paketti (${n.toLocaleString("fi-FI")} korttia)`,
  refund: "14 päivän palautus, jos et ole käyttänyt (ei täyttä simulaattoria käynnistetty, pakettia ei ladattu).",
};

const NB: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · livstid`,
  heading: "Innhold",
  mocks: (q) =>
    `Full tidsbegrenset prøve${q ? ` (${q} spørsmål)` : ""} med ubegrensede forsøk for denne prøven`,
  flips: () => "Kort på nettstedet for denne banken",
  anki: (n) => `Anki .apkg (${n.toLocaleString("nb-NO")} kort)`,
  refund: "14 dagers refusjon hvis ubrukt (ingen full prøve startet, ingen kortstokk lastet ned).",
};

const SV: CivicWhatsInsideCopy = {
  priceHeadline: `Exam Pass — $${EXAM_PASS_PRICE_USD} · livstid`,
  heading: "Innehåll",
  mocks: (q) =>
    `Fullständiga tidsatta simuleringar${q ? ` (${q} frågor)` : ""} med obegränsade försök för detta prov`,
  flips: () => "Frågekort på webbplatsen för denna bank",
  anki: (n) => `Anki .apkg (${n.toLocaleString("sv-SE")} kort)`,
  refund: "14 dagars återbetalning om oanvänd (ingen full provkörning startad, ingen kortlek nedladdad).",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicWhatsInsideCopy>> = {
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

const LIFETIME_LABEL: Partial<Record<MockRunnerUiLocale, string>> = {
  fr: "à vie",
  es: "de por vida",
  de: "lebenslang",
  nl: "levenslang",
  it: "a vita",
  pt: "vitalício",
  fi: "elinikäinen",
};

export function getCivicExamPassWhatsInsideCopy(
  locale: MockRunnerUiLocale,
  examSlug?: string,
): CivicWhatsInsideCopy {
  const base = localeCopyOrEn(locale, TABLE, EN);
  if (!examSlug || !examPassChargesInEuro({ examSlug }) || locale === "fr") {
    return base;
  }
  const price = civicExamPassListPriceLabel(examSlug, locale);
  const lifetime = LIFETIME_LABEL[locale] ?? "lifetime";
  return { ...base, priceHeadline: `Exam Pass — ${price} · ${lifetime}` };
}