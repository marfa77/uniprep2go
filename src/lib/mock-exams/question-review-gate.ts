import type { MockQuestionReview, MockReport } from "./types";
import type { MockRunnerUiLocale } from "./runner-ui-locale";
import { localeCopyOrEn } from "./locale-copy-fallback";

export const FREE_QUESTION_REVIEW_PREVIEW_COUNT = 3;

export function hasFullMockReportAccess(input: {
  paywallEnabled: boolean;
  examPassUnlocked: boolean;
  /** True when this attempt used the free preview session (not a paid / pass session). */
  sessionWasFree: boolean;
}): boolean {
  if (!input.paywallEnabled) return true;
  if (input.examPassUnlocked) return true;
  if (!input.sessionWasFree) return true;
  return false;
}

export function hasFullQuestionReviewAccess(input: {
  paywallEnabled: boolean;
  examPassUnlocked: boolean;
  /** True when this attempt used the free diagnostic session (not a paid / pass session). */
  sessionWasFree: boolean;
}): boolean {
  return hasFullMockReportAccess(input);
}

/** Incorrect items first, then correct — preview shows teaching value immediately. */
export function orderQuestionReviewForPreview(
  review: readonly MockQuestionReview[],
): MockQuestionReview[] {
  const incorrect = review.filter((item) => !item.isCorrect);
  const correct = review.filter((item) => item.isCorrect);
  return [...incorrect, ...correct];
}

export function pickPreviewUnlockedQuestionIds(
  review: readonly MockQuestionReview[],
  limit = FREE_QUESTION_REVIEW_PREVIEW_COUNT,
): Set<string> {
  const ordered = orderQuestionReviewForPreview(review);
  return new Set(ordered.slice(0, limit).map((item) => item.questionId));
}

export function lockedQuestionExplanationCount(
  total: number,
  unlockedCount: number,
): number {
  return Math.max(0, total - unlockedCount);
}

export type QuestionReviewGateCopy = {
  paidIncludesFullExplanations: string;
  lockedCount: (count: number) => string;
  unlockCta: string;
  unlockLead: string;
};

const GATE_EN: QuestionReviewGateCopy = {
  paidIncludesFullExplanations:
    "Paid tests & Exam Pass include full error explanations for every question.",
  lockedCount: (count: number) =>
    `${count} more error explanation${count === 1 ? "" : "s"} locked`,
  unlockCta: "Unlock all explanations",
  unlockLead:
    "See why every answer was right or wrong — the same teaching notes included with Exam Pass.",
};

