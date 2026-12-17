import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";
import { examPassCheckoutLabelForLocale } from "./mock-result-copy-types";

export type CivicGuideChromeCopy = {
  ctaEyebrowTop: string;
  ctaEyebrowBottom: string;
  sectionAriaStartPractice: string;
  sectionAriaPracticeAgain: string;
  startFreeMock: (examLabel: string) => string;
  deckLiveFallback: string;
  deckPlannedFallback: string;
  blogLead: string;
  blogFallback: string;
  officialFactsNote: string;
  formatTableHeading: (examLabel: string) => string;
  formatTableDetail: string;
  formatTableOfficial: string;
  formatTableMock: string;
};

const EN: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Free practice",
  ctaEyebrowBottom: "Ready to score your weak topics?",
  sectionAriaStartPractice: "Start practice",
  sectionAriaPracticeAgain: "Practice again",
  startFreeMock: (examLabel) => `Start free ${examLabel} mock`,
  deckLiveFallback: "Get Anki deck",
  deckPlannedFallback: "Anki deck",
  blogLead: "Deeper angle:",
  blogFallback: "Read the guide",
  officialFactsNote: "Official format facts stay on this page.",
  formatTableHeading: (examLabel) => `Official ${examLabel} vs this diagnostic`,
  formatTableDetail: "Detail",
  formatTableOfficial: "Official exam",
  formatTableMock: "UniPrep2Go mock",
};

const FR: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Entraînement gratuit",
  ctaEyebrowBottom: "Repérez vos thèmes faibles ?",
  sectionAriaStartPractice: "Commencer l'entraînement",
  sectionAriaPracticeAgain: "S'entraîner à nouveau",
  startFreeMock: (examLabel) => `Commencer l'entraînement gratuit ${examLabel}`,
  deckLiveFallback: "Obtenir le deck Anki",
  deckPlannedFallback: "Deck Anki",
  blogLead: "Pour aller plus loin :",
  blogFallback: "Lire le guide",
  officialFactsNote: "Le format officiel reste documenté sur cette page.",
  formatTableHeading: (examLabel) => `Examen officiel ${examLabel} vs ce diagnostic`,
  formatTableDetail: "Détail",
  formatTableOfficial: "Examen officiel",
  formatTableMock: "Mock UniPrep2Go",
};

const ES: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Práctica gratuita",
  ctaEyebrowBottom: "¿Listo para medir tus temas débiles?",
  sectionAriaStartPractice: "Empezar a practicar",
  sectionAriaPracticeAgain: "Practicar de nuevo",
  startFreeMock: (examLabel) => `Empezar simulacro gratuito ${examLabel}`,
  deckLiveFallback: "Obtener mazo Anki",
  deckPlannedFallback: "Mazo Anki",
  blogLead: "Más contexto:",
  blogFallback: "Leer la guía",
  officialFactsNote: "Los datos del formato oficial siguen en esta página.",
  formatTableHeading: (examLabel) => `Examen oficial ${examLabel} frente a este simulacro`,
  formatTableDetail: "Detalle",
  formatTableOfficial: "Examen oficial",
  formatTableMock: "Simulacro UniPrep2Go",
};

const DE: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Kostenlose Übung",
  ctaEyebrowBottom: "Schwache Themen gezielt üben?",
  sectionAriaStartPractice: "Übung starten",
  sectionAriaPracticeAgain: "Erneut üben",
  startFreeMock: (examLabel) => `Kostenlose ${examLabel}-Simulation starten`,
  deckLiveFallback: "Anki-Deck holen",
  deckPlannedFallback: "Anki-Deck",
  blogLead: "Vertiefung:",
  blogFallback: "Zum Ratgeber",
  officialFactsNote: "Offizielle Formatangaben stehen auf dieser Seite.",
  formatTableHeading: (examLabel) => `Offizieller ${examLabel} vs. diese Übung`,
  formatTableDetail: "Merkmal",
  formatTableOfficial: "Offizielle Prüfung",
  formatTableMock: "UniPrep2Go-Übung",
};

