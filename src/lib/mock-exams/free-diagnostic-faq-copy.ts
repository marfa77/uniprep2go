import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";
import { freeDiagnosticMinutes, resolveFreeQuestionCount } from "./free-diagnostic";
import { hasCuratedPreview } from "./free-preview";
import type { MockExamConfig } from "./types";
import { EXAM_PASS_PRICE_USD, EXAM_PASS_PRODUCT_NAME } from "./exam-pass-buyer";

function englishWhyAnswer(config: MockExamConfig): string {
  const freeCount = resolveFreeQuestionCount(config);
  const freeMin = freeDiagnosticMinutes(config);
  const fullCount = config.questionCount;
  return `It is a diagnostic: the free ${freeCount} questions are always the first ${freeCount} questions in the bank in the same order (unlimited free retakes). Exam Pass unlocks the full ${fullCount}-question timed mock. Enough to rank your weakest topics, short enough to finish in about ${freeMin} minutes in one sitting. With 1–6 questions per topic it is a quick read, not a verdict; for a full-length timed score, run the ${fullCount}-question / ${config.durationMinutes}-minute mock.`;
}

function englishFreeCountSnippet(config: MockExamConfig): string {
  const freeCount = resolveFreeQuestionCount(config);
  const freeMin = freeDiagnosticMinutes(config);
  if (hasCuratedPreview(config.slug)) {
    return ` The free sample covers all ${config.topics.length} topics in ${freeCount} questions (${freeMin} minutes). You can repeat the same set for free.`;
  }
  return ` The free first attempt is the first ${freeCount} questions in the bank / ${freeMin}-minute diagnostic (unlimited free retakes); the full session runs on the $${EXAM_PASS_PRICE_USD} ${EXAM_PASS_PRODUCT_NAME} for this exam.`;
}

type FaqStrings = { whyFreeDiagnostic: (config: MockExamConfig) => string };

