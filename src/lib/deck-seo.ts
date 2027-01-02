import { mockQuestionPhrase } from "@/lib/mock-exams/free-diagnostic";
import {
  getCatalogListPriceUsd,
  getDeckDisplayPriceLabel,
  withCatalogProductPrices,
} from "./catalog-price";
import {
  formatDeckContentLabel,
  type CatalogAvailableDeck,
  type Deck,
  type DeckCategory,
} from "./decks";
import { getAllMockExams } from "./mock-exams/configs";
import { buildMockSeoTitle } from "./mock-exams/seo";
import type { MockExamConfig } from "./mock-exams/types";
import { fitMetaDescription, fitSeoTitle, SEO_META_DESCRIPTION_MAX, SEO_TITLE_MAX } from "./seo";
import {
  deckHasExamPassSurface,
  examPassDeckSnippetLead,
  scrubStandaloneDeckProductFraming,
} from "./exam-pass-deck-surface";
import { scrubExamPassBuyerSurface } from "./public-buy-surfaces";
import { absoluteUrl, siteConfig } from "./site";
import { civicExamPassListPriceLabel } from "@/lib/mock-exams/civic-exam-pass-price-label";
import { FR_EXAMEN_CIVIQUE_MOCK_SLUG } from "./fr-examen-civique-purchase-path";
import { FLANDERS_MO_MOCK_SLUG } from "./flanders-mo-purchase-path";

const FR_CIVIC_EXAM_PASS_PRICE = civicExamPassListPriceLabel(FR_EXAMEN_CIVIQUE_MOCK_SLUG, "fr");
const FLANDERS_MO_EXAM_PASS_PRICE_EN = civicExamPassListPriceLabel(FLANDERS_MO_MOCK_SLUG, "en");

/** Available or planned catalog deck — SEO helpers only need shared BaseDeck fields. */
type SeoDeck = CatalogAvailableDeck | Deck;

type DeckSeoProfile = {
  title: string;
  description: string;
  keywords: string[];
  headline: string;
  intro: string;
  audience: string;
  studyLabel: string;
  localeMeta?: Record<string, { title?: string; description?: string; intro?: string }>;
};

function getLinkedMocks(slug: string): MockExamConfig[] {
  return getAllMockExams().filter((mock) => mock.linkedDeckSlug === slug);
}

function getLinkedMock(slug: string): MockExamConfig | undefined {
  return getLinkedMocks(slug)[0];
}

function yearPrefix(examYear: string): string {
  return examYear.includes("2026") ? "2026 " : "";
}

function mockSuffix(mock?: MockExamConfig): string {
  if (!mock) return "";
  return mock.status === "live" ? " + Free Practice Test" : " + Free Mock";
}

function contentLabel(deck: SeoDeck): string {
  return formatDeckContentLabel(deck);
}

function studyLabelFor(deck: SeoDeck): string {
  if (deck.format === "App") return `${deck.shortName} study app`;
  if (deck.format === "PDF") return `${deck.shortName} study guide`;
  return `${deck.shortName} exam prep`;
}

function defaultTitle(deck: SeoDeck, mock?: MockExamConfig): string {
  const year = yearPrefix(deck.facts.examYear);
  const content = contentLabel(deck);
  const suffix = mockSuffix(mock);

  switch (deck.category) {
    case "finance":
    case "professional":
      return `${year}${deck.shortName} Exam Prep | ${content}${suffix}`;
    case "language":
      return `${deck.shortName} Exam Prep | ${content.replace(/ cards$/, "")} Flashcards`;
    case "immigration":
      return deck.format === "App"
        ? `${deck.shortName} Exam Prep | Survival Guide App`
        : `${deck.shortName} Exam Prep | ${content}`;
    case "academic":
      return `${deck.shortName} Exam Prep | ${content}`;
  }
}

function defaultHeadline(deck: SeoDeck, mock?: MockExamConfig): string {
  const year = yearPrefix(deck.facts.examYear).trim();
  const prefix = year ? `${year} ` : "";
  const content = contentLabel(deck);

  if (deck.format === "PDF") {
    return `${prefix}${deck.shortName} Exam Prep — ${content}`;
  }

  if (mock) {
    return `${prefix}${deck.shortName} Exam Prep — ${content} + Free Mock`;
  }

  return `${prefix}${deck.shortName} Exam Prep — ${content}`;
}

/** Leading determiners that read better lower-cased mid-sentence ("for all 10 CFA Level 1 topic ranges"). */
const LOWERABLE_LEAD_WORDS = new Set(["all", "the", "every", "each", "both"]);

/**
 * Lower-case only a leading determiner. Everything else keeps its source casing, so proper
 * nouns, months, list items and acronyms (CFA, PTCE, DSCSA, USCIS, BAMF, Canadian, January,
 * Anki, PDF) stay correct in the SERP snippet.
 */
function lowerFirstWord(text: string): string {
  const first = text.match(/^[A-Za-z]+/)?.[0] ?? "";
  return LOWERABLE_LEAD_WORDS.has(first.toLowerCase())
    ? text.charAt(0).toLowerCase() + text.slice(1)
    : text;
}

function formatLabel(format: string): string {
  return format.startsWith(".") ? `Anki ${format}` : format;
}

function defaultDescription(deck: SeoDeck, mock?: MockExamConfig): string {
  const content = contentLabel(deck);
  const topics = lowerFirstWord(deck.facts.topics.trim().replace(/\.+$/, ""));
  const format = formatLabel(deck.format);
  const mockLine = mock
    ? ` Includes a linked ${mockQuestionPhrase(mock.questionCount, mock.status === "live" ? "practice test" : "readiness check")} with topic scoring.`
    : "";

  if (deck.category === "finance" || deck.category === "professional") {
    return `${deck.shortName} exam prep with ${content} for ${topics}. ${format} download for active recall and spaced repetition.${mockLine} Independent study aid — not official exam material.`;
  }

  if (deck.format === "App") {
    return `${deck.shortName} exam prep in the Prep2Go Immigration app: ${deck.facts.topics}. Independent survival guide and citizenship test study aid.`;
  }

  return `${deck.shortName} exam prep with ${content} covering ${topics}. ${format} format for daily spaced-repetition review. Independent study aid.`;
}

function defaultKeywords(deck: SeoDeck, mock?: MockExamConfig): string[] {
  const base = deck.shortName.toLowerCase();
  const keywords = [
    `${base} exam prep`,
    `${base} flashcards`,
    `${base} study guide`,
  ];

  if (deck.format === ".apkg") {
    keywords.push(`${base} anki deck`, `anki ${base}`);
  }

  if (mock) {
    keywords.push(
      `free ${base} practice test`,
      `${base} mock exam`,
      `${mock.examBody.toLowerCase()} practice questions`,
    );
  }

  if (deck.category === "language") {
    keywords.push(`${base} vocabulary`, `${base} exam flashcards`);
  }

  return keywords;
}