const NL: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Gratis oefenen",
  ctaEyebrowBottom: "Zwakke thema's inschatten?",
  sectionAriaStartPractice: "Oefening starten",
  sectionAriaPracticeAgain: "Opnieuw oefenen",
  startFreeMock: (examLabel) => `Start gratis ${examLabel}-simulatie`,
  deckLiveFallback: "Anki-deck halen",
  deckPlannedFallback: "Anki-deck",
  blogLead: "Meer achtergrond:",
  blogFallback: "Lees de gids",
  officialFactsNote: "Officiële formatfeiten blijven op deze pagina.",
  formatTableHeading: (examLabel) => `Officieel ${examLabel} vs. deze oefentest`,
  formatTableDetail: "Detail",
  formatTableOfficial: "Officieel examen",
  formatTableMock: "UniPrep2Go-oefentest",
};

const IT: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Pratica gratuita",
  ctaEyebrowBottom: "Vuoi misurare i temi deboli?",
  sectionAriaStartPractice: "Inizia a esercitarti",
  sectionAriaPracticeAgain: "Esercitati di nuovo",
  startFreeMock: (examLabel) => `Avvia simulazione gratuita ${examLabel}`,
  deckLiveFallback: "Ottieni mazzo Anki",
  deckPlannedFallback: "Mazzo Anki",
  blogLead: "Approfondimento:",
  blogFallback: "Leggi la guida",
  officialFactsNote: "I fatti sul formato ufficiale restano su questa pagina.",
  formatTableHeading: (examLabel) => `Esame ufficiale ${examLabel} vs. questa simulazione`,
  formatTableDetail: "Dettaglio",
  formatTableOfficial: "Esame ufficiale",
  formatTableMock: "Simulazione UniPrep2Go",
};

const PT: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Prática gratuita",
  ctaEyebrowBottom: "Pronto para ver os temas fracos?",
  sectionAriaStartPractice: "Começar a praticar",
  sectionAriaPracticeAgain: "Praticar novamente",
  startFreeMock: (examLabel) => `Começar simulacro gratuito ${examLabel}`,
  deckLiveFallback: "Obter baralho Anki",
  deckPlannedFallback: "Baralho Anki",
  blogLead: "Mais contexto:",
  blogFallback: "Ler o guia",
  officialFactsNote: "Os factos oficiais do formato ficam nesta página.",
  formatTableHeading: (examLabel) => `Exame oficial ${examLabel} vs. este simulacro`,
  formatTableDetail: "Detalhe",
  formatTableOfficial: "Exame oficial",
  formatTableMock: "Simulacro UniPrep2Go",
};

const CS: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Bezplatný trénink",
  ctaEyebrowBottom: "Chcete změřit slabá témata?",
  sectionAriaStartPractice: "Začít procvičovat",
  sectionAriaPracticeAgain: "Procvičit znovu",
  startFreeMock: (examLabel) => `Spustit bezplatnou simulaci ${examLabel}`,
  deckLiveFallback: "Získat balíček Anki",
  deckPlannedFallback: "Balíček Anki",
  blogLead: "Hlouběji:",
  blogFallback: "Přečíst průvodce",
  officialFactsNote: "Oficiální formát zůstává na této stránce.",
  formatTableHeading: (examLabel) => `Oficiální ${examLabel} vs. tento test`,
  formatTableDetail: "Položka",
  formatTableOfficial: "Oficiální zkouška",
  formatTableMock: "UniPrep2Go test",
};

const PL: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Bezpłatna praktyka",
  ctaEyebrowBottom: "Chcesz zmierzyć słabe tematy?",
  sectionAriaStartPractice: "Rozpocznij ćwiczenie",
  sectionAriaPracticeAgain: "Ćwicz ponownie",
  startFreeMock: (examLabel) => `Rozpocznij darmową symulację ${examLabel}`,
  deckLiveFallback: "Pobierz talię Anki",
  deckPlannedFallback: "Talia Anki",
  blogLead: "Więcej kontekstu:",
  blogFallback: "Czytaj przewodnik",
  officialFactsNote: "Fakty o formacie oficjalnym są na tej stronie.",
  formatTableHeading: (examLabel) => `Oficjalny ${examLabel} vs. ten test`,
  formatTableDetail: "Szczegół",
  formatTableOfficial: "Egzamin urzędowy",
  formatTableMock: "Test UniPrep2Go",
};