const FAQ_BY_LOCALE: Partial<Record<MockRunnerUiLocale, FaqStrings>> = {
  fr: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `C'est un diagnostic : les ${freeCount} questions gratuites sont toujours les ${freeCount} premières de la banque, dans le même ordre (reprises gratuites illimitées). L'Exam Pass débloque le simulateur complet de ${fullCount} questions chronométré. Assez pour classer vos thèmes faibles, assez court pour finir en environ ${freeMin} minutes. Avec 1 à 6 questions par thème, c'est une lecture rapide, pas un verdict ; pour un score chronométré complet, passez le simulateur de ${fullCount} questions / ${config.durationMinutes} minutes.`;
    },
  },
  es: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Es un diagnóstico: las ${freeCount} preguntas gratuitas son siempre las ${freeCount} primeras del banco de preguntas, en el mismo orden (repeticiones gratuitas ilimitadas). Exam Pass desbloquea el simulacro cronometrado completo de ${fullCount} preguntas. Sirve para ordenar tus temas débiles y cabe en unos ${freeMin} minutos. Con 1–6 preguntas por tema es una lectura rápida, no un veredicto; para una puntuación a tiempo en la sesión completa, haz el simulacro de ${fullCount} preguntas / ${config.durationMinutes} minutos.`;
    },
  },
  de: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Das ist ein Diagnose-Test: Die ${freeCount} Gratisfragen sind immer die ersten ${freeCount} Fragen der Bank in derselben Reihenfolge (unbegrenzte Gratis-Wiederholungen). Exam Pass schaltet den vollständigen ${fullCount}-Fragen-Simulator mit Zeit frei. Genug, um Schwächen zu erkennen, kurz genug für etwa ${freeMin} Minuten. Mit 1–6 Fragen pro Thema nur ein schneller Überblick — für einen vollständigen Zeitscore den ${fullCount}-Fragen- / ${config.durationMinutes}-Minuten-Simulator nutzen.`;
    },
  },
  nl: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Het is een diagnostische test: de ${freeCount} gratis vragen zijn steeds de eerste ${freeCount} vragen van de bank in dezelfde volgorde (onbeperkt gratis opnieuw doen). Exam Pass ontgrendelt de volledige getimede simulatie van ${fullCount} vragen. Genoeg om zwakke onderwerpen te zien, kort genoeg voor ongeveer ${freeMin} minuten. Met 1–6 vragen per onderwerp een snelle indruk — voor een volledige tijdscore de simulatie van ${fullCount} vragen / ${config.durationMinutes} minuten.`;
    },
  },
  it: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `È una diagnostica: le ${freeCount} domande gratuite sono sempre le prime ${freeCount} del banco, nello stesso ordine (ripetizioni gratuite illimitate). Exam Pass sblocca il simulacro completo a tempo di ${fullCount} domande. Basta per ordinare gli argomenti deboli, abbastanza breve per circa ${freeMin} minuti. Con 1–6 domande per argomento è una lettura rapida; per un punteggio a tempo fai il simulacro da ${fullCount} domande / ${config.durationMinutes} minuti.`;
    },
  },
  pt: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `É um diagnóstico: as ${freeCount} perguntas grátis são sempre as primeiras ${freeCount} do banco, na mesma ordem (repetições grátis ilimitadas). O Exam Pass desbloqueia o simulacro cronometrado completo de ${fullCount} perguntas. Chega para ver temas fracos, curto o bastante para cerca de ${freeMin} minutos. Com 1–6 perguntas por tema é uma leitura rápida; para pontuação cronometrada completa, faça o simulacro de ${fullCount} perguntas / ${config.durationMinutes} minutos.`;
    },
  },
  cs: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Jde o diagnostiku: ${freeCount} bezplatných otázek jsou vždy prvních ${freeCount} otázek z banky ve stejném pořadí (neomezené bezplatné opakování). Exam Pass odemkne celý časovaný simulátor ${fullCount} otázek. Stačí na slabá témata, zvládnutelné asi za ${freeMin} minut. S 1–6 otázkami na téma jde o rychlý přehled; pro celé časované hodnocení spusťte simulátor ${fullCount} otázek / ${config.durationMinutes} min.`;
    },
  },
  pl: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `To diagnostyka: ${freeCount} darmowych pytań to zawsze pierwsze ${freeCount} w banku w tej samej kolejności (nieograniczone darmowe powtórki). Exam Pass odblokowuje pełny test na czas z ${fullCount} pytaniami. Wystarczy, by zobaczyć słabe tematy, na około ${freeMin} minut. Przy 1–6 pytaniach na temat to szybki przegląd; dla pełnego wyniku zrób test ${fullCount} pytań / ${config.durationMinutes} min.`;
    },
  },
  da: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Det er en diagnostisk test: de ${freeCount} gratis spørgsmål er altid de første ${freeCount} i banken i samme rækkefølge (ubegrænsede gratis genforsøg). Exam Pass låser den fulde tidsafgrænsede prøve op med ${fullCount} spørgsmål. Nok til at se svage emner, kort nok til ca. ${freeMin} minutter. Med 1–6 spørgsmål pr. emne er det et hurtigt overblik; for fuld pointscore under tid, kør ${fullCount} spørgsmål / ${config.durationMinutes} min.`;
    },
  },
  fi: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Tämä on diagnostinen testi: ${freeCount} ilmaista kysymystä on aina pankin ${freeCount} ensimmäistä samassa järjestyksessä (rajattomat ilmaiset uusinnat). Exam Pass avaa täyden ${fullCount} kysymyksen ajastetun simulaattorin. Riittää heikkojen aiheiden näkemiseen, noin ${freeMin} minuuttia. 1–6 kysymystä aihetta kohti = nopea lukema; täydelle ajastetulle tulokselle aja ${fullCount} kysymyksen / ${config.durationMinutes} min simulaattori.`;
    },
  },
  nb: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Dette er en diagnostisk test: de ${freeCount} gratis spørsmålene er alltid de første ${freeCount} i banken i samme rekkefølge (ubegrenset med gratis forsøk). Exam Pass låser opp den fulle tidsbegrensede prøven med ${fullCount} spørsmål. Nok til å se svake temaer, kort nok til ca. ${freeMin} minutter. Med 1–6 spørsmål per tema er det et raskt overblikk; for full poengsum under tid, kjør ${fullCount} spørsmål / ${config.durationMinutes} min.`;
    },
  },
  sv: {
    whyFreeDiagnostic: (config) => {
      const freeCount = resolveFreeQuestionCount(config);
      const freeMin = freeDiagnosticMinutes(config);
      const fullCount = config.questionCount;
      return `Det är en diagnostisk körning: de ${freeCount} gratis frågorna är alltid de första ${freeCount} i banken i samma ordning (obegränsade gratis omtag). Exam Pass låser upp hela den tidsatta simuleringen med ${fullCount} frågor. Räcker för att se svaga ämnen, kort nog för cirka ${freeMin} minuter. Med 1–6 frågor per ämne är det en snabb läsning; för full poäng under tidspress, kör ${fullCount} frågor / ${config.durationMinutes} min.`;
    },
  },
};

const EN_FAQ: FaqStrings = { whyFreeDiagnostic: englishWhyAnswer };

export function freeDiagnosticWhyFaqAnswer(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
): string {
  if (hasCuratedPreview(config.slug)) {
    const count = resolveFreeQuestionCount(config);
    const minutes = freeDiagnosticMinutes(config);
    const topics = config.topics.length;
    if (locale === "fr") {
      return `Les ${count} questions couvrent les ${topics} thèmes en ${minutes} minutes. Vous pouvez refaire gratuitement la même série pour revoir vos erreurs. Ce résultat ne prédit pas votre réussite à l’examen. Avec l’Exam Pass, vous pouvez vous entraîner sur ${config.questionCount} questions en ${config.durationMinutes} minutes.`;
    }
    if (locale === "nl") {
      return `Met ${count} vragen oefen je in ${minutes} minuten de ${topics} thema’s. Je kan dezelfde reeks gratis herhalen om je fouten te bekijken. De score voorspelt niet of je zal slagen. Met de Exam Pass oefen je met ${config.questionCount} vragen in ${config.durationMinutes} minuten.`;
    }
    return `These ${count} questions let you try all ${topics} topics in ${minutes} minutes. Free retakes use the same questions so you can revisit mistakes. Your score describes this sample, not your chance of passing. Exam Pass includes the ${config.questionCount}-question timed practice session (${config.durationMinutes} minutes).`;
  }
  return localeCopyOrEn(locale, FAQ_BY_LOCALE, EN_FAQ).whyFreeDiagnostic(config);
}

export function freeDiagnosticFirstQuestionsFaqSnippet(
  config: MockExamConfig,
): string {
  return englishFreeCountSnippet(config);
}