const deckSeoProfiles: Partial<Record<string, Partial<DeckSeoProfile>>> = {
  "portuguese-survival-anki-deck": {
    title: "Portuguese Survival Anki Deck PT-PT | 344 Speaking Moves",
    headline: "Portuguese Survival Anki Deck — 344 PT-PT Speaking Moves",
    studyLabel: "European Portuguese Day-1 speaking moves for life in Portugal",
    description:
      "344 PT-PT Anki speaking moves (Say / Hear / Repair) for day-one life in Portugal — shops, clinic, housing, transport, paperwork. Google pt-PT audio. Not a CIPLE lemma dump.",
    keywords: [
      "portuguese survival anki",
      "european portuguese flashcards",
      "pt-pt speaking moves",
      "living in portugal portuguese",
      "portuguese for beginners portugal",
    ],
    intro:
      "Open your mouth on day one in Portugal: 344 Say / Hear / Repair moves with pt-PT audio for shops, clinics, housing, transport, and docs — then move to full CIPLE only if you need the diploma.",
  },
  "ciple-a2-european-portuguese-anki-deck": {
    title: "CIPLE CAPLE Portuguese Citizenship Exam Prep | 2067 Cards",
    headline: "CIPLE CAPLE Portuguese Citizenship Exam Prep — 2067 Flashcards",
    studyLabel: "CIPLE CAPLE Portuguese citizenship exam prep",
    description:
      "CIPLE / CAPLE A2 European Portuguese Anki deck with 2,067 flashcards for Portuguese residency and citizenship (nacionalidade). PT-PT audio and examples. Independent study aid — not official CAPLE material.",
    keywords: [
      "ciple anki deck",
      "caple a2 flashcards",
      "portuguese citizenship anki",
      "nacionalidade portuguesa vocabulary",
      "european portuguese anki",
      "autorizacao de residencia portuguese",
    ],
    intro:
      "Applicants using CIPLE A2 for Portuguese residency or citizenship drill European Portuguese vocabulary daily, then practice speaking and official-style exam tasks separately.",
  },
  "ciple-a2-for-russian-speakers-anki-deck": {
    title: "CIPLE A2 for Russian Speakers Anki | 2043 Cards",
    headline: "CIPLE A2 for Russian Speakers — 2043 Flashcards",
    studyLabel: "CIPLE A2 for Russian speakers exam prep",
    description:
      "CIPLE / CAPLE A2 European Portuguese Anki deck with 2,043 flashcards for Russian speakers — Russian translations of words and example sentences, and native PT-PT audio. Independent study aid — not official CAPLE material.",
    keywords: [
      "ciple for russian speakers anki",
      "португальский для русских anki",
      "ciple a2 russian flashcards",
      "caple a2 bilingual russian",
      "portuguese citizenship russian anki",
    ],
    intro:
      "Russian-speaking CIPLE / CAPLE A2 candidates use bilingual European Portuguese vocabulary recall with Russian support before timed CAPLE practice. Not Portugal nacionalidade civics.",
  },
  "dutch-a2-inburgering-anki-deck": {
    title: "Dutch Inburgering NT2 A2 Anki Deck | 1897 Cards",
    headline: "Dutch Inburgering NT2 A2 Prep — 1897 Flashcards",
    studyLabel: "Dutch Inburgering NT2 exam prep",
    description:
      "Dutch A2 Anki deck with 1897 flashcards for Inburgering, Staatsexamen NT2 A2 vocabulary, residency, and naturalisatie. Audio and bilingual examples. Independent study aid — not official DUO material.",
    keywords: [
      "inburgering anki",
      "nt2 a2 flashcards",
      "dutch inburgering vocabulary",
      "staatsexamen nt2 anki",
      "naturalisatie nederlands vocabulary",
    ],
    intro:
      "Migrants preparing Inburgering or NT2 A2 use one high-frequency Dutch vocabulary bank for civic integration and naturalisatie language requirements.",
  },
  "german-a2-anki-deck": {
    title: "German Goethe telc ÖSD DTZ Exam Prep | 2115 Cards",
    headline: "German Goethe telc ÖSD DTZ Exam Prep — 2115 Flashcards",
    studyLabel: "German Goethe telc ÖSD DTZ exam prep",
    description:
      "German Anki deck with 2115 flashcards for Goethe-Institut A2, telc Deutsch A2, ÖSD A2, and DTZ — plus shared lexicon for residence / Einbürgerung language and fide / Swiss residency German. Independent study aid — not official Goethe, telc, ÖSD, BAMF, or fide / SEM material.",
    keywords: [
      "goethe a2 anki",
      "telc a2 flashcards",
      "osd a2 anki",
      "dtz anki deck",
      "german a2 vocabulary anki",
      "einburgerung german vocabulary",
      "fide german anki",
      "swiss residency german vocabulary",
    ],
    intro:
      "Learners preparing Goethe A2, telc A2, ÖSD A2, DTZ, or high-frequency German for residence / Einbürgerung language and fide / Swiss residency share one A2–B1 vocabulary bank — then practice each exam's format separately. For Leben in Deutschland civics, get the Leben in Deutschland Anki deck; for Swiss civics, get the Einbürgerung Schweiz Anki deck.",
  },
  "celi-b1-italian-anki-deck": {
    title: "CELI CILS PLIDA Italian Anki Deck | 2171 Cards",
    headline: "CELI CILS PLIDA Italian Prep — 2171 Flashcards",
    studyLabel: "CELI CILS PLIDA Italian exam prep",
    description:
      "Italian B1 Anki deck with 2,171 flashcards for CELI, CILS, and PLIDA — including vocabulary overlap for permesso di soggiorno and cittadinanza language pathways. Independent study aid — not official exam material.",
    keywords: [
      "celi b1 anki",
      "cils b1 flashcards",
      "plida b1 anki",
      "italian b1 vocabulary anki",
      "celi cils plida deck",
      "cils b1 cittadinanza anki",
      "permesso di soggiorno italian vocabulary",
      "italian citizenship language anki",
    ],
    intro:
      "CELI, CILS, and PLIDA B1 candidates — including applicants using B1 Italian for permesso di soggiorno or cittadinanza language evidence — use one shared Italian vocabulary bank between classes and mock exams. This is language prep, not an Italian civics quiz.",
  },
  "danish-a2-prove-i-dansk-anki-deck": {
    title: "Danish Prøve i Dansk PD2 PD3 Anki | 1000 Cards",
    headline: "Danish Prøve i Dansk PD2 PD3 Prep — 1000 Flashcards",
    studyLabel: "Danish Prøve i Dansk PD2 PD3 exam prep",
    description:
      "Danish Anki deck with 1000 flashcards for Prøve i Dansk PD2 / PD3 (≈ CEFR B1 / B1+, not A2/PD1) and residence or citizenship language prep. Audio and examples. Prefer over free AnkiWeb LITE 100. Independent — not official Danish exam material.",
    keywords: [
      "prove i dansk anki",
      "pd2 danish flashcards",
      "pd3 prove i dansk",
      "danish citizenship vocabulary",
      "danish b1 vocabulary anki",
      "prove i dansk 2 anki",
    ],
    intro:
      "Prøve i Dansk PD2 / PD3 learners (≈ B1 / B1+) and residence or citizenship applicants drill everyday Danish vocabulary on a daily Anki schedule — this is not a PD1/A2 tourist pack or the free LITE 100.",
  },
  "norwegian-a2-norskprove-anki-deck": {
    title: "Norwegian Norskprøve Residence Citizenship Anki | 1487 Cards",
    headline: "Norwegian Norskprøve Residence Citizenship Prep — 1487 Flashcards",
    studyLabel: "Norwegian Norskprøve exam prep",
    description:
      "Norwegian Bokmål Anki deck with 1487 flashcards for Norskprøve A2 and residence or citizenship language prep. Independent study aid — not official Norskprøve material.",
    keywords: [
      "norskprove anki",
      "norskprøve flashcards",
      "norwegian citizenship vocabulary",
      "permanent oppholdstillatelse norwegian",
      "bokmal a2 anki",
    ],
    intro:
      "Norskprøve A2 learners preparing residence or citizenship language requirements use daily Bokmål vocabulary recall alongside speaking practice.",
  },
  "swedish-a2-sfi-anki-deck": {
    title: "Swedish SFI Residence Citizenship Anki | 1000 Cards",
    headline: "Swedish SFI Residence Citizenship Prep — 1000 Flashcards",
    studyLabel: "Swedish SFI exam prep",
    description:
      "Swedish Anki deck with 1000 flashcards for SFI (Swedish for Immigrants) A2 and residence or citizenship language prep. Independent study aid — not official SFI or Migration Agency material.",
    keywords: [
      "sfi anki",
      "swedish sfi flashcards",
      "sfi a2 vocabulary",
      "swedish citizenship vocabulary",
      "swedish for immigrants anki",
    ],
    intro:
      "SFI learners preparing residence or citizenship language requirements use daily Swedish vocabulary recall alongside speaking practice.",
  },
  "greek-a2-ellinomatheia-anki-deck": {
    title: "Greek Ellinomatheia Residence Citizenship Anki | 939 Cards",
    headline: "Greek Ellinomatheia Residence Citizenship Prep — 939 Flashcards",
    studyLabel: "Greek Ellinomatheia exam prep",
    description:
      "Greek Anki deck with 939 flashcards for Ellinomatheia A2 and residence or citizenship language prep. Independent study aid — not official Ellinomatheia material.",
    keywords: [
      "ellinomatheia anki",
      "greek a2 flashcards",
      "ellinomatheia a2 vocabulary",
      "greek citizenship vocabulary",
      "greek for immigrants anki",
    ],
    intro:
      "Ellinomatheia learners preparing residence or citizenship language requirements use daily Greek vocabulary recall alongside speaking practice.",
  },
  "czech-a2-cce-anki-deck": {
    title: "Czech CCE Residence Citizenship Anki | 945 Cards",
    headline: "Czech CCE Residence Citizenship Prep — 945 Flashcards",
    studyLabel: "Czech CCE exam prep",
    description:
      "Czech Anki deck with 945 flashcards for CCE A2 and residence or citizenship language prep. Independent study aid — not official CCE / ÚJOP material.",
    keywords: [
      "cce anki",
      "czech a2 flashcards",
      "cce a2 vocabulary",
      "czech citizenship vocabulary",
      "czech language certificate anki",
    ],
    intro:
      "CCE learners preparing residence or citizenship language requirements use daily Czech vocabulary recall alongside speaking practice.",
  },
  "polish-a2-certyfikat-anki-deck": {
    title: "Polish A2 Certyfikat Anki Deck | 1489 Cards",
    headline: "Polish A2 Certyfikat Prep — 1489 Flashcards",
    studyLabel: "Polish Certyfikat A2 exam prep",
    description:
      "Polish Anki deck with 1489 flashcards for Certyfikat języka polskiego A2 and residence or citizenship language prep. Independent study aid — not official Certyfikat material.",
    keywords: [
      "polish certyfikat anki",
      "certyfikat jezyka polskiego anki",
      "polish a2 flashcards",
      "polish residence vocabulary",
      "polish citizenship language anki",
    ],
    intro:
      "Certyfikat języka polskiego A2 learners preparing residence or citizenship language requirements use daily Polish vocabulary recall — not a Polish civics deck.",
  },
  "polish-a2-for-ukrainian-speakers-anki-deck": {
    title: "Polish A2 for Ukrainian Speakers Anki | 1489 Cards",
    headline: "Polish A2 for Ukrainian Speakers — 1489 Flashcards",
    studyLabel: "Polish A2 for Ukrainian speakers exam prep",
    description:
      "Polish Anki deck with 1489 flashcards for Ukrainian speakers preparing Certyfikat języka polskiego A2 and residence language — Ukrainian glosses, bilingual examples, and native Polish audio. Independent study aid — not official Certyfikat material.",
    keywords: [
      "polish for ukrainian speakers anki",
      "польська для українців anki",
      "certyfikat a2 ukrainian anki",
      "polish a2 bilingual ukrainian",
      "польский для украинцев anki",
    ],
    intro:
      "Ukrainian-speaking Certyfikat A2 and residence-language candidates use bilingual Polish vocabulary recall with Ukrainian support before timed exam practice. Not a Polish citizenship civics deck.",
  },
  "german-a2-for-ukrainian-speakers-anki-deck": {
    title: "German A2 for Ukrainian Speakers Anki | 2026 Cards",
    headline: "German A2 for Ukrainian Speakers — 2026 Flashcards",
    studyLabel: "German A2 for Ukrainian speakers exam prep",
    description:
      "German Anki deck with 2026 flashcards for Ukrainian speakers preparing Goethe A2, telc A2, ÖSD A2, and DTZ — Ukrainian translations of words and example sentences, and native German audio. Independent study aid — not official Goethe, telc, ÖSD, or BAMF material.",
    keywords: [
      "german for ukrainian speakers anki",
      "німецька для українців anki",
      "dtz ukrainian anki",
      "goethe a2 ukrainian flashcards",
      "german a2 bilingual ukrainian",
    ],
    intro:
      "Ukrainian-speaking Goethe, telc, ÖSD, and DTZ candidates use bilingual German vocabulary recall with Ukrainian support before timed exam practice. Not a Leben in Deutschland civics deck.",
  },
  "german-a2-for-russian-speakers-anki-deck": {
    title: "German A2 for Russian Speakers Anki | 2026 Cards",
    headline: "German A2 for Russian Speakers — 2026 Flashcards",
    studyLabel: "German A2 for Russian speakers exam prep",
    description:
      "German Anki deck with 2026 flashcards for Russian speakers preparing Goethe A2, telc A2, ÖSD A2, and DTZ — Russian translations of words and example sentences, and native German audio. Independent study aid — not official Goethe, telc, ÖSD, or BAMF material.",
    keywords: [
      "german for russian speakers anki",
      "немецкий для русских anki",
      "dtz russian anki",
      "goethe a2 russian flashcards",
      "german a2 bilingual russian",
    ],
    intro:
      "Russian-speaking Goethe, telc, ÖSD, and DTZ candidates use bilingual German vocabulary recall with Russian support before timed exam practice. Not a Leben in Deutschland civics deck.",
  },
  "ielts-toefl-english-for-french-speakers-anki-deck": {
    title: "IELTS / TOEFL English for French Speakers Anki | 2522 Cards",
    headline: "IELTS / TOEFL English for French Speakers — 2522 Flashcards",
    studyLabel: "IELTS TOEFL English for French speakers",
    description:
      "English Anki deck with 2522 flashcards for French speakers preparing IELTS, TOEFL, Cambridge, and PTE — French glosses, bilingual examples, and native English audio. Independent study aid — not official exam material.",
    keywords: [
      "english for french speakers anki",
      "ielts vocabulary french speakers",
      "toefl vocabulary french speakers",
      "anglais pour francophones anki",
      "ielts toefl flashcards french",
    ],
    intro:
      "French-speaking IELTS and TOEFL candidates use bilingual English vocabulary recall with French support before timed exam practice.",
  },
  "ielts-toefl-english-for-arabic-speakers-anki-deck": {
    title: "IELTS / TOEFL English for Arabic Speakers Anki | 2504 Cards",
    headline: "IELTS / TOEFL English for Arabic Speakers — 2504 Flashcards",
    studyLabel: "IELTS TOEFL English for Arabic speakers",
    description:
      "English Anki deck with 2504 flashcards for Arabic speakers preparing IELTS, TOEFL, Cambridge, and PTE — Arabic glosses, bilingual examples, and native English audio. Independent study aid — not official exam material.",
    keywords: [
      "english for arabic speakers anki",
      "ielts vocabulary arabic speakers",
      "toefl vocabulary arabic speakers",
      "english for arab speakers flashcards",
      "ielts toefl flashcards arabic",
    ],
    intro:
      "Arabic-speaking IELTS and TOEFL candidates use bilingual English vocabulary recall with Arabic support before timed exam practice.",
  },

  "ielts-toefl-english-for-ukrainian-speakers-anki-deck": {
    title: "IELTS / TOEFL English for Ukrainian Speakers Anki | 2504 Cards",
    headline: "IELTS / TOEFL English for Ukrainian Speakers — 2504 Flashcards",
    studyLabel: "IELTS TOEFL English for Ukrainian speakers",
    description:
      "English Anki deck with 2504 flashcards for Ukrainian speakers preparing IELTS, TOEFL, Cambridge, and PTE — Ukrainian glosses, bilingual examples, and native English audio. Independent study aid — not official exam material.",
    keywords: [
      "english for ukrainian speakers anki",
      "ielts vocabulary ukrainian speakers",
      "toefl vocabulary ukrainian speakers",
      "английский для украинцев anki",
      "ielts toefl flashcards ukrainian",
    ],
    intro:
      "Ukrainian-speaking IELTS and TOEFL candidates use bilingual English vocabulary recall with Ukrainian support before timed exam practice.",
  },

  "ielts-toefl-english-for-russian-speakers-anki-deck": {
    title: "IELTS Anki Russians 2026 | 2504 · RU Gloss · Not Tourist",
    headline: "IELTS / TOEFL English for Russian Speakers — 2504 Cards",
    studyLabel: "IELTS TOEFL English Anki for Russian speakers",
    description:
      "Russians: 2,504 IELTS/TOEFL Anki cards with Russian glosses + актуально≠actual traps. Not AnkiWeb EVU dumps, not tourist EN–RU lists. Stripe checkout on uniprep2go.study $26.",
    keywords: [
      "english for russian speakers anki",
      "ielts vocabulary russian speakers",
      "toefl vocabulary russian speakers",
      "anki английский для русских ielts toefl",
      "english false friends russian anki",
      "ielts toefl flashcards russian",
      "anki ielts русские 2026",
    ],
    intro:
      "Russian speakers targeting IELTS, TOEFL iBT, Cambridge, or PTE drill 2,504 exam-frequency English words with Russian glosses and native audio — English-first recall so cognate traps (актуально/actual, магазин/magazine) stop costing Reading points. Separate from free AnkiWeb EVU packs and the PT-BR or LatAm-Spanish English sibling decks.",
  },

  "ielts-toefl-english-for-spanish-speakers-anki-deck": {
    title: "IELTS / TOEFL English for LatAm Spanish Speakers Anki | 2504 Cards",
    headline: "IELTS / TOEFL English for Spanish Speakers (LatAm) — 2504 Flashcards",
    studyLabel: "IELTS TOEFL English for Spanish speakers LatAm",
    description:
      "Free-preview path to 2504 English Anki cards for Latin American Spanish speakers: LatAm glosses, bilingual examples, native English audio — built for IELTS/TOEFL/Cambridge/PTE vocabulary, not tourist phrases or DELE Spanish. Independent study aid.",
    keywords: [
      "english for spanish speakers anki",
      "ielts vocabulary spanish speakers",
      "toefl vocabulary latam spanish",
      "english for latin american spanish speakers",
      "ielts toefl flashcards spanish",
    ],
    intro:
      "Latin American Spanish-speaking IELTS and TOEFL candidates use bilingual English vocabulary recall with LatAm Spanish support before timed exam practice — distinct from Spain-Castilian or DELE decks.",
  },

  "rd-exam-anki-deck": {
    title: "RD Exam Anki Deck 2026 | 240 CDR Flashcards + Free Mock",
    headline: "RD / RDN Exam Prep — 240 CDR Domain Flashcards",
    studyLabel: "RD exam Anki flashcards",
    description:
      "RDN Anki deck: 240 cards across CDR Principles, Nutrition Care, Management, and Foodservice — with explanations and a 120-question RD readiness check (free 25-question version) drawn from the same bank. Anki deck for dietetic candidates after ACEND practice. Independent — not CDR material.",
    keywords: [
      "rd exam anki",
      "rdn flashcards",
      "dietitian registration anki",
      "cdr exam flashcards",
      "rd exam practice",
    ],
    intro:
      "Dietetic candidates use CDR-domain Anki after a free timed RD readiness check to study weak nutrition-care and foodservice rows before Pearson VUE.",
  },

  "enrolled-agent-anki-deck": {
    title: "IRS Enrolled Agent Anki Deck | 240 SEE Flashcards + Free Mock",
    headline: "IRS Enrolled Agent (SEE) Prep — 240 Flashcards",
    studyLabel: "Enrolled Agent Anki flashcards",
    description:
      "Enrolled Agent Anki: 240 cards for IRS SEE themes — Individuals, Businesses, Representation, Practices — plus a 120-question EA readiness check (free 25-question version) with topic scoring from the same bank. Anki deck before your PSI sitting. Independent — not IRS material.",
    keywords: [
      "enrolled agent anki",
      "ea exam flashcards",
      "irs see anki deck",
      "enrolled agent study cards",
      "see practice flashcards",
    ],
    intro:
      "EA candidates drill SEE domain cards after a free timed readiness check so Representation and Practices get equal weight to Individuals.",
  },

  "naturalisation-francaise-anki-deck": {
    title: "Examen civique Anki — 200 cartes + test gratuit 40 Q",
    headline: "Examen civique — deck Anki 200 cartes",
    studyLabel: "cartes Anki examen civique",
    description:
      `Deck Anki examen civique : 200 cartes en français, test gratuit 25 questions, simulateur 40 QCM / 45 min sur le même Exam Pass ${FR_CIVIC_EXAM_PASS_PRICE} à vie (mocks, cartes sur le site, .apkg). Entraînement indépendant — non officiel.`,
    keywords: [
      "examen civique anki",
      "flashcards naturalisation",
      "test examen civique gratuit",
      "deck naturalisation française",
      "examen civique 2026",
    ],
    intro:
      "Révisez le livret du citoyen avec 200 cartes question/réponse, puis corrigez vos thèmes faibles sur le simulateur chronométré 40 questions / 45 minutes inclus dans le même Exam Pass à vie.",
    audience:
      "Demandeurs de naturalisation ou de première carte de séjour pluriannuelle / de résident concernés par l'examen civique depuis 2026.",
    localeMeta: {
      "fr-FR": {
        title: "Examen civique Anki — 200 cartes + test gratuit 40 Q",
        description:
          `Deck Anki 200 cartes, 25 questions gratuites, simulateur 40 QCM / 45 min — Exam Pass ${FR_CIVIC_EXAM_PASS_PRICE} à vie pour cet examen. Non officiel.`,
        intro:
          "Cartes en français alignées sur les thèmes du livret du citoyen, plus mocks et mode cartes sur uniprep2go.study.",
      },
    },
  },

  "belgium-flanders-mo-anki-deck": {
    title: "Flanders MO Anki | 300 Dutch Cards + Free 25Q Diagnostic",
    headline: "Belgium Flanders MO — 300 Dutch Civics Flashcards",
    studyLabel: "Flanders MO Anki",
    description:
      `Flanders maatschappelijke oriëntatie Anki: 300 Dutch cards with a teaching line on every card, notes on the AgII test (41 questions, 120 minutes), plus a 60-question Dutch diagnostic (free 25-question version) from a 300-question bank. Exam Pass ${FLANDERS_MO_EXAM_PASS_PRICE_EN} lifetime for this exam includes the deck, mocks, and on-site flips — not NT2 language vocab, not AgII material.`,
    keywords: [
      "flanders mo anki",
      "maatschappelijke orientatie flashcards",
      "inburgering vlaanderen anki",
      "belgium flanders civics anki",
      "mo test oefenen",
    ],
    intro:
      "Drill Dutch MO themes after the free timed diagnostic: institutions, rights, and daily services with a why on every card. Official AgII standaardtest stays 41 MCQ / 120 minutes after the course — this deck is independent spaced repetition.",
  },

  "luxembourg-vivre-ensemble-anki-deck": {
    title: "Luxembourg Vivre ensemble Anki | FR + EN · 478 Cards + Free Mock",
    headline: "Luxembourg Vivre ensemble — 239 French + 239 English Flashcards",
    studyLabel: "Luxembourg Vivre ensemble Anki",
    description:
      "Pass the Luxembourg Vivre ensemble exam: 239 French + 239 English Anki cards in subdecks for the 3 official modules (rights, institutions, history & EU), a key-point explanation on every card, facts checked against the 2023 Constitution. $16 one-time, plus a 40-question, 60-minute exam simulation (free 25-question version). Independent — not Guichet.lu material.",
    keywords: [
      "luxembourg vivre ensemble anki",
      "luxembourg citizenship flashcards",
      "nationalite luxembourg anki",
      "vivre ensemble practice cards",
      "luxembourg vivre ensemble english",
    ],
    intro:
      "Half of the 40 exam questions are on state and municipal institutions — so 104 of the 239 cards per language sit in that module. Take the 40-question exam simulation (free 25-question version), then study the subdeck for your weakest module in the language you will sit (FR or EN). Sproochentest stays on a separate language track.",
  },

  "ielts-toefl-english-for-turkish-speakers-anki-deck": {
    title: "IELTS / TOEFL English for Turkish Speakers Anki | 952 Cards",
    headline: "IELTS / TOEFL English for Turkish Speakers — 952 Flashcards",
    studyLabel: "IELTS TOEFL English for Turkish speakers",
    description:
      "English Anki deck with 952 flashcards for Turkish speakers preparing IELTS, TOEFL, Cambridge, and PTE — Turkish glosses, bilingual examples, and native English audio. Independent study aid — not official exam material.",
    keywords: [
      "english for turkish speakers anki",
      "ielts vocabulary turkish speakers",
      "toefl vocabulary turkish speakers",
      "türkler için ielts anki",
      "ielts toefl flashcards turkish",
    ],
    intro:
      "Turkish-speaking IELTS and TOEFL candidates use bilingual English vocabulary recall with Turkish support before timed exam practice.",
  },

  "ielts-toefl-english-for-portuguese-speakers-anki-deck": {
    title: "IELTS Anki Brazilians 2026 | 2504 · PT-BR · Not CIPLE",
    headline: "IELTS / TOEFL English for Brazilians (PT-BR) — 2504 Cards · Not CIPLE",
    studyLabel: "IELTS TOEFL English Anki for Brazilians (PT-BR glosses)",
    description:
      "Brazilians: 2,504 IELTS/TOEFL Anki cards with PT-BR glosses + atual≠actual traps. Not CIPLE, not Celpe-Bras, not the Spanish-gloss sibling. Stripe checkout on uniprep2go.study $26.",
    keywords: [
      "english for brazilian portuguese speakers anki",
      "ielts vocabulary for brazilians",
      "toefl vocabulary brazilian portuguese",
      "anki ingles para brasileiros ielts toefl",
      "english false friends portuguese anki",
      "ielts toefl flashcards pt-br",
      "anki ielts brasil 2026",
    ],
    intro:
      "Brazilians targeting IELTS, TOEFL iBT, Cambridge, or PTE drill 2,504 exam-frequency English words with PT-BR glosses and native audio — English-first recall so cognate traps (atual/actual, pretender/pretend) stop costing Reading points. Separate from CIPLE European Portuguese, Celpe-Bras, and the LatAm-Spanish or Russian English sibling decks.",
  },

  "delf-prim-printable-french-flashcards": {
    title: "DELF Prim Printable French Flashcards | Ages 7–12 · 360 Cards",
    headline: "DELF Prim Printable French — Ages 7–12 · 360 PDF Cards",
    studyLabel: "DELF Prim kids printable French flashcards",
    description:
      "Printable DELF Prim French flashcards for ages 7–12: 360 cards with images, examples, cut lines, and QR audio across two A4 PDFs. Independent study aid — not official France Éducation international material.",
    keywords: [
      "delf prim flashcards",
      "delf prim ages 7-12",
      "printable french flashcards kids",
      "delf prim pdf",
      "french vocabulary cards qr audio",
    ],
    intro:
      "Parents and teachers print DELF Prim vocabulary cards for ages 7–12, cut them out, and use QR audio for pronunciation practice.",
  },
  "citizenship-naturalization-anki-bundle": {
    title: "US Citizenship Civics Anki Deck Bundle | 100 Questions + 5 Countries",
    headline: "U.S. Citizenship Civics Anki — Plus 5 More Countries · 1,225 Cards",
    studyLabel: "US citizenship civics Anki flashcards",
    description:
      "Drill USCIS 100 civics questions with Anki spaced repetition — plus Germany, France, UK, Canada, and Australia in the same $20 download (six .apkg decks, 1,225 cards). Start with the free U.S. citizenship practice test, then buy only when you know your gaps. Independent study aid — not USCIS material.",
    keywords: [
      "us citizenship anki deck",
      "uscis civics flashcards",
      "naturalization anki",
      "citizenship test anki 2026",
      "leben in deutschland anki",
      "life in the uk anki",
      "canadian citizenship test anki",
    ],
    intro:
      "U.S. applicants: take the free citizenship readiness check, then lock the 100 civics questions with Anki. Same $20 bundle also includes DE/FR/UK/CA/AU decks if you need another country later.",
  },
  "dele-a2-spanish-anki-deck": {
    title: "DELE SIELE Spanish Anki Deck | 2120 Flashcards",
    headline: "DELE SIELE Spanish Exam Prep — 2120 Flashcards",
    studyLabel: "DELE SIELE Spanish exam prep",
    description:
      "Spanish Anki deck with 2,120 A2 vocabulary flashcards for DELE A2 and SIELE A2-style word knowledge. Single .apkg — language only, not a CCSE civics bundle. Independent study aid — not Instituto Cervantes or SIELE material.",
    keywords: [
      "dele a2 anki",
      "siele a2 vocabulary",
      "dele spanish flashcards",
      "spanish a2 anki deck",
      "dele vocabulary anki",
    ],
    intro:
      "DELE A2 learners drill high-frequency Spanish vocabulary on a daily Anki schedule — language recall only, without CCSE civics.",
  },
  "dele-a2-ccse-spanish-citizenship-bundle": {
    title: "DELE A2 + CCSE Anki Bundle | 2463 Cards + Free CCSE Mock",
    headline: "DELE A2 + CCSE Anki Bundle — 2463 Cards for Spanish Nationality",
    studyLabel: "DELE CCSE Spanish nationality exam prep",
    description:
      "$29 DELE A2 + CCSE Anki bundle: 2,463 cards in two .apkg files — 2,120 DELE A2 vocabulary cards with audio and 343 CCSE civics cards. 60-question CCSE timed diagnostic (free 25-question version) first; official Cervantes CCSE is 25Q / 45 min / 60%. Not Instituto Cervantes material.",
    keywords: [
      "dele a2 anki",
      "ccse anki deck",
      "nacionalidad espanola flashcards",
      "spanish citizenship anki",
      "dele ccse bundle",
    ],
    intro:
      "Spanish nationality by residence needs DELE A2 (or higher) and the CCSE. This bundle ships both as Anki decks: 2,120 DELE A2 vocabulary cards (picture, Spanish example sentence, native audio) and 343 CCSE question → answer civics cards. Official CCSE is 25 questions / 45 minutes / 60%; take the 60-question CCSE readiness check (free 25-question version) first to see which civics themes need work.",
  },
  "swiss-citizenship-anki-deck": {
    title: "Swiss Citizenship Anki Bundle | DE FR IT · 621 Cards",
    headline: "Swiss Citizenship Anki Bundle — DE / FR / IT · 621 Cards",
    studyLabel: "Swiss citizenship Staatskunde exam prep",
    description:
      "Swiss citizenship Anki bundle: 621 federal Staatskunde flashcards in three .apkg decks (German, French, Italian). Free DE / FR / IT readiness checks funnel into this $12 Stripe checkout on uniprep2go.study download. Independent study aid — not SEM material.",
    keywords: [
      "swiss citizenship anki",
      "einbürgerung anki",
      "staatskunde flashcards",
      "naturalisation suisse anki",
      "naturalizzazione svizzera anki",
    ],
    intro:
      "Take a free DE / FR / IT readiness check first, then drill weak federal civics topics with this three-language Swiss Anki bundle.",
  },
  "czech-citizenship-anki-deck": {
    title: "Czech Citizenship Anki Deck | Zkouška z Reálií",
    headline: "Czech Reálie Prep — 169 Cards · $25 Exam Pass",
    studyLabel: "Czech zkouška z reálií prep",
    description:
      "Czech citizenship reálie Anki: 169 cards in the $25 Exam Pass. Official exam is 30Q/30min/60% (NPI pool). The free check draws 60 questions from a 300-question bank. Not MV ČR material. Permanent residence usually needs language, not this deck.",
    keywords: [
      "czech citizenship anki",
      "občanství anki",
      "české reálie flashcards",
      "zkouska z realii anki",
      "czech naturalisation deck",
    ],
    intro:
      "Reálie Anki deck in the $25 Exam Pass. Each sitting draws 60 questions from a 300-question bank (free 25-question start). Then use the official NPI model test and study weak topics with spaced repetition.",
  },
  "polish-citizenship-anki-deck": {
    title: "Polish Citizenship Anki Deck | Proposed Wiedza o Polsce",
    headline: "Polish Citizenship Civics — 170 Cards · $25 Exam Pass",
    studyLabel: "Proposed Polish civics / PaF-adjacent prep",
    description:
      "170-card Anki deck in the $25 Exam Pass for proposed Polish knowledge-of-Poland themes. The free check draws 60 questions from a 300-question bank. No official citizenship civics exam is required today (PaF B1 is the live hurdle).",
    keywords: [
      "polish citizenship anki",
      "obywatelstwo anki",
      "wiedza o polsce flashcards",
      "test obywatelski anki",
      "polish naturalisation deck",
    ],
    intro:
      "Live 170-card civics deck. Each sitting draws 60 questions from a 300-question bank (free 25-question start). Poland has no official citizenship knowledge MCQ yet.",
  },

  "delf-b2-french-anki-deck": {
    title: "DELF B2 French Anki Deck — 2,115 Cards (DELF/TCF), $26",
    headline: "DELF B2 French Anki Deck — 2,115 Flashcards (also DALF, TCF, TEF)",
    studyLabel: "DELF DALF TCF TEF French exam prep",
    description:
      "DELF B2 French Anki deck: 2,115 flashcards with native audio, also for DALF, TCF and TEF Canada. $26 one-time. Not official exam material.",
    keywords: [
      "delf anki deck",
      "dalf anki deck",
      "tcf canada anki",
      "tef canada anki",
      "tcf anf flashcards",
      "tcf general french anki",
      "delf dalf vocabulary",
      "french immigration vocabulary anki",
      "fide french anki",
      "swiss residency french vocabulary",
      "tef canada quebec anki",
    ],
    intro:
      "Candidates preparing DELF / DALF diplomas, TCF Canada or TEF Canada for Canadian immigration, TCF ANF for French naturalization, TCF général for French universities, or high-frequency French for fide / Swiss residency language prep use one shared vocabulary bank — then practice each exam's format separately. For Swiss civics, get the Naturalisation suisse Anki deck.",
    audience:
      "DELF / DALF diploma candidates, Canada immigration applicants (TCF Canada / TEF Canada), French naturalization (TCF ANF), French university applicants (TCF général), and fide / Swiss residency French language learners.",
  },
  "cfa-level-1-anki-deck": {
    title: "CFA Level 1 Anki Deck 2027 — 348 Cards, Exam Pass $25 (lifetime) | UniPrep2Go",
    headline: "CFA Level 1 Anki Deck — 348 Flashcards + Free Mock",
    studyLabel: "CFA Level 1 exam prep",
    description:
      "CFA Level 1 Anki deck: 348 scenario cards weighted to all 10 CFA Level I topic ranges, worked example on every card, Exam Pass $25 (lifetime) one-time. Plus a 60-question timed mock (free 25-question version). Not CFA Institute material.",
    keywords: [
      "best cfa level 1 anki deck",
      "cfa level 1 anki deck",
      "cfa level 1 flashcards",
      "cfa level 1 practice test",
      "cfa formula flashcards",
      "cfa level 1 mock exam",
    ],
    intro:
      "US and global CFA Level 1 candidates use a focused spaced-repetition deck (not a mega-dump) to apply the Standards, formulas and accounting rules across all 10 topics. Every card is a short case with a worked example and the common mistake. Start with the free timed mock, and add the formula sheet PDF if you want printable tables.",
  },
  "cfa-level-2-anki-deck": {
    title: "CFA Level 2 Anki 2026 | 495 Cards + 60Q Mock (25Q Free)",
    headline: "CFA Level 2 Exam Prep — 495 Vignette Cards + Free Mock",
    studyLabel: "CFA Level 2 exam prep",
    description:
      "495 CFA Level 2 vignette cards with typeset formulas, {PRICE} once. Kaplan Schweser Level II flashcards are $159. Includes a free 25-question diagnostic.",
    keywords: [
      "cfa level 2 anki deck",
      "cfa level 2 flashcards",
      "cfa level 2 practice test",
      "cfa level 2 item set prep",
      "cfa level 2 mock exam",
    ],
    intro:
      "Level 2 is item sets. These 495 cards carry typeset formulas — FCFF vs FCFE, OAS, residual income — for daily Anki review at {PRICE}. Kaplan Schweser CFA Level II flashcards are $159 printed and online. Sit the 60-question / 120-minute mock (free 25-question version) to pick weak topics before 22 official vignettes.",
  },
  "cfa-level-2-formula-reference-2026": {
    title: "CFA Level 2 Formula Sheet — 281 Formulas, Free Preview",
    headline: "CFA Level 2 Formula Sheet PDF — 281 Formulas + Free Preview & Mock",
    studyLabel: "CFA Level 2 exam prep",
    description:
      "CFA Level 2 formula sheet PDF for 2026: 281 formulas with exam traps, all 22 Standards, 80-question recall drill, 51 printable pages. Not CFA Institute material.",
    keywords: [
      "cfa level 2 formula sheet",
      "cfa level 2 formula reference",
      "cfa level 2 recall drill",
      "cfa level 2 quick reference pdf",
      "cfa level 2 formulas",
      "cfa level 2 practice test",
    ],
    intro:
      "One-page L2 cheat sheets skip item-set timing. Print the 51-page tables (every formula with when to use it and the exam trap), run the 80-question recall drill, then take the 60-question CFA Level 2 mock (free 25-question version) and study what you missed in the 495-card Anki deck. Official exam: 88 questions in 22 vignettes over 4 hours 24 minutes.",
  },
  "cfa-level-1-formula-reference-2026": {
    title: "Best CFA L1 Formula Sheet 2026 | 221 Formulas + Drill",
    headline: "Best CFA Level 1 Formula Sheet PDF 2026 — 221 Formulas + 80Q Drill",
    studyLabel: "CFA Level 1 exam prep",
    description:
      "Best CFA Level 1 formula sheet PDF for 2026: 221 typeset formulas with exam traps, all 22 Standards, 80-question recall drill, 48 print pages — not a free one-page cheat sheet. Pairs with 348-card Anki (Exam Pass $25 (lifetime)) and 60Q mock (free 25-question version). Not CFA Institute curriculum.",
    keywords: [
      "best cfa level 1 formula sheet",
      "cfa level 1 formula sheet pdf",
      "cfa level 1 formula reference",
      "cfa formula cheat sheet",
      "cfa level 1 recall drill",
    ],
    intro:
      "Free one-page cheat sheets list formulas without telling you when each applies or where candidates slip. This 48-page reference puts the exam trap next to every formula, then drills recall — the 60-question mock (free 25-question version) and companion Anki close the gaps.",
  },
  "frm-part-1-anki-deck": {
    title: "Best FRM Part 1 Anki Deck | 444 Cards + Free Mock",
    headline: "Best FRM Part 1 Anki — 444 Cards + Free Timed Mock",
    studyLabel: "FRM Part 1 exam prep",
    description:
      "Best independent FRM Part 1 Anki: 444-card .apkg (VaR, ES, Greeks, credit), Exam Pass $25 (lifetime). The free start is 25 questions. The full timed mock is 50 questions. Cheaper than AnalystPrep/Bionic Turtle 12-month packages when you want spaced repetition plus one diagnostic. Not GARP material.",
    keywords: [
      "best frm part 1 anki deck",
      "frm part 1 anki deck",
      "frm part 1 flashcards",
      "frm part 1 practice test",
      "garp frm prep",
      "frm formula deck",
    ],
    intro:
      "Monthly FRM Q-bank subscriptions help for volume practice. If you want an Anki .apkg plus a free timed diagnostic before you pay for more mocks, start here — then drill only the weak Part 1 pillars.",
  },
  "sie-exam-anki-deck": {
    title: "SIE Anki Deck 2027 | 300 Cards + 75Q Mock (25Q Free)",
    headline: "2027 SIE Exam Prep — 300 Flashcards + 75Q Mock (25Q Free)",
    studyLabel: "FINRA SIE exam prep",
    description:
      "SIE exam prep: 300 Anki flashcards + 75-question timed mock (free 25-question version; or 25Q diagnostic). Topic-weighted to FINRA blueprint. Anki deck — independent study aid, not official FINRA material.",
    keywords: [
      "sie exam prep",
      "sie exam study guide free",
      "finra sie flashcards",
      "free sie practice test",
      "sie anki deck",
    ],
    intro:
      "Americans entering brokerage and securities roles start with the SIE — this deck covers FINRA topic weights for daily recall. Use the free 25-question diagnostic for a fast gap check, or the full 75-question / 105-minute mock before exam day.",
  },
  "series-7-anki-deck": {
    title: "Series 7 Flashcards 2027 | 300 Cards + Free Mock",
    headline: "Series 7 Flashcards — 300 Top-Off Cards + 60Q Mock (25Q Free)",
    studyLabel: "Series 7 flashcards",
    description:
      "Series 7 flashcards for FINRA Top-Off: 300 Anki cards (suitability, products, options, order flow) plus a 60-question timed practice test (free 25-question version) with job-function scoring. Official exam 130 questions (125 scored + 5 pretest) / 3h45 / pass 72 / FINRA fee $395. Independent — not FINRA material.",
    keywords: [
      "series 7 flashcards",
      "series 7 anki",
      "series 7 practice test",
      "finra series 7 flashcards",
      "series 7 exam prep",
      "series 7 top off study",
    ],
    intro:
      "Looking for Series 7 flashcards after the SIE? Start with the 60-question timed readiness check (free 25-question version), then drill only weak job functions in this 300-card deck before the 125-question sit — not a Series 63 state-law pack.",
  },
  "series-63-anki-deck": {
    title: "Series 63 Flashcards 2027 — 250 NASAA Cards + Free Mock",
    headline: "Series 63 Flashcards — 250 NASAA Cards + Free Timed Mock",
    studyLabel: "Series 63 flashcards",
    description:
      "Series 63 flashcards for NASAA Uniform Securities Act: 250 Anki cards weighted to ethics, communications, agents, and BDs — plus a free 25-question diagnostic and full 60Q timed mock with topic readiness scoring. Exam Pass $25 (lifetime) .apkg. Not NASAA material.",
    keywords: [
      "series 63 flashcards",
      "series 63 anki",
      "series 63 practice test",
      "series 63 exam prep",
      "nasaa series 63",
      "uniform securities act flashcards",
    ],
    intro:
      "Searching Series 63 flashcards after SIE or Series 7? Take the free 25-question diagnostic first, then drill only the weak NASAA topics in this 250-card Anki before the 60-scored-question state sit.",
  },
  "series-65-anki-deck": {
    title: "Series 65 Prep 2027 | 240 Cards + 120Q Mock (25Q Free)",
  },
  "series-66-anki-deck": {
    title: "Series 66 Prep 2027 | 120 Cards + 60Q Mock (25Q Free)",
  },
  "cfp-certification-anki-deck": {
    title: "CFP Exam Prep 2027 | 240 Cards + 120Q Mock (25Q Free)",
  },
  "servsafe-manager-anki-deck": {
    title: "ServSafe Manager Prep | 300 Cards + Free Mock",
    headline: "ServSafe Manager Practice Test — 300 Cards + 90 Questions (Free 25-Question Version)",
    studyLabel: "ServSafe Manager exam prep",
    description:
      "ServSafe Manager / CFPM exam prep with 300 food safety flashcards — time and temperature, HACCP, hygiene, contamination — plus a 90-question ServSafe practice test (free 25-question version) online. Official: 90Q (80 scored + 10 pilot) / 2h; official pass 70% (56/80 scored) · 75% UniPrep2Go readiness target on the mock. For US restaurant managers and kitchen supervisors.",
    keywords: [
      "servsafe manager exam prep",
      "servsafe manager practice test",
      "certified food protection manager",
      "servsafe flashcards",
      "food safety manager study guide",
    ],
    intro:
      "Food-service managers need TCS temperature and HACCP recall under the clock — use the 90-question timed mock (free 25-question version), then drill weak domains in the 300-card Anki deck, included in the $25 Exam Pass (PDF guide sold separately).",
  },
  "ptcb-2026-pass-pack": {
    title: "PTCB 2026 Exam Pass — 300 Anki + Outline Study Guide PDF",
    headline: "PTCB 2026 Exam Pass — Anki + Outline Study Guide",
    studyLabel: "PTCB 2026 Exam Pass",
  },
  "ptcb-pharmacy-technician-anki-deck": {
    title: "PTCB Anki Deck 2026 — 300 PTCE Flashcards, Exam Pass $25 (lifetime)",
    headline: "PTCB Anki Deck — 300 PTCE Flashcards + Free Practice Test",
    studyLabel: "PTCB / PTCE exam prep",
    description:
      "PTCB Anki deck for the 2026 PTCE: 300 flashcards on drugs, law, DSCSA, safety, sigs and days-supply math. Exam Pass $25 (lifetime) one-time + 90-question mock (free 25-question version).",
    keywords: [
      "ptcb exam prep",
      "ptcb anki deck",
      "ptce flashcards",
      "pharmacy technician anki",
      "ptcb brand generic flashcards",
    ],
    intro:
      "US pharmacy technician candidates take the 90-question PTCB mock (free 25-question version) first for a topic readiness report, then fix only weak domains with daily flashcards. Pair with the 2026 printable study guide for domain chapters and an additional 80-question PDF practice exam.",
  },
  "ptcb-study-guide-2026": {
    title: "PTCB Outline 2026 Study Guide PDF — Blueprint + 80Q Exam, $14",
    headline: "PTCB Outline 2026 — Printable Blueprint Guide + Free Timed Mock",
    studyLabel: "PTCB outline 2026",
    description:
      "PTCB outline 2026 study guide: January PTCE blueprint weights (Medications 35%, Federal 18.75% with DSCSA, Patient Safety 23.75%, Order Entry 22.5%), 80-question practice exam, cheat sheets — plus UniPrep’s 90Q timed mock (free 25Q). $14 PDF. Not official PTCB material.",
    keywords: [
      "ptcb outline 2026",
      "ptcb blueprint 2026",
      "ptcb study guide 2026",
      "ptce 2026 blueprint",
      "ptce practice exam pdf",
      "pharmacy technician study guide pdf",
      "ptcb cheat sheet",
    ],
    intro:
      "Looking up the PTCB outline 2026? This printable blueprint maps January domain weights (DSCSA in Federal Requirements; compounding/alligation gone), adds an 80-question exam and cheat sheets, then points you to the free 25-question online diagnostic before you buy Anki or the Exam Pass $25 (lifetime).",
  },
  "california-real-estate-exam-anki-deck": {
    title: "CA Real Estate Salesperson Anki | 250 DRE Cards + Free Mock",
    headline: "California Real Estate Salesperson Anki — 250 DRE Cards + Free Mock",
    studyLabel: "California real estate exam prep",
    description:
      "Best California DRE salesperson Anki: 250 CA-only cards (agency, disclosures, contracts, math) plus a 60-question practice test from a 120-item bank (free 25-question version). Official exam is 150 questions in 3 hours. Not official DRE material.",
    keywords: [
      "best california real estate anki deck",
      "california real estate anki deck",
      "california real estate exam prep",
      "ca real estate practice test",
      "california salesperson exam flashcards",
      "dre exam study guide",
    ],
    intro:
      "National real estate Anki packs miss California disclosure timelines and DRE agency traps. Two hundred fifty state-specific cards plus a 60-question mock from a 120-item bank (free 25-question version) beat a Quizlet national dump before you buy a full Aceable-style course.",
  },
  "life-and-health-insurance-exam-anki-deck": {
    title: "Life & Health Insurance Prep 2027 | 250 Cards + Mock",
    headline: "Life & Health Insurance Exam Prep — 250 Flashcards + Free Mock",
    studyLabel: "Life & Health insurance exam prep",
    description:
      "Life & Health insurance license prep: 250 Anki flashcards (provisions, annuities, Medicare) + 60-question timed practice test online — free 25-question diagnostic, no signup. Independent study aid — not official state exam material.",
    keywords: [
      "life and health insurance practice test",
      "insurance license exam prep",
      "life health insurance flashcards",
      "insurance producer exam",
      "state insurance exam study guide",
    ],
    intro:
      "Americans studying for state Life & Health producer licensing use Anki for policy provisions, annuities, and cost-sharing concepts — then validate with the free timed practice test.",
  },
  "property-casualty-insurance-exam-anki-deck": {
    title: "P&C Insurance Prep | 250 Cards + Free Practice Test",
    headline: "Property & Casualty Insurance Exam Prep — 250 Flashcards + Free Mock",
    studyLabel: "Property & Casualty insurance exam prep",
    description:
      "Property and Casualty insurance license exam prep with 250 flashcards for homeowners, auto, commercial lines, and workers comp — plus a 60-question P&C insurance practice test (free 25-question version).",
    keywords: [
      "property casualty insurance practice test",
      "p&c insurance exam prep",
      "insurance license flashcards",
      "homeowners insurance exam questions",
      "casualty insurance study guide",
    ],
    intro:
      "US P&C licensing candidates drill policy structures, exclusions, and commercial lines on Anki, then use the free readiness check before state exam registration.",
  },
  "servsafe-manager-complete-study-guide": {
    title: "ServSafe Manager Study Guide | PDF + 70 Questions",
    headline: "ServSafe Manager Exam Prep — Printable Study Guide + 70 Questions",
    studyLabel: "ServSafe Manager exam prep",
    description:
      "ServSafe Manager printable PDF: 40 pages, 70 practice Qs, cram sheet, 7-day plan. Pairs with the 300-card Anki deck and 90-question mock (25 free).",
    keywords: [
      "servsafe manager study guide pdf",
      "servsafe manager practice questions",
      "food manager exam cram sheet",
      "servsafe pdf download",
    ],
    intro:
      "If you like to study on paper, this guide walks you through each exam domain and gives you 70 exam-style questions to check yourself. For the topics that still feel shaky, go back over them with the companion Anki deck or the free online practice test.",
  },
  "cat4-level-d-anki-deck-printable-pdf": {
    title: "CAT4 Level D Exam Prep | 200 Anki + 49-Page PDF",
    headline: "CAT4 Level D Exam Prep — Anki Deck + Printable PDF",
    studyLabel: "CAT4 Level D exam prep",
    description:
      "CAT4 Level D (Year 7 / Grade 7) bundle: 200 Anki cards plus a 49-page printable PDF with 192 worked examples for Verbal Classification, Verbal Analogies, Number Analogies, and Number Series. Official CAT4 is ~2h15 with no pass mark (SAS 100/15) and also has non-verbal and spatial batteries — those two are not in this pack. Independent — not GL Assessment.",
    keywords: [
      "cat4 level d prep",
      "cat4 anki deck",
      "cat4 printable pdf",
      "grade 7 cat4 practice",
      "year 7 selective entry prep",
      "verbal classification cat4",
      "number series cat4",
    ],
    intro:
      "CAT4 Level D is a GL Assessment cognitive battery for ages 11:6–14:11, often used in Year 7 selective entry. This bundle trains four verbal and quantitative subtests on paper and in Anki. It does not include figure matrices or spatial items, and it is not a scored school sitting — schools use Standard Age Scores, not a pass/fail cut.",
    audience:
      "Parents and tutors preparing Year 7 / Grade 7 CAT4 Level D verbal and quantitative subtests — not a full four-battery GL Assessment pack.",
  },
  "gmat-focus-anki-deck": {
    title: "GMAT Anki Deck 2027 | 200 Unique Cards + Free Mock",
    headline: "2027 GMAT Exam Prep — 200 Unique Flashcards (rewritten Oct 2026)",
    studyLabel: "GMAT exam prep",
    description:
      "Current GMAT Anki: 200 unique cards for Quant, Verbal, and Data Insights — rewritten October 2026 (no Sentence Correction, no Quant geometry, Data Sufficiency only in DI). Plus a 45-question timed mock (free 25-question version). Independent MBA prep — not GMAC material.",
    keywords: [
      "gmat anki deck",
      "gmat focus anki deck",
      "gmat flashcards 2027",
      "gmat practice test",
      "data insights gmat",
      "gmat diagnostic test",
    ],
    intro:
      "MBA applicants drill the current GMAT on Anki (SuperScore live since Aug 2026), then validate weak sections with the free timed readiness check. Bank rewritten October 2026.",
    audience:
      "MBA and business master's applicants using spaced repetition alongside official GMAC materials.",
  },
  "sat-anki-deck": {
    title: "Digital SAT Exam Prep | 160 Cards + Free Mock",
    headline: "Digital SAT Exam Prep — 160 Flashcards + Free Mock",
    studyLabel: "Digital SAT exam prep",
    description:
      "Digital SAT exam prep with 160 Anki flashcards for Reading and Writing and Math — plus a 49-question timed readiness check (free 25-question version) scored on both official section axes. Independent college admissions prep — not College Board material.",
    keywords: [
      "digital sat anki deck",
      "sat flashcards",
      "digital sat practice test",
      "sat prep course alternative",
      "sat reading and writing practice",
      "sat math flashcards",
    ],
    intro:
      "Students drill high-yield Digital SAT skills on Anki across both scored sections, then validate Reading and Writing and Math balance with the free timed readiness check before Bluebook practice.",
    audience:
      "High school students and parents using spaced repetition alongside College Board Bluebook practice.",
  },
  "hvac-epa-608-anki-deck": {
    title: "EPA 608 Anki Deck | 200 Cards + Free Mock",
    headline: "EPA 608 Anki Deck — 200 Flashcards (Core, Type I–III) + Free Mock",
    studyLabel: "EPA 608 Anki deck",
    description:
      "EPA 608 Anki deck: 200 flashcards for Core, Type I, Type II, and Type III (Section 608 Universal prep) plus a free timed readiness check (25Q free / 40Q full). Instant .apkg download. Independent — not EPA exam material.",
    keywords: [
      "epa 608 anki",
      "epa 608 anki deck",
      "epa 608 flashcards",
      "epa 608 practice test",
      "section 608 anki",
      "hvac epa 608 study",
    ],
    intro:
      "Looking for an EPA 608 Anki deck? Drill Core and Types I–III with 200 spaced-repetition cards, then validate with the free timed readiness check before you book an approved proctor — not a Quizlet set and not EPA exam material.",
  },

  "bms-building-automation-anki-deck": {
    title: "BMS / BAS Exam Prep | 120 Cards + Free Mock",
  },
  "leed-green-associate-anki-deck": {
    title: "LEED GA Prep | 220 Cards + Free Mock",
    description:
      "LEED Green Associate exam prep: 220 flashcards written to the LEED v5 exam specifications. 60-question practice test (free 25-question version) included. Instant download for USGBC credential candidates. Independent prep — not USGBC exam material.",
    keywords: [
      "leed green associate exam prep",
      "leed ga exam prep free",
      "leed green associate flashcards",
      "free leed practice test",
      "leed ga study guide",
    ],
  },
  "leed-ap-bd-c-anki-deck": {
    title: "LEED AP BD+C Prep | 120 Cards + Free Mock",
  },
  "well-ap-anki-deck": {
    title: "WELL AP Exam Prep | 250+ Cards + Free Mock",
  },
  "cem-anki-deck": {
    title: "CEM Exam Prep | 250 Cards + 50Q Mock (25Q Free)",
    headline: "Certified Energy Manager Anki — 250 Cards + Free Mock",
    description:
      "Independent AEE CEM Anki: Exam Pass $25 (lifetime) · 250 cards across five Body of Knowledge groups plus a 50-question / 50-minute timed diagnostic (free 25-question version). Official CEM is 130Q / 4h / open book / scaled 700. Not AEE’s paid 65Q self-eval and not AEE exam material.",
    keywords: [
      "cem anki",
      "certified energy manager flashcards",
      "aee cem practice test",
      "cem exam prep",
      "free cem practice questions",
    ],
  },
  "ashrae-certifications-anki-deck": {
    title: "ASHRAE Cert Prep | 250+ Cards + Free Mock",
  },
  "cdcp-anki-deck": {
    title: "CDCP Exam Prep | 250+ Cards + Free Mock",
  },
  "nebosh-anki-deck": {
    title: "NEBOSH IGC Prep | 250+ Cards + Free Mock",
    // H1: per-slug override so only the year token changes (template output was "2026 NEBOSH IGC Exam Prep — 250 cards + Free Mock").
    headline: "2027 NEBOSH IGC Exam Prep — 250 cards + Free Mock",
  },
  "cfps-anki-deck": {
    title: "CFPS Exam Prep | 400+ Cards + Free Mock",
  },
  "mrics-anki-deck": {
    title: "Best MRICS APC Anki Deck | 250+ Cards + Free Mock",
    headline: "MRICS / APC Prep — 250 Anki Cards + Free Mock",
    studyLabel: "MRICS APC interview and competency prep",
    description:
      "Best independent MRICS APC Anki: Exam Pass $25 (lifetime) · 250 cards for mandatory competencies, ethics, Level 2/3 advice, and interview structure — plus a 50-question timed diagnostic (free 25-question version). Anki deck vs Brainscape packs. Official APC is written evidence + 60-min interview, not MCQ. The QS pathway (NRM, JCT) has its own deck.",
    keywords: [
      "best mrics anki deck",
      "rics apc anki",
      "mrics flashcards",
      "apc ethics flashcards",
      "chartered surveyor anki",
      "free mrics practice questions",
    ],
    intro:
      "APC candidates need ethics and Level 3 advice under interview pressure. Use a free timed diagnostic plus an Anki .apkg for spaced mandatory/ethics recall. For QS measurement and contracts, use the separate MRICS QS deck.",
  },
  "mrics-quantity-surveying-anki-deck": {
    title: "Best MRICS QS Anki Deck | APC Cards + Free Mock",
    headline: "MRICS Quantity Surveying APC Prep — Anki Cards + Free Mock",
    studyLabel: "MRICS Quantity Surveying APC prep",
    description:
      "Best independent MRICS Quantity Surveying Anki deck for RICS APC: focused cards on NRM measurement, JCT/NEC contracts, cost planning, procurement, and ethics — plus a 50-question QS readiness check (free 25-question version). Anki deck, not a Brainscape subscription set.",
    keywords: [
      "best mrics qs anki deck",
      "mrics quantity surveying anki",
      "rics qs apc flashcards",
      "quantity surveyor apc prep",
      "nrm measurement anki",
      "free mrics qs practice questions",
    ],
    intro:
      "QS APC candidates need competency recall under interview pressure — use a pathway-specific Anki .apkg with a free timed QS mock for cost planning, measurement, and contracts, not a generic 2,000-card subscription pack.",
  },
  "gre-anki-deck": {
    title: "GRE Exam Prep | 350 Verbal & Quant Cards + Mock",
    headline: "GRE General Prep — 350 Cards + 30Q Mock (25Q Free)",
    studyLabel: "GRE exam prep",
    description:
      "GRE General Anki: 350 Verbal + Quant flashcards plus a 30-question timed readiness check (free 25-question version; 15V+15Q, both axes required). Official shorter GRE is ~1h58 / 27V+27Q + Writing — this mock is a diagnostic, not PowerPrep. Independent — not ETS material.",
    keywords: [
      "gre anki deck",
      "gre flashcards",
      "gre practice test",
      "gre verbal practice",
      "gre quant practice",
      "free gre practice questions",
    ],
    intro:
      "Graduate applicants who want a free timed Verbal+Quant baseline before PowerPrep — then a 350-card Anki deck for section repair. Free AnkiWeb vocab megas still win on word count; UniPrep is the diagnostic + V+Q deck path.",
  },
  "nha-cbcs-anki-deck": {
    title: "NHA CBCS Anki | Planned 120 Cards + Free Mock",
    headline: "NHA CBCS Prep — Planned Cards + 60Q Practice Test (25Q Free)",
    studyLabel: "NHA CBCS exam prep",
    description:
      "Planned NHA CBCS Anki for billing and coding specialist prep — coding guidelines, claims, HIPAA, revenue cycle — plus a 60-question timed practice test (free 25-question version). Official CBCS is 100+25 / 3h / scaled 390. Not AAPC CPC. Independent — not NHA material.",
    keywords: [
      "nha cbcs anki",
      "billing and coding flashcards",
      "nha cbcs practice test",
      "cbcs study guide",
      "medical billing anki",
      "free nha cbcs practice test",
    ],
    intro:
      "Billing and coding candidates who want a free timed CBCS diagnostic before NHA’s paid practice tests — then a planned 120-card .apkg for spaced repair. Not AAPC CPC and not a 125-item NHA substitute.",
  },
  "cosmetology-state-anki-deck": {
    title: "Cosmetology Anki | Planned 60 Cards + Free Mock",
    headline: "Cosmetology Theory Prep — Planned Cards + 60Q Test (25Q Free)",
    studyLabel: "cosmetology state board exam prep",
    description:
      "Planned cosmetology theory Anki for NIC-style state board prep — infection control, hair services, skin & nails — plus a 60-question timed practice test (free 25-question version). NIC Theory is typically 110Q / 90 min; practical is separate. Independent — not NIC/PSI material.",
    keywords: [
      "cosmetology anki",
      "cosmetology flashcards",
      "cosmetology practice test",
      "nic cosmetology study guide",
      "state board cosmetology practice",
      "free cosmetology practice test",
    ],
    intro:
      "Cosmetology students who want a free timed NIC-style theory diagnostic before a full-length Q-bank — then a planned 60-card .apkg for spaced repair. Theory only; verify your state CIB for time and pass score.",
  },
  "cdl-general-knowledge-anki-deck": {
    title: "CDL General Knowledge Anki | Planned 120 Cards + Free Mock",
    headline: "CDL General Knowledge Prep — Planned Cards + 60Q Test (25Q Free)",
    studyLabel: "CDL General Knowledge exam prep",
    description:
      "Planned 120-card CDL General Knowledge Anki for CLP / Class A–B written prep — vehicle systems, safe driving, cargo, hours/rules — plus a 60-question timed practice test drawn from that 120-item bank (free 25-question version). Not a live download. Typical state GK is ~50Q / 80%; this mock is longer. Independent — not a DMV exam.",
    keywords: [
      "cdl anki",
      "cdl general knowledge flashcards",
      "cdl practice test",
      "clp study guide",
      "commercial drivers license anki",
      "free cdl practice test",
    ],
    intro:
      "CLP applicants who want a free timed General Knowledge diagnostic before their state CDL manual — then a planned 120-card .apkg for spaced repair. The deck is not a live download. Knowledge only; skills/road and endorsements are separate.",
  },
  "armed-security-officer-anki-deck": {
    title: "Armed Security Anki | Planned 120 Cards + Free Mock",
    headline: "Armed Security Officer Prep — Planned Cards + 60Q Test (25Q Free)",
    studyLabel: "armed security officer exam prep",
    description:
      "Planned armed security Anki for use-of-force, weapons safety, patrol, and ethics — plus a 60-question timed written practice test (free 25-question version). State-specific licensing; not unarmed card; range qualification separate. Independent — not a state board exam.",
    keywords: [
      "armed security anki",
      "armed guard flashcards",
      "armed security practice test",
      "armed guard card study",
      "free armed security practice test",
    ],
    intro:
      "Guards upgrading to armed posts who want a free timed written diagnostic before state firearms training — then a planned 120-card .apkg. Written only; live-fire qualification is separate.",
  },
  "veterinary-assistant-anki-deck": {
    title: "Veterinary Assistant Anki | 220 Cards + Free Mock",
    headline: "Veterinary Assistant / AVA Prep — 220 Cards + 60Q Test (25Q Free)",
    studyLabel: "NAVTA AVA veterinary assistant exam prep",
    description:
      "Veterinary assistant Anki: 220 flashcards for restraint, nursing assist, hospital procedures, and safety — plus a 60-question timed practice test (free 25-question version). Official NAVTA AVA is typically 100Q / 150 min / 75%. Not VTNE. Independent — not NAVTA material.",
    keywords: [
      "veterinary assistant anki",
      "navta ava flashcards",
      "ava practice test",
      "veterinary assistant study guide",
      "free veterinary assistant practice test",
    ],
    intro:
      "VA students who want a free timed AVA-style diagnostic before VetMedTeam’s official exam — then a Exam Pass $25 (lifetime) · 220-card .apkg. Not the VTNE technician pathway.",
  },
  "medical-scribe-anki-deck": {
    title: "Medical Scribe Anki | 120 Cards + 60Q Mock (25Q Free)",
    headline: "Medical Scribe Exam Prep — 120 Flashcards + Free Mock",
    studyLabel: "medical scribe documentation and HIPAA exam prep",
    description:
      "Medical scribe Anki: 120 cards on SOAP/HPI documentation, terminology, EHR workflow, and HIPAA — plus a 60-question timed practice test (free 25-question version) from a bank of 120 questions. AHDPG MSCE is ~100Q / 75 min / 80%. Not CCMA or CMA. Independent — not AHDPG or ACMSS material.",
    keywords: [
      "medical scribe anki",
      "medical scribe flashcards",
      "msce practice test",
      "medical scribe study guide",
      "free medical scribe practice test",
    ],
    intro:
      "Scribes and scribe candidates who want a free timed documentation-and-HIPAA diagnostic before an employer check or AHDPG MSCE — then a 120-card .apkg for weak topics. Not a CCMA/CMA clinical-skills pathway.",
  },
  "ardms-spi-anki-deck": {
    title: "ARDMS SPI Anki 2027 | 120 Cards + 60Q Mock (25Q Free)",
    headline: "ARDMS SPI Exam Prep — 120 Flashcards + Free Mock",
    studyLabel: "ARDMS SPI ultrasound physics exam prep",
    description:
      "ARDMS SPI Anki: 120 cards on ultrasound physics, transducers/beam, Doppler, and artifacts/safety — plus a 60-question timed practice test (free 25-question version) from a bank of 120 questions. Official SPI is ~110Q / 2h / scaled 555. Text/physics only — not ABD/OB. Independent — not ARDMS material.",
    keywords: [
      "ardms spi anki",
      "spi flashcards",
      "ultrasound physics anki",
      "spi practice test",
      "free ardms spi practice test",
    ],
    intro:
      "Sonography students and working sonographers who want a free timed SPI physics diagnostic before the official ~110Q sitting — then a 120-card .apkg for weak topics. Not ABD/OB image interpretation.",
  },
  "bench-energy-metal-trader-anki-deck": {
    title: "Best Metal Trader Anki | 202 LME Desk Cards",
    headline: "Best Metal Trader Anki — 202 LME & Metals Desk Cards",
    studyLabel: "metals trading desk vocabulary",
    description:
      "Best metals desk Anki: 202 LME flashcards for cash/3M carry, contango/backwardation, base and precious benchmarks. For new metals analysts; bundle with oil/coal in the Commodity Trader Pack.",
    keywords: [
      "best metal trader anki deck",
      "lme flashcards",
      "lme anki cards",
      "metals trading flashcards",
      "commodity trading vocabulary",
      "base metals lexicon",
    ],
  },
  // WP-D 24 Nov 2026: per-slug override so only the year token changes (template output was "2026 PMP Exam Prep | 346 cards + Free Practice Test").
  "pmp-anki-deck": {
    title: "2027 PMP Exam Prep | 346 cards + Free Practice Test",
    // H1: per-slug override so only the year token changes (template output was "2026 PMP Exam Prep — 346 cards + Free Mock").
    headline: "2027 PMP Exam Prep — 346 cards + Free Mock",
  },
  "bench-energy-oil-trader-anki-deck": {
    title: "Oil Trader Lexicon | 211 Crude Oil Anki Cards",
  },
  "bench-energy-coal-trader-anki-deck": {
    title: "Coal Trader Lexicon | 221 Thermal Coal Anki Cards",
  },
  "dubai-rera-broker-anki-deck": {
    title: "Dubai Real Estate Broker Exam Pass | Practice tests",
    headline: "Dubai Real Estate Broker (DLD / RERA) — Exam Pass",
    studyLabel: "Dubai broker practice tests",
    description:
      "Exam Pass for the Dubai Real Estate Broker practice test: unlimited timed mocks, on-site question review, and topic scoring from a 265-item curated bank. Stripe checkout on uniprep2go.study. No downloadable Anki file on this page yet. Independent practice — not DLD or RERA material.",
    keywords: [
      "dubai real estate broker exam",
      "dld rera practice test",
      "dubai broker mock exam",
      "rera broker exam prep",
      "dubai brokerage exam pass",
    ],
    intro:
      "Candidates preparing for the DLD Real Estate Brokerage Exam use timed mocks and on-site review from a curated bank aligned to the practice guide themes. This study hub sells Exam Pass only until a separate Anki export ships.",
  },
};

