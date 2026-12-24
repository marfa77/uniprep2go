import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";
import { EXAM_PASS_OFFER, EXAM_PASS_PRICE_USD } from "./exam-pass-buyer";
import { civicExamPassListPriceLabel } from "./civic-exam-pass-price-label";
import { FREE_DIAGNOSTIC_QUESTIONS } from "./free-diagnostic";
import { hasCuratedPreview } from "./free-preview";
import type { MockExamConfig } from "./types";

const FREE_PRACTICE_QUESTION =
  /^(is there|are there|where is|where can i (take|find)|which .+ have|do you have)\b[^?]*\bfree\b([^?]*)\b(practice tests?|mocks?|readiness checks?|diagnostics?)\b/i;

const ALREADY_DISCLOSED =
  /first \d+ questions free in fixed bank order|first \d+ questions|\d+ questions free in fixed bank order|unlimited retakes on that sample|first (UniPrep2Go )?(timed )?(mock|attempt)\b[^.;]{0,80}\bfree|first mock free|free \d+-question diagnostic|preguntas gratuitas|kostenlos|gratis vragen|domande gratuite|grátis|zdarma|gratis spør|ilmaista|obegränsade/i;

function examFromQuestion(match: RegExpMatchArray): string | undefined {
  const name = match[3]
    ?.replace(/\b(online|timed|full|official|an?|the|uniprep2go)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return name && name.length <= 60 ? name : undefined;
}

type AccessTailCopy = {
  tail: (examName?: string) => string;
  ruleOneAttempt: (config: MockExamConfig) => string;
};

const EN: AccessTailCopy = {
  tail: (exam) =>
    exam
      ? `Every UniPrep2Go practice test, including this ${exam} one, includes the first ${FREE_DIAGNOSTIC_QUESTIONS} questions free in fixed bank order (Exam or Learn mode, no signup) with unlimited retakes on that sample; full-length simulations, readiness score, and complete error explanations use one $${EXAM_PASS_PRICE_USD} Exam Pass (${EXAM_PASS_OFFER}).`
      : `Every UniPrep2Go practice test ${`includes the first ${FREE_DIAGNOSTIC_QUESTIONS} questions free in fixed bank order (Exam or Learn mode, no signup) with unlimited retakes on that sample; full-length simulations, readiness score, and complete error explanations use one $${EXAM_PASS_PRICE_USD} Exam Pass (${EXAM_PASS_OFFER}).`}`,
  ruleOneAttempt: () =>
    `One. Each live UniPrep2Go exam SKU has one $${EXAM_PASS_PRICE_USD} Exam Pass (lifetime, secure card payment on uniprep2go.study).`,
};

const TABLE: Partial<Record<MockRunnerUiLocale, AccessTailCopy>> = {
  fr: {
    tail: (exam) =>
      exam
        ? `Chaque entraînement UniPrep2Go, y compris pour ${exam}, inclut les ${FREE_DIAGNOSTIC_QUESTIONS} premières questions gratuites dans l'ordre fixe (mode Examen ou Apprentissage, sans compte) avec reprises gratuites illimitées sur cet échantillon ; les simulateurs complets, le score de préparation et les explications complètes passent par un Exam Pass à ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`
        : `Chaque entraînement UniPrep2Go inclut les ${FREE_DIAGNOSTIC_QUESTIONS} premières questions gratuites dans l'ordre fixe (mode Examen ou Apprentissage, sans compte) avec reprises gratuites illimitées ; les simulateurs complets, le score et les explications complètes passent par un Exam Pass à ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Les ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} premières questions sont gratuites (ordre fixe, reprises gratuites illimitées) ; le simulateur complet et les explications détaillées passent par l'Exam Pass ${civicExamPassListPriceLabel(config.slug, "fr")} à vie.`,
  },
  es: {
    tail: (exam) =>
      `Cada simulación UniPrep2Go${exam ? `, incluida la de ${exam},` : ""} incluye las ${FREE_DIAGNOSTIC_QUESTIONS} primeras preguntas gratis en orden fijo (modo Examen o Aprendizaje, sin registro) con repeticiones gratuitas ilimitadas en esa muestra; las simulaciones completas, la puntuación de preparación y las explicaciones completas requieren Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Una. Las primeras ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} preguntas son gratis (orden fijo, repeticiones gratuitas ilimitadas); el simulacro completo y las explicaciones detalladas requieren Exam Pass ${civicExamPassListPriceLabel(config.slug, "es")} de por vida.`,
  },
  de: {
    tail: () =>
      `Jede UniPrep2Go-Prüfungssimulation enthält die ersten ${FREE_DIAGNOSTIC_QUESTIONS} Fragen kostenlos in fester Reihenfolge (Prüfungs- oder Lernmodus, ohne Anmeldung) mit unbegrenzten Gratis-Wiederholungen; volle Simulationen, Bereitschaftsbewertung und vollständige Erklärungen laufen über Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `So viele Sie möchten: Die ersten ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} Fragen sind gratis (feste Reihenfolge, unbegrenzte Gratis-Wiederholungen); volle Simulation und Erklärungen gibt es mit dem Exam Pass für ${civicExamPassListPriceLabel(config.slug, "de")} lebenslang.`,
  },
  nl: {
    tail: () =>
      `Elke UniPrep2Go-oefensimulatie bevat de eerste ${FREE_DIAGNOSTIC_QUESTIONS} vragen gratis in vaste volgorde (Examen- of Leermodus, geen account) met onbeperkte gratis herkansingen op dat staal; volledige simulaties, gereedheidsscore en volledige uitleg vereisen Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Eén. De eerste ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} vragen zijn gratis (vaste volgorde, onbeperkte gratis herkansingen); volledige simulatie en uitleg via Exam Pass ${civicExamPassListPriceLabel(config.slug, "nl")} levenslang.`,
  },
  it: {
    tail: () =>
      `Ogni simulazione UniPrep2Go include le prime ${FREE_DIAGNOSTIC_QUESTIONS} domande gratuite in ordine fisso (modalità Esame o Apprendimento, senza account) con ripetizioni gratuite illimitate su quel campione; simulazioni complete, punteggio di preparazione e spiegazioni complete richiedono Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Una. Le prime ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} domande sono gratuite (ordine fisso, ripetizioni gratuite illimitate); simulazione completa e spiegazioni tramite Exam Pass ${civicExamPassListPriceLabel(config.slug, "it")} a vita.`,
  },
  pt: {
    tail: () =>
      `Cada simulação UniPrep2Go inclui as primeiras ${FREE_DIAGNOSTIC_QUESTIONS} perguntas grátis em ordem fixa (modo Exame ou Aprendizagem, sem registo) com repetições grátis ilimitadas nessa amostra; simulações completas, pontuação de preparação e explicações completas requerem Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Uma. As primeiras ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} perguntas são grátis (ordem fixa, repetições grátis ilimitadas); simulação completa e explicações via Exam Pass ${civicExamPassListPriceLabel(config.slug, "pt")} vitalício.`,
  },
  cs: {
    tail: () =>
      `Každá simulace UniPrep2Go zahrnuje prvních ${FREE_DIAGNOSTIC_QUESTIONS} otázek zdarma ve stejném pořadí (režim zkoušky nebo učení, bez registrace) s neomezenými bezplatnými opakováními; plné simulace, skóre připravenosti a úplná vysvětlení vyžadují Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Jedna. Prvních ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} otázek je zdarma (pevné pořadí, neomezená bezplatná opakování); plná simulace a vysvětlení přes Exam Pass ${civicExamPassListPriceLabel(config.slug, "cs")} navždy.`,
  },
  pl: {
    tail: () =>
      `Każda symulacja UniPrep2Go obejmuje pierwsze ${FREE_DIAGNOSTIC_QUESTIONS} pytań gratis w stałej kolejności (tryb egzaminu lub nauki, bez rejestracji) z nieograniczonymi darmowymi powtórkami tej próbki; pełne symulacje, wynik gotowości i pełne wyjaśnienia wymagają Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Jedna. Pierwsze ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} pytań są gratis (stała kolejność, nieograniczone darmowe powtórki); pełna symulacja i wyjaśnienia przez Exam Pass ${civicExamPassListPriceLabel(config.slug, "pl")} na zawsze.`,
  },
  da: {
    tail: () =>
      `Hver UniPrep2Go-øvelsessimulation inkluderer de første ${FREE_DIAGNOSTIC_QUESTIONS} spørgsmål gratis i fast rækkefølge (eksamens- eller læretilstand, uden konto) med ubegrænsede gratis genforsøg på den prøve; fulde simulationer, klarhedsscore og fulde forklaringer kræver Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Én. De første ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} spørgsmål er gratis (fast rækkefølge, ubegrænsede gratis genforsøg); fuld simulation og forklaringer via Exam Pass ${civicExamPassListPriceLabel(config.slug, "da")} livstid.`,
  },
  fi: {
    tail: () =>
      `Jokainen UniPrep2Go-simulaatio sisältää ensimmäiset ${FREE_DIAGNOSTIC_QUESTIONS} kysymystä ilmaiseksi samassa järjestyksessä (tentti- tai opiskelutila, ei tiliä) rajoittamattomilla ilmaisilla uusinnoilla; täydet simulaatiot, valmiuspisteet ja täydet selitykset vaativat Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Yksi. Ensimmäiset ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} kysymystä ovat ilmaisia (kiinteä järjestys, rajattomat ilmaiset uusinnat); täysi simulaatio ja selitykset Exam Passilla ${civicExamPassListPriceLabel(config.slug, "fi")} eliniäksi.`,
  },
  nb: {
    tail: () =>
      `Hver UniPrep2Go-øvingssimulering inkluderer de første ${FREE_DIAGNOSTIC_QUESTIONS} spørsmålene gratis i fast rekkefølge (eksamens- eller læremodus, uten konto) med ubegrensede gratis forsøk på den prøven; fulle simuleringer, klarhetsscore og full forklaring krever Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `Én. De første ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} spørsmålene er gratis (fast rekkefølge, ubegrensede gratis forsøk); full simulering og forklaringer via Exam Pass ${civicExamPassListPriceLabel(config.slug, "nb")} livstid.`,
  },
  sv: {
    tail: () =>
      `Varje UniPrep2Go-övningssimulering inkluderar de första ${FREE_DIAGNOSTIC_QUESTIONS} frågorna gratis i samma ordning (tentamen- eller inlärningsläge, inget konto) med obegränsade gratis omtag på det urvalet; fullständiga simuleringar, beredskapspoäng och fullständiga förklaringar kräver Exam Pass ${EXAM_PASS_PRICE_USD} $ (${EXAM_PASS_OFFER}).`,
    ruleOneAttempt: (config) =>
      `En. De första ${config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS} frågorna är gratis (fast ordning, obegränsade gratis omtag); full simulering och förklaringar via Exam Pass ${civicExamPassListPriceLabel(config.slug, "sv")} livstid.`,
  },
};