const GATE_COPY: Partial<Record<MockRunnerUiLocale, QuestionReviewGateCopy>> = {
  fr: {
    paidIncludesFullExplanations:
      "Les tests payants et l'Exam Pass incluent les corrections détaillées de toutes les erreurs.",
    lockedCount: (count: number) =>
      `${count} correction${count === 1 ? "" : "s"} supplémentaire${count === 1 ? "" : "s"} verrouillée${count === 1 ? "" : "s"}`,
    unlockCta: "Débloquer toutes les explications",
    unlockLead:
      "Comprenez chaque bonne ou mauvaise réponse — les mêmes explications détaillées qu'avec l'Exam Pass.",
  },
  es: {
    paidIncludesFullExplanations:
      "Los tests de pago y Exam Pass incluyen explicaciones completas de cada error.",
    lockedCount: (count: number) =>
      count === 1
        ? `${count} explicación de error más bloqueada`
        : `${count} explicaciones de error más bloqueadas`,
    unlockCta: "Desbloquear todas las explicaciones",
    unlockLead:
      "Entiende por qué cada respuesta era correcta o no — las mismas notas pedagógicas del Exam Pass.",
  },
  de: {
    paidIncludesFullExplanations:
      "Kostenpflichtige Tests und Exam Pass enthalten vollständige Fehlererklärungen zu jeder Frage.",
    lockedCount: (count: number) =>
      `${count} weitere Fehlererklärung${count === 1 ? "" : "en"} gesperrt`,
    unlockCta: "Alle Erklärungen freischalten",
    unlockLead:
      "Sehen Sie, warum jede Antwort richtig oder falsch war — dieselben Lerntexte wie beim Exam Pass.",
  },
  nl: {
    paidIncludesFullExplanations:
      "Betaalde tests en Exam Pass bevatten volledige foutuitleg bij elke vraag.",
    lockedCount: (count: number) =>
      `nog ${count} foutuitleg${count === 1 ? "" : "en"} vergrendeld`,
    unlockCta: "Alle uitleg ontgrendelen",
    unlockLead:
      "Zie waarom elk antwoord goed of fout was — dezelfde uitleg als bij Exam Pass.",
  },
  it: {
    paidIncludesFullExplanations:
      "I test a pagamento e Exam Pass includono spiegazioni complete degli errori per ogni domanda.",
    lockedCount: (count: number) =>
      `altre ${count} spiegazione${count === 1 ? "" : "i"} degli errori bloccate`,
    unlockCta: "Sblocca tutte le spiegazioni",
    unlockLead:
      "Capisci perché ogni risposta era giusta o sbagliata — le stesse note didattiche dell'Exam Pass.",
  },
  pt: {
    paidIncludesFullExplanations:
      "Testes pagos e Exam Pass incluem explicações completas de erros em cada pergunta.",
    lockedCount: (count: number) =>
      `mais ${count} explicação${count === 1 ? "" : "ões"} de erro bloqueada${count === 1 ? "" : "s"}`,
    unlockCta: "Desbloquear todas as explicações",
    unlockLead:
      "Veja porque cada resposta estava certa ou errada — as mesmas notas pedagógicas do Exam Pass.",
  },
  cs: {
    paidIncludesFullExplanations:
      "Placené testy a Exam Pass zahrnují úplné vysvětlení chyb u každé otázky.",
    lockedCount: (count: number) =>
      `dalších ${count} vysvětlení chyb uzamčeno`,
    unlockCta: "Odemknout všechna vysvětlení",
    unlockLead:
      "Pochopte, proč byla každá odpověď správně či špatně — stejné výukové poznámky jako u Exam Pass.",
  },
  pl: {
    paidIncludesFullExplanations:
      "Płatne testy i Exam Pass zawierają pełne wyjaśnienia błędów przy każdym pytaniu.",
    lockedCount: (count: number) =>
      `jeszcze ${count} wyjaśnien${count === 1 ? "ie" : "ia"} błędu zablokowane`,
    unlockCta: "Odblokuj wszystkie wyjaśnienia",
    unlockLead:
      "Zobacz, dlaczego każda odpowiedź była dobra lub zła — te same notatki co w Exam Pass.",
  },
  da: {
    paidIncludesFullExplanations:
      "Betalte tests og Exam Pass inkluderer fulde fejlforklaringer til hvert spørgsmål.",
    lockedCount: (count: number) =>
      `${count} flere fejlforklaring${count === 1 ? "" : "er"} låst`,
    unlockCta: "Lås alle forklaringer op",
    unlockLead:
      "Se hvorfor hvert svar var rigtigt eller forkert — samme undervisningsnoter som ved Exam Pass.",
  },
  fi: {
    paidIncludesFullExplanations:
      "Maksulliset testit ja Exam Pass sisältävät täydet virheselitykset jokaiseen kysymykseen.",
    lockedCount: (count: number) =>
      `${count} virheselite${count === 1 ? "" : "ttä"} lisää lukittu`,
    unlockCta: "Avaa kaikki selitykset",
    unlockLead:
      "Näe miksi jokainen vastaus oli oikein tai väärin — samat opetusmuistiinpanot kuin Exam Passissa.",
  },
  nb: {
    paidIncludesFullExplanations:
      "Betalte tester og Exam Pass inkluderer full feilforklaring for hvert spørsmål.",
    lockedCount: (count: number) =>
      `${count} flere feilforklaring${count === 1 ? "" : "er"} låst`,
    unlockCta: "Lås opp alle forklaringer",
    unlockLead:
      "Se hvorfor hvert svar var riktig eller feil — samme undervisningsnotater som med Exam Pass.",
  },
  sv: {
    paidIncludesFullExplanations:
      "Betalda tester och Exam Pass inkluderar fullständiga felförklaringar för varje fråga.",
    lockedCount: (count: number) =>
      `${count} fler felförklaring${count === 1 ? "" : "ar"} låsta`,
    unlockCta: "Lås upp alla förklaringar",
    unlockLead:
      "Se varför varje svar var rätt eller fel — samma undervisningsanteckningar som i Exam Pass.",
  },
};

export function getQuestionReviewGateCopy(locale: MockRunnerUiLocale): QuestionReviewGateCopy {
  return localeCopyOrEn(locale, GATE_COPY, GATE_EN);
}

function redactReviewItem(item: MockQuestionReview): MockQuestionReview {
  return {
    ...item,
    explanation: "",
    distractorExplanation: null,
  };
}

/** Server: readiness verdict notes and repair plan require Exam Pass on free sessions. */
export function gateMockReportReadiness(
  report: MockReport,
  fullAccess: boolean,
): MockReport {
  if (fullAccess) return report;
  return {
    ...report,
    verdictExplanation: "",
    repairPlan: [],
    pacing: {
      ...report.pacing,
      pacingNote: "",
    },
  };
}

/** Server + client: strip explanations beyond the free preview for unpaid free attempts. */
export function gateMockReportQuestionReview(
  report: MockReport,
  fullAccess: boolean,
): MockReport {
  if (fullAccess || report.questionReview.length <= FREE_QUESTION_REVIEW_PREVIEW_COUNT) {
    return report;
  }
  const unlockedIds = pickPreviewUnlockedQuestionIds(report.questionReview);
  return {
    ...report,
    questionReview: report.questionReview.map((item) =>
      unlockedIds.has(item.questionId) ? item : redactReviewItem(item),
    ),
  };
}

export function isQuestionReviewExplanationUnlocked(
  item: MockQuestionReview,
  unlockedIds: Set<string>,
  fullAccess: boolean,
): boolean {
  if (fullAccess) return true;
  return unlockedIds.has(item.questionId);
}