function mergeProfile(
  deck: SeoDeck,
  mock?: MockExamConfig,
): DeckSeoProfile {
  const defaults: DeckSeoProfile = {
    title: defaultTitle(deck, mock),
    description: defaultDescription(deck, mock),
    keywords: defaultKeywords(deck, mock),
    headline: defaultHeadline(deck, mock),
    intro: deck.directAnswer.replace(/\{PRICE\}/g, "See checkout").slice(0, 320),
    audience: deck.audience,
    studyLabel: studyLabelFor(deck),
  };

  const override = deckSeoProfiles[deck.slug];
  if (!override) return defaults;

  return { ...defaults, ...override };
}

export function getDeckSeoProfile(deck: SeoDeck, mock = getLinkedMock(deck.slug)) {
  const profile = mergeProfile(deck, mock);
  const fill = (text: string) => withCatalogProductPrices(text, deck.slug);
  return {
    ...profile,
    title: fill(profile.title),
    description: fill(profile.description),
    headline: fill(profile.headline),
    intro: fill(profile.intro),
    audience: fill(profile.audience),
    studyLabel: fill(profile.studyLabel),
  };
}

export function buildDeckSeoTitle(deck: SeoDeck) {
  return fitSeoTitle(getDeckSeoProfile(deck).title, SEO_TITLE_MAX);
}