const DA: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Gratis træning",
  ctaEyebrowBottom: "Klar til at måle svage emner?",
  sectionAriaStartPractice: "Start øvelse",
  sectionAriaPracticeAgain: "Øv igen",
  startFreeMock: (examLabel) => `Start gratis ${examLabel}-prøvetest`,
  deckLiveFallback: "Hent Anki-kort",
  deckPlannedFallback: "Anki-kort",
  blogLead: "Mere baggrund:",
  blogFallback: "Læs guiden",
  officialFactsNote: "Officielle formatoplysninger står på denne side.",
  formatTableHeading: (examLabel) => `Officiel ${examLabel} vs. denne test`,
  formatTableDetail: "Detalje",
  formatTableOfficial: "Officiel prøve",
  formatTableMock: "UniPrep2Go-test",
};

const FI: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Ilmainen harjoittelu",
  ctaEyebrowBottom: "Mittaatko heikot aiheet?",
  sectionAriaStartPractice: "Aloita harjoittelu",
  sectionAriaPracticeAgain: "Harjoittele uudelleen",
  startFreeMock: (examLabel) => `Aloita ilmainen ${examLabel}-simulaatio`,
  deckLiveFallback: "Hanki Anki-pakka",
  deckPlannedFallback: "Anki-pakka",
  blogLead: "Lisää taustaa:",
  blogFallback: "Lue opas",
  officialFactsNote: "Viralliset formaattitiedot ovat tällä sivulla.",
  formatTableHeading: (examLabel) => `Virallinen ${examLabel} vs. tämä harjoitus`,
  formatTableDetail: "Kohta",
  formatTableOfficial: "Virallinen koe",
  formatTableMock: "UniPrep2Go-harjoitus",
};

const NB: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Gratis trening",
  ctaEyebrowBottom: "Klar for å måle svake temaer?",
  sectionAriaStartPractice: "Start øving",
  sectionAriaPracticeAgain: "Øv igjen",
  startFreeMock: (examLabel) => `Start gratis ${examLabel}-prøvetest`,
  deckLiveFallback: "Skaff Anki-kort",
  deckPlannedFallback: "Anki-kort",
  blogLead: "Mer bakgrunn:",
  blogFallback: "Les guiden",
  officialFactsNote: "Offisielle formatfakta står på denne siden.",
  formatTableHeading: (examLabel) => `Offisiell ${examLabel} vs. denne testen`,
  formatTableDetail: "Detalj",
  formatTableOfficial: "Offisiell prøve",
  formatTableMock: "UniPrep2Go-test",
};

const SV: CivicGuideChromeCopy = {
  ctaEyebrowTop: "Gratis träning",
  ctaEyebrowBottom: "Redo att mäta svaga ämnen?",
  sectionAriaStartPractice: "Börja öva",
  sectionAriaPracticeAgain: "Öva igen",
  startFreeMock: (examLabel) => `Starta gratis ${examLabel}-simulering`,
  deckLiveFallback: "Skaffa Anki-kortlek",
  deckPlannedFallback: "Anki-kortlek",
  blogLead: "Mer bakgrund:",
  blogFallback: "Läs guiden",
  officialFactsNote: "Officiella formatfakta finns på den här sidan.",
  formatTableHeading: (examLabel) => `Officiellt ${examLabel} vs. detta prov`,
  formatTableDetail: "Detalj",
  formatTableOfficial: "Officiellt prov",
  formatTableMock: "UniPrep2Go-prov",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicGuideChromeCopy>> = {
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

export function getCivicGuideChrome(locale: MockRunnerUiLocale): CivicGuideChromeCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}

/** Stripe Exam Pass checkout on linked-deck/guide bars for civic mocks. */
export function civicGuideExamPassDeckCta(locale: MockRunnerUiLocale): string {
  return examPassCheckoutLabelForLocale(locale);
}