export function withCivicMockAccessDisclosure<T extends { question: string; answer: string }>(
  faqs: T[],
  locale: MockRunnerUiLocale,
  config: MockExamConfig,
): T[] {
  const copy = localeCopyOrEn(locale, TABLE, EN);
  return faqs.map((faq) => {
    const match = faq.question.trim().match(FREE_PRACTICE_QUESTION);
    if (!match || ALREADY_DISCLOSED.test(faq.answer)) {
      return faq;
    }
    const answer = faq.answer.trimEnd();
    const joiner = /[.!?)]$/.test(answer) ? " " : ". ";
    return { ...faq, answer: `${answer}${joiner}${copy.tail(examFromQuestion(match))}` };
  });
}

export function civicMockAccessRuleOneAttempt(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
): string {
  if (hasCuratedPreview(config.slug)) {
    const count = config.freeQuestionCount ?? FREE_DIAGNOSTIC_QUESTIONS;
    if (locale === "fr") {
      return `Une. Les ${count} questions gratuites couvrent tous les thèmes (reprises gratuites illimitées) ; le simulateur complet et les explications détaillées passent par l'Exam Pass ${civicExamPassListPriceLabel(config.slug, "fr")} à vie.`;
    }
    if (locale === "nl") {
      return `Eén. De ${count} gratis vragen dekken alle thema's (onbeperkte gratis herkansingen); volledige simulatie en uitleg via Exam Pass ${civicExamPassListPriceLabel(config.slug, "nl")} levenslang.`;
    }
  }
  const copy = localeCopyOrEn(locale, TABLE, EN);
  return copy.ruleOneAttempt(config);
}