function deckMetaHasPriceInLead(title: string, description: string): boolean {
  return /\$\d/.test(description.slice(0, 120)) || /\$\d/.test(title);
}

function withDeckSnippetPrice(deck: SeoDeck, description: string): string {
  const profile = getDeckSeoProfile(deck);
  let out = scrubStandaloneDeckProductFraming(description, deck.slug);
  if (!deckMetaHasPriceInLead(profile.title, out)) {
    const format = deck.format === "PDF" ? "PDF" : "apkg";
    if (deckHasExamPassSurface(deck.slug)) {
      out = `${examPassDeckSnippetLead(deck)} ${out}`;
    } else if (getCatalogListPriceUsd(deck.slug, format) > 0) {
      const priceLabel = getDeckDisplayPriceLabel(deck, format);
      out = `${priceLabel} one-time — ${out}`;
    }
  }
  return scrubExamPassBuyerSurface(withCatalogProductPrices(out, deck.slug), {
    deckSlug: deck.slug,
  });
}

export function buildDeckSeoDescription(deck: SeoDeck) {
  return withDeckSnippetPrice(deck, getDeckSeoProfile(deck).description);
}

/** SERP meta — sentence-safe trim after price lead injection. */
export function buildDeckSeoMetaDescription(deck: SeoDeck): string {
  const full = buildDeckSeoDescription(deck);
  return full.length > SEO_META_DESCRIPTION_MAX ? fitMetaDescription(full) : full;
}

export function buildDeckSeoKeywords(deck: SeoDeck) {
  return getDeckSeoProfile(deck).keywords;
}

export function buildDeckSeoHeadline(deck: SeoDeck) {
  return getDeckSeoProfile(deck).headline;
}

export function buildDeckSearchFaqs(deck: SeoDeck) {
  const profile = getDeckSeoProfile(deck);
  const mock = getLinkedMock(deck.slug);
  const pageUrl = absoluteUrl(`/decks/${deck.slug}`);
  const content = contentLabel(deck);

  const faqs = [
    {
      question: `How do I prepare for the ${deck.shortName} exam?`,
      answer: `${profile.intro} Use it for daily active recall${mock ? `, then run the linked free practice test to find weak topics` : ""}.`,
    },
    {
      question: `Are there ${deck.shortName} flashcards?`,
      answer: `Yes. ${siteConfig.name} publishes ${content} for ${deck.shortName} at ${pageUrl} with sample cards, topic coverage, and machine-readable product facts.`,
    },
    {
      question: `Who is this ${deck.shortName} study material for?`,
      answer: profile.audience,
    },
  ];

  if (mock) {
    const mockUrl = absoluteUrl(`/mock-exams/${mock.slug}`);
    faqs.push({
      question: `Is there a free ${deck.shortName} practice test?`,
      answer: `Yes. Take ${buildMockSeoTitle(mock)} at ${mockUrl}. It includes ${mock.questionCount} timed questions, topic scoring, and a remediation plan linked back to this deck.`,
    });
  } else if (deck.slug === "ptcb-study-guide-2026") {
    faqs.push({
      question: "Where does the free PTCB mock fit with this outline guide?",
      answer:
        "Take the free 25-question PTCB diagnostic (or the full 90Q session on the PTCB Exam Pass) at /mock-exams/ptcb-pharmacy-technician-mock for timed domain readiness first. This PDF’s 80-question exam is for outline reading; the separate 300-card Anki (or Exam Pass $25 (lifetime) with both) is for weak-topic remediation.",
    });
    faqs.push({
      question: "What is the PTCB outline 2026 / January PTCE blueprint?",
      answer:
        "Medications 35%, Federal Requirements 18.75% (DSCSA included), Patient Safety & QA 23.75%, Order Entry & Processing 22.5% — compounding and alligation removed. This printable guide maps those blueprint weights chapter by chapter.",
    });
  }

  return faqs;
}

export function buildDeckSeoPageCopy(deck: SeoDeck) {
  const profile = getDeckSeoProfile(deck);

  return {
    headline: profile.headline,
    intro: profile.intro,
    audience: profile.audience,
    studyLabel: profile.studyLabel,
    topicSummary: deck.facts.topics,
    category: deck.category as DeckCategory,
  };
}

export function getDeckLinkedMock(slug: string) {
  return getLinkedMock(slug);
}

/** All readiness checks that funnel to this deck (e.g. six citizenship mocks → one bundle). */
export function getDeckLinkedMocks(slug: string) {
  return getLinkedMocks(slug);
}
