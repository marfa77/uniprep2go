import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";
import {
  EXAM_PASS_PRODUCT_NAME,
  examPassAnswerBlockTail as examPassAnswerBlockTailForExam,
} from "./exam-pass-buyer";
import { civicExamPassListPriceLabel } from "./civic-exam-pass-price-label";

export type CivicPageEnrichmentCopy = {
  breadcrumbHub: string;
  breadcrumbVertical: string;
  haveActivationKey: string;
  topicOutlineHeading: string;
  topicOutlineLead: (shortTitle: string, topicSummary: string) => string;
  topicBlurbTemplate: (topicLabel: string) => string;
  sessionSnapshotAria: string;
  sessionSnapshotHeading: string;
  labelQuestions: string;
  labelTime: string;
  labelReadinessTarget: string;
  labelDomains: string;
  labelExamBody: string;
  labelStatus: string;
  labelPlannedQuestions: string;
  labelComingSoon: string;
  labelPreview: string;
  questionsShortFree: (free: number, full: number) => string;
  timeShortFree: (freeMin: number, fullMin: number) => string;
  statusLivePrefix: string;
  freeAccessClause: (freeCount: number) => string;
  certifierEyebrow: string;
  certifierIndependence: (certifier: string) => string;
  moreFaqSummary: string;
  moreFaqHint: string;
  relatedGuidesHeading: string;
  relatedGuidesLead: string;
  relatedGuidesBrowseAll: string;
  sampleSectionLead: (practiceLabel: string) => string;
  aboutExamSummary: (examName: string) => string;
  aboutExamHint: string;
  relatedExamsHeading: string;
  relatedExamsBrowseHub: string;
  landingAnswerBlock: (
    practiceLabel: string,
    freeCount: number,
    freeMinutes: number,
    examPassTail: string,
  ) => string;
  examPassAnswerBlockTail: (
    questionCount: number,
    durationMinutes: number,
    examSlug: string,
  ) => string;
  sampleSectionHeading: (practiceLabel: string) => string;
  sampleCardLabel: (index: number) => string;
  verifyOfficialSiteLabel: string;
  featuredFaqHeading: (shortTitle: string) => string;
  jsonLdFreeOfferName: (freeCount: number) => string;
  jsonLdFreeOfferDescription: (freeCount: number, freeMin: number) => string;
};

const EN: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Free mocks",
  breadcrumbVertical: "Citizenship & naturalization",
  haveActivationKey: "Have a key?",
  topicOutlineHeading: "Topic outline",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Core domains candidates usually study for ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Practice questions on ${topicLabel}.`,
  sessionSnapshotAria: "What this session is",
  sessionSnapshotHeading: "What this session is",
  labelQuestions: "Questions",
  labelTime: "Time",
  labelReadinessTarget: "UniPrep2Go readiness target",
  labelDomains: "Domains",
  labelExamBody: "Exam body",
  labelStatus: "Status",
  labelPlannedQuestions: "Planned questions",
  labelComingSoon: "Coming soon",
  labelPreview: "Preview",
  questionsShortFree: (free, full) => `${free} free · ${full} full`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min free · ${fullMin} min full`,
  statusLivePrefix: "Live · ",
  freeAccessClause: (freeCount) =>
    `first ${freeCount} questions free in bank order, unlimited retakes`,
  certifierEyebrow: "Who certifies this exam",
  certifierIndependence: (certifier) =>
    `UniPrep2Go is independent prep — not affiliated with or endorsed by ${certifier}.`,
  moreFaqSummary: "More FAQ",
  moreFaqHint: "Additional format, scoring, and disclaimer questions",
  relatedGuidesHeading: "Exam prep guides",
  relatedGuidesLead:
    "State rules, test-day logistics, and study plans that point back to this practice path.",
  relatedGuidesBrowseAll: "Browse all exam prep guides →",
  sampleSectionLead: (practiceLabel) =>
    `These sample items mirror the domains in the timed ${practiceLabel} mock. Correct answers and explanations unlock inside the practice session.`,
  aboutExamSummary: (examName) => `About the ${examName} exam`,
  aboutExamHint: "What it is, who it is for, how to prepare, official facts and sources",
  relatedExamsHeading: "Related exams in this path",
  relatedExamsBrowseHub: "All citizenship & naturalization practice tests →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `UniPrep2Go's free ${practiceLabel} is a ${freeCount}-question, ${freeMinutes}-minute timed diagnostic with a free topic report and short answer preview — no email, no account. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    examPassAnswerBlockTailForExam({ questionCount: q, durationMinutes: min, slug }),
  sampleSectionHeading: (label) => `Sample ${label} practice questions`,
  sampleCardLabel: (i) => `Sample ${i}`,
  verifyOfficialSiteLabel: "Verify on the official site ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — quick answers`,
  jsonLdFreeOfferName: (freeCount) => `Free ${freeCount}-question diagnostic`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `First ${freeCount} questions free in fixed bank order / ${freeMin}-minute diagnostic (unlimited retakes). Topic scores and a short answer preview included.`,
};

const FR: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Tests gratuits",
  breadcrumbVertical: "Citoyenneté et naturalisation",
  haveActivationKey: "Vous avez une clé ?",
  topicOutlineHeading: "Plan des thèmes",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Domaines que les candidats révisent pour ${shortTitle} : ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Questions d'entraînement sur : ${topicLabel}.`,
  sessionSnapshotAria: "Ce qu'est cette simulation",
  sessionSnapshotHeading: "Ce qu'est cette simulation",
  labelQuestions: "Questions",
  labelTime: "Durée",
  labelReadinessTarget: "Objectif de préparation UniPrep2Go",
  labelDomains: "Domaines",
  labelExamBody: "Organisme / cadre",
  labelStatus: "Statut",
  labelPlannedQuestions: "Questions prévues",
  labelComingSoon: "Bientôt",
  labelPreview: "Aperçu",
  questionsShortFree: (free, full) => `${free} gratuites · ${full} complètes`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratuites · ${fullMin} min complètes`,
  statusLivePrefix: "En ligne · ",
  freeAccessClause: (freeCount) =>
    `${freeCount} premières questions gratuites (ordre fixe), répétitions illimitées`,
  certifierEyebrow: "Qui organise l'examen",
  certifierIndependence: (certifier) =>
    `UniPrep2Go est une préparation indépendante — non affiliée ni approuvée par ${certifier}.`,
  moreFaqSummary: "Autres questions",
  moreFaqHint: "Format, barème et mentions légales",
  relatedGuidesHeading: "Guides de préparation",
  relatedGuidesLead: "Démarches, jour J et plans d'étude liés à ce parcours.",
  relatedGuidesBrowseAll: "Tous les guides →",
  sampleSectionLead: (practiceLabel) =>
    `Ces exemples reprennent les thèmes du simulateur chronométré « ${practiceLabel} ». Les bonnes réponses et les explications se débloquent dans la session.`,
  aboutExamSummary: (examName) =>
    examName === "examen civique"
      ? "À propos de l'examen civique"
      : `À propos de l'examen ${examName}`,
  aboutExamHint: "Cadre, public visé, préparation, faits officiels et sources",
  relatedExamsHeading: "Examens liés dans ce parcours",
  relatedExamsBrowseHub: "Tous les tests citoyenneté et naturalisation →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `Sur UniPrep2Go, ${practiceLabel} gratuite : ${freeCount} questions chronométrées (≈${freeMinutes} min), rapport par thème et aperçu des réponses — sans compte. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Le simulateur complet compte ${q} questions en ${min} minutes avec l'${EXAM_PASS_PRODUCT_NAME} à ${civicExamPassListPriceLabel(slug, "fr")} (à vie pour cet examen ; répétitions illimitées, cartes sur le site et paquet Anki si inclus).`,
  sampleSectionHeading: (label) => `Exemples de questions — ${label}`,
  sampleCardLabel: (i) => `Exemple ${i}`,
  verifyOfficialSiteLabel: "Vérifier sur le site officiel ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — réponses rapides`,
  jsonLdFreeOfferName: (freeCount) => `Diagnostic gratuit · ${freeCount} questions`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `${freeCount} premières questions gratuites dans l'ordre de la banque · ${freeMin} min · répétitions illimitées. Rapport par thème et revue des réponses inclus.`,
};

const ES: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Simulacros gratuitos",
  breadcrumbVertical: "Ciudadanía y nacionalidad",
  haveActivationKey: "¿Tiene una clave?",
  topicOutlineHeading: "Temario",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Ámbitos que suelen estudiarse para ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Preguntas de práctica sobre ${topicLabel}.`,
  sessionSnapshotAria: "Qué es esta sesión",
  sessionSnapshotHeading: "Qué es esta sesión",
  labelQuestions: "Preguntas",
  labelTime: "Tiempo",
  labelReadinessTarget: "Objetivo de preparación UniPrep2Go",
  labelDomains: "Bloques",
  labelExamBody: "Organismo",
  labelStatus: "Estado",
  labelPlannedQuestions: "Preguntas previstas",
  labelComingSoon: "Próximamente",
  labelPreview: "Vista previa",
  questionsShortFree: (free, full) => `${free} gratis · ${full} completas`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratis · ${fullMin} min completas`,
  statusLivePrefix: "Activo · ",
  freeAccessClause: (freeCount) =>
    `${freeCount} primeras preguntas gratis (orden fijo), repeticiones ilimitadas`,
  certifierEyebrow: "Quién certifica el examen",
  certifierIndependence: (certifier) =>
    `UniPrep2Go es preparación independiente — no afiliada ni avalada por ${certifier}.`,
  moreFaqSummary: "Más preguntas frecuentes",
  moreFaqHint: "Formato, puntuación y avisos legales",
  relatedGuidesHeading: "Guías de preparación",
  relatedGuidesLead: "Trámites, día del examen y planes de estudio enlazados a esta ruta.",
  relatedGuidesBrowseAll: "Ver todas las guías →",
  sampleSectionLead: (practiceLabel) =>
    `Estas muestras reflejan los bloques del simulacro cronometrado « ${practiceLabel} ». Las respuestas correctas y las explicaciones se desbloquean en la sesión.`,
  aboutExamSummary: (examName) => `Sobre el examen ${examName}`,
  aboutExamHint: "Qué es, para quién es, cómo prepararse, datos oficiales y fuentes",
  relatedExamsHeading: "Exámenes relacionados en esta ruta",
  relatedExamsBrowseHub: "Todos los simulacros de ciudadanía y nacionalidad →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `En UniPrep2Go, ${practiceLabel} gratuita: ${freeCount} preguntas cronometradas (≈${freeMinutes} min), informe por tema y vista previa de respuestas — sin registro. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `El simulacro completo tiene ${q} preguntas / ${min} minutos con el ${EXAM_PASS_PRODUCT_NAME} de ${civicExamPassListPriceLabel(slug, "es")} (de por vida para este examen; repeticiones ilimitadas, tarjetas en el sitio y mazo Anki si está incluido).`,
  sampleSectionHeading: (label) => `Preguntas de práctica de ejemplo — ${label}`,
  sampleCardLabel: (i) => `Ejemplo ${i}`,
  verifyOfficialSiteLabel: "Comprobar en el sitio oficial ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — respuestas rápidas`,
  jsonLdFreeOfferName: (freeCount) => `Diagnóstico gratuito · ${freeCount} preguntas`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `${freeCount} primeras preguntas gratis en orden fijo · ${freeMin} min · repeticiones ilimitadas. Informe por tema y revisión de respuestas incluidos.`,
};

const DE: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Kostenlose Übungstests",
  breadcrumbVertical: "Einbürgerung und Staatsbürgerschaft",
  haveActivationKey: "Schlüssel vorhanden?",
  topicOutlineHeading: "Themenüberblick",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Kernthemen für ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Übungsfragen zu: ${topicLabel}.`,
  sessionSnapshotAria: "Was diese Prüfungssimulation ist",
  sessionSnapshotHeading: "Was diese Prüfungssimulation ist",
  labelQuestions: "Fragen",
  labelTime: "Zeit",
  labelReadinessTarget: "UniPrep2Go-Vorbereitungsziel",
  labelDomains: "Themenbereiche",
  labelExamBody: "Prüfungsträger",
  labelStatus: "Status",
  labelPlannedQuestions: "Geplante Fragen",
  labelComingSoon: "Demnächst",
  labelPreview: "Vorschau",
  questionsShortFree: (free, full) => `${free} kostenlos · ${full} vollständig`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} Min. kostenlos · ${fullMin} Min. vollständig`,
  statusLivePrefix: "Aktiv · ",
  freeAccessClause: (freeCount) =>
    `erste ${freeCount} Fragen kostenlos (feste Reihenfolge), unbegrenzte Wiederholungen`,
  certifierEyebrow: "Wer den Test vergibt",
  certifierIndependence: (certifier) =>
    `UniPrep2Go ist unabhängige Vorbereitung — nicht verbunden mit oder befürwortet von ${certifier}.`,
  moreFaqSummary: "Weitere FAQ",
  moreFaqHint: "Format, Bewertung und Hinweise",
  relatedGuidesHeading: "Vorbereitungsguides",
  relatedGuidesLead: "Ablauf, Prüfungstag und Lernpläne zu diesem Pfad.",
  relatedGuidesBrowseAll: "Alle Guides →",
  sampleSectionLead: (practiceLabel) =>
    `Diese Beispiele spiegeln die Themen des zeitgesteuerten Simulators « ${practiceLabel} » wider. Richtige Antworten und Erklärungen werden in der Sitzung freigeschaltet.`,
  aboutExamSummary: (examName) => `Über die Prüfung ${examName}`,
  aboutExamHint: "Was es ist, für wen es gedacht ist, Vorbereitung, offizielle Fakten und Quellen",
  relatedExamsHeading: "Verwandte Prüfungen in diesem Pfad",
  relatedExamsBrowseHub: "Alle Übungstests zu Einbürgerung und Staatsbürgerschaft →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `Bei UniPrep2Go: kostenlose ${practiceLabel} mit ${freeCount} Fragen (≈${freeMinutes} Min.), Themenbericht und Antwortvorschau — ohne Konto. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Der vollständige Simulator hat ${q} Fragen / ${min} Minuten mit dem ${EXAM_PASS_PRODUCT_NAME} für ${civicExamPassListPriceLabel(slug, "de")} (lebenslang für diese Prüfung; unbegrenzte Versuche, Karten auf der Website und Anki-Deck wenn enthalten).`,
  sampleSectionHeading: (label) => `Beispielfragen — ${label}`,
  sampleCardLabel: (i) => `Beispiel ${i}`,
  verifyOfficialSiteLabel: "Auf der offiziellen Website prüfen ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — Kurzantworten`,
  jsonLdFreeOfferName: (freeCount) => `Kostenlose Diagnose · ${freeCount} Fragen`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Erste ${freeCount} Fragen kostenlos in fester Bankreihenfolge · ${freeMin} Min. · unbegrenzte Wiederholungen. Themenbericht und Antwortauswertung inklusive.`,
};

const NL: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Gratis oefentests",
  breadcrumbVertical: "Burgerschap en naturalisatie",
  haveActivationKey: "Sleutel bij de hand?",
  topicOutlineHeading: "Thema-overzicht",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Kernonderwerpen voor ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Oefenvragen over ${topicLabel}.`,
  sessionSnapshotAria: "Wat deze simulatie is",
  sessionSnapshotHeading: "Wat deze simulatie is",
  labelQuestions: "Vragen",
  labelTime: "Tijd",
  labelReadinessTarget: "UniPrep2Go-voorbereidingsdoel",
  labelDomains: "Thema's",
  labelExamBody: "Instantie",
  labelStatus: "Status",
  labelPlannedQuestions: "Geplande vragen",
  labelComingSoon: "Binnenkort",
  labelPreview: "Voorbeeld",
  questionsShortFree: (free, full) => `${free} gratis · ${full} volledig`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratis · ${fullMin} min volledig`,
  statusLivePrefix: "Actief · ",
  freeAccessClause: (freeCount) =>
    `eerste ${freeCount} vragen gratis (vaste volgorde), onbeperkt herhalen`,
  certifierEyebrow: "Wie het examen afneemt",
  certifierIndependence: (certifier) =>
    `UniPrep2Go is onafhankelijke voorbereiding — niet gelieerd aan of goedgekeurd door ${certifier}.`,
  moreFaqSummary: "Meer FAQ",
  moreFaqHint: "Formaat, scoring en disclaimers",
  relatedGuidesHeading: "Voorbereidingsgidsen",
  relatedGuidesLead: "Praktische tips en studieplannen bij dit traject.",
  relatedGuidesBrowseAll: "Alle gidsen →",
  sampleSectionLead: (practiceLabel) =>
    `Deze voorbeelden volgen de thema's van de getimede simulatie « ${practiceLabel} ». Juiste antwoorden en uitleg ontgrendel je in de sessie.`,
  aboutExamSummary: (examName) => `Over het examen ${examName}`,
  aboutExamHint: "Wat het is, voor wie het is, voorbereiding, officiële feiten en bronnen",
  relatedExamsHeading: "Gerelateerde examens in dit traject",
  relatedExamsBrowseHub: "Alle oefentests burgerschap en naturalisatie →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `Op UniPrep2Go: gratis ${practiceLabel} met ${freeCount} vragen (≈${freeMinutes} min), themarapport en antwoordvoorbeeld — zonder account. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `De volledige simulator telt ${q} vragen / ${min} minuten via de ${EXAM_PASS_PRODUCT_NAME} voor ${civicExamPassListPriceLabel(slug, "nl")} (levenslang voor dit examen; onbeperkte pogingen, kaarten op de site en Anki-deck indien inbegrepen).`,
  sampleSectionHeading: (label) => `Voorbeeldvragen — ${label}`,
  sampleCardLabel: (i) => `Voorbeeld ${i}`,
  verifyOfficialSiteLabel: "Controleren op de officiële site ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — korte antwoorden`,
  jsonLdFreeOfferName: (freeCount) => `Gratis diagnostische toets · ${freeCount} vragen`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Eerste ${freeCount} vragen gratis in vaste volgorde · ${freeMin} min · onbeperkt herhalen. Themarapport en antwoordreview inbegrepen.`,
};

const IT: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Simulazioni gratuite",
  breadcrumbVertical: "Cittadinanza e naturalizzazione",
  haveActivationKey: "Hai una chiave?",
  topicOutlineHeading: "Programma dei temi",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Ambiti di studio per ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Domande di allenamento su ${topicLabel}.`,
  sessionSnapshotAria: "Cos'è questa simulazione",
  sessionSnapshotHeading: "Cos'è questa simulazione",
  labelQuestions: "Domande",
  labelTime: "Tempo",
  labelReadinessTarget: "Obiettivo di preparazione UniPrep2Go",
  labelDomains: "Aree",
  labelExamBody: "Ente",
  labelStatus: "Stato",
  labelPlannedQuestions: "Domande previste",
  labelComingSoon: "In arrivo",
  labelPreview: "Anteprima",
  questionsShortFree: (free, full) => `${free} gratuite · ${full} complete`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratuite · ${fullMin} min complete`,
  statusLivePrefix: "Online · ",
  freeAccessClause: (freeCount) =>
    `prime ${freeCount} domande gratuite (ordine fisso), ripetizioni illimitate`,
  certifierEyebrow: "Chi certifica l'esame",
  certifierIndependence: (certifier) =>
    `UniPrep2Go è preparazione indipendente — non affiliata né approvata da ${certifier}.`,
  moreFaqSummary: "Altre FAQ",
  moreFaqHint: "Formato, punteggio e note legali",
  relatedGuidesHeading: "Guide di preparazione",
  relatedGuidesLead: "Passi pratici e piani di studio collegati a questo percorso.",
  relatedGuidesBrowseAll: "Tutte le guide →",
  sampleSectionLead: (practiceLabel) =>
    `Questi esempi riflettono i temi della simulazione a tempo « ${practiceLabel} ». Risposte corrette e spiegazioni si sbloccano nella sessione.`,
  aboutExamSummary: (examName) => `Informazioni sull'esame ${examName}`,
  aboutExamHint: "Cos'è, per chi è, preparazione, dati ufficiali e fonti",
  relatedExamsHeading: "Esami collegati in questo percorso",
  relatedExamsBrowseHub: "Tutte le simulazioni cittadinanza e naturalizzazione →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `Su UniPrep2Go, ${practiceLabel} gratuita: ${freeCount} domande a tempo (≈${freeMinutes} min), rapporto per tema e anteprima risposte — senza account. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `La simulazione completa ha ${q} domande / ${min} minuti con l'${EXAM_PASS_PRODUCT_NAME} a ${civicExamPassListPriceLabel(slug, "it")} (a vita per questo esame; tentativi illimitati, card sul sito e mazzo Anki se incluso).`,
  sampleSectionHeading: (label) => `Domande di esempio — ${label}`,
  sampleCardLabel: (i) => `Esempio ${i}`,
  verifyOfficialSiteLabel: "Verifica sul sito ufficiale ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — risposte rapide`,
  jsonLdFreeOfferName: (freeCount) => `Diagnostico gratuito · ${freeCount} domande`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Prime ${freeCount} domande gratuite in ordine fisso · ${freeMin} min · ripetizioni illimitate. Rapporto per tema e revisione risposte inclusi.`,
};

const PT: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Simulacros gratuitos",
  breadcrumbVertical: "Nacionalidade e cidadania",
  haveActivationKey: "Tem uma chave?",
  topicOutlineHeading: "Temas do exame",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Domínios estudados para ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Perguntas de treino sobre ${topicLabel}.`,
  sessionSnapshotAria: "O que é esta simulação",
  sessionSnapshotHeading: "O que é esta simulação",
  labelQuestions: "Perguntas",
  labelTime: "Tempo",
  labelReadinessTarget: "Meta de preparação UniPrep2Go",
  labelDomains: "Temas",
  labelExamBody: "Entidade",
  labelStatus: "Estado",
  labelPlannedQuestions: "Perguntas planeadas",
  labelComingSoon: "Em breve",
  labelPreview: "Pré-visualização",
  questionsShortFree: (free, full) => `${free} grátis · ${full} completas`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min grátis · ${fullMin} min completas`,
  statusLivePrefix: "Ativo · ",
  freeAccessClause: (freeCount) =>
    `primeiras ${freeCount} perguntas grátis (ordem fixa), repetições ilimitadas`,
  certifierEyebrow: "Quem certifica o exame",
  certifierIndependence: (certifier) =>
    `A UniPrep2Go é preparação independente — não afiliada nem endossada por ${certifier}.`,
  moreFaqSummary: "Mais FAQ",
  moreFaqHint: "Formato, pontuação e avisos",
  relatedGuidesHeading: "Guias de preparação",
  relatedGuidesLead: "Passos práticos e planos de estudo ligados a este percurso.",
  relatedGuidesBrowseAll: "Ver todos os guias →",
  sampleSectionLead: (practiceLabel) =>
    `Estas amostras espelham os temas da simulação cronometrada « ${practiceLabel} ». Respostas corretas e explicações desbloqueiam na sessão.`,
  aboutExamSummary: (examName) => `Sobre o exame ${examName}`,
  aboutExamHint: "O que é, para quem é, preparação, factos oficiais e fontes",
  relatedExamsHeading: "Exames relacionados neste percurso",
  relatedExamsBrowseHub: "Todos os simulacros de nacionalidade e cidadania →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `Na UniPrep2Go, ${practiceLabel} gratuita: ${freeCount} perguntas cronometradas (≈${freeMinutes} min), relatório por tema e pré-visualização de respostas — sem registo. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `O simulacro completo tem ${q} perguntas / ${min} minutos no ${EXAM_PASS_PRODUCT_NAME} por ${civicExamPassListPriceLabel(slug, "pt")} (vitalício para este exame; tentativas ilimitadas, cartões no site e baralho Anki quando incluído).`,
  sampleSectionHeading: (label) => `Perguntas de exemplo — ${label}`,
  sampleCardLabel: (i) => `Exemplo ${i}`,
  verifyOfficialSiteLabel: "Confirmar no site oficial ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — respostas rápidas`,
  jsonLdFreeOfferName: (freeCount) => `Diagnóstico gratuito · ${freeCount} perguntas`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Primeiras ${freeCount} perguntas grátis em ordem fixa · ${freeMin} min · repetições ilimitadas. Relatório por tema e revisão incluídos.`,
};

const CS: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Bezplatné tréninkové testy",
  breadcrumbVertical: "Občanství a naturalizace",
  haveActivationKey: "Máte klíč?",
  topicOutlineHeading: "Přehled témat",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Hlavní oblasti pro ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Cvičné otázky k tématu ${topicLabel}.`,
  sessionSnapshotAria: "Co tato simulace znamená",
  sessionSnapshotHeading: "Co tato simulace znamená",
  labelQuestions: "Otázky",
  labelTime: "Čas",
  labelReadinessTarget: "Cíl připravenosti UniPrep2Go",
  labelDomains: "Oblasti",
  labelExamBody: "Organizátor",
  labelStatus: "Stav",
  labelPlannedQuestions: "Plánované otázky",
  labelComingSoon: "Připravujeme",
  labelPreview: "Náhled",
  questionsShortFree: (free, full) => `${free} zdarma · ${full} celkem`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min zdarma · ${fullMin} min celkem`,
  statusLivePrefix: "Aktivní · ",
  freeAccessClause: (freeCount) =>
    `prvních ${freeCount} otázek zdarma (pevné pořadí), neomezené opakování`,
  certifierEyebrow: "Kdo zkoušku pořádá",
  certifierIndependence: (certifier) =>
    certifier.trimStart().toLowerCase().startsWith("česká republika")
      ? "UniPrep2Go je nezávislá příprava — není spojena s Českou republikou ani jím schválena."
      : `UniPrep2Go je nezávislá příprava — není spojena s ${certifier} ani jím schválena.`,
  moreFaqSummary: "Další FAQ",
  moreFaqHint: "Formát, bodování a upozornění",
  relatedGuidesHeading: "Průvodci přípravou",
  relatedGuidesLead: "Praktické kroky a studijní plány k této cestě.",
  relatedGuidesBrowseAll: "Všechny průvodce →",
  sampleSectionLead: (practiceLabel) =>
    `Tyto ukázky odpovídají tématům časované simulace « ${practiceLabel} ». Správné odpovědi a vysvětlení se odemknou v relaci.`,
  aboutExamSummary: (examName) => {
    const trimmed = examName.trim();
    if (trimmed.toLowerCase().startsWith("zkouška z ")) {
      return `O zkoušce ${trimmed.slice("zkouška ".length)}`;
    }
    return `O zkoušce ${examName}`;
  },
  aboutExamHint: "Co to je, pro koho je, příprava, oficiální údaje a zdroje",
  relatedExamsHeading: "Související zkoušky na této cestě",
  relatedExamsBrowseHub: "Všechny tréninkové testy občanství a naturalizace →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `Na UniPrep2Go: bezplatná ${practiceLabel} — ${freeCount} otázek (≈${freeMinutes} min), přehled témat a náhled odpovědí — bez účtu. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Plný simulátor má ${q} otázek / ${min} minut na ${EXAM_PASS_PRODUCT_NAME} za ${civicExamPassListPriceLabel(slug, "cs")} (navždy pro tuto zkoušku; neomezené pokusy, kartičky na webu a Anki balíček, pokud je součástí).`,
  sampleSectionHeading: (label) => `Ukázkové otázky — ${label}`,
  sampleCardLabel: (i) => `Ukázka ${i}`,
  verifyOfficialSiteLabel: "Ověřit na oficiálních stránkách ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — stručné odpovědi`,
  jsonLdFreeOfferName: (freeCount) => `Bezplatný diagnostický test · ${freeCount} otázek`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Prvních ${freeCount} otázek zdarma v pevném pořadí · ${freeMin} min · neomezené opakování. Přehled podle témat a kontrola odpovědí zahrnuty.`,
};

const PL: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Bezpłatne testy",
  breadcrumbVertical: "Obywatelstwo i naturalizacja",
  haveActivationKey: "Masz klucz?",
  topicOutlineHeading: "Zakres tematyczny",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Główne obszary dla ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Pytania treningowe: ${topicLabel}.`,
  sessionSnapshotAria: "Czym jest ta symulacja",
  sessionSnapshotHeading: "Czym jest ta symulacja",
  labelQuestions: "Pytania",
  labelTime: "Czas",
  labelReadinessTarget: "Cel gotowości UniPrep2Go",
  labelDomains: "Dziedziny",
  labelExamBody: "Organ egzaminujący",
  labelStatus: "Status",
  labelPlannedQuestions: "Planowane pytania",
  labelComingSoon: "Wkrótce",
  labelPreview: "Podgląd",
  questionsShortFree: (free, full) => `${free} gratis · ${full} pełny test`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratis · ${fullMin} min pełny`,
  statusLivePrefix: "Aktywny · ",
  freeAccessClause: (freeCount) =>
    `pierwsze ${freeCount} pytań gratis (stała kolejność), nieograniczone powtórki`,
  certifierEyebrow: "Kto organizuje egzamin",
  certifierIndependence: (certifier) =>
    `UniPrep2Go to niezależne przygotowanie — bez powiązań z ${certifier} i bez jej rekomendacji.`,
  moreFaqSummary: "Więcej FAQ",
  moreFaqHint: "Format, punktacja i zastrzeżenia",
  relatedGuidesHeading: "Poradniki",
  relatedGuidesLead: "Praktyczne kroki i plany nauki powiązane z tą ścieżką.",
  relatedGuidesBrowseAll: "Wszystkie poradniki →",
  sampleSectionLead: (practiceLabel) =>
    `Te próbki odzwierciedlają tematy symulacji na czas « ${practiceLabel} ». Poprawne odpowiedzi i wyjaśnienia odblokujesz w sesji.`,
  aboutExamSummary: (examName) => `O egzaminie ${examName}`,
  aboutExamHint: "Czym jest, dla kogo, przygotowanie, oficjalne fakty i źródła",
  relatedExamsHeading: "Powiązane egzaminy na tej ścieżce",
  relatedExamsBrowseHub: "Wszystkie symulacje obywatelstwa i naturalizacji →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `W UniPrep2Go: darmowa ${practiceLabel} — ${freeCount} pytań na czas (≈${freeMinutes} min), raport tematyczny i podgląd odpowiedzi — bez konta. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Pełny symulator ma ${q} pytań / ${min} minut na ${EXAM_PASS_PRODUCT_NAME} za ${civicExamPassListPriceLabel(slug, "pl")} (na zawsze dla tego egzaminu; nieograniczone podejścia, fiszki na stronie i talia Anki, gdy jest w pakiecie).`,
  sampleSectionHeading: (label) => `Przykładowe pytania — ${label}`,
  sampleCardLabel: (i) => `Przykład ${i}`,
  verifyOfficialSiteLabel: "Sprawdź na stronie urzędowej ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — krótkie odpowiedzi`,
  jsonLdFreeOfferName: (freeCount) => `Bezpłatna diagnoza · ${freeCount} pytań`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Pierwsze ${freeCount} pytań gratis w stałej kolejności · ${freeMin} min · nieograniczone powtórki. Raport tematyczny i przegląd odpowiedzi w zestawie.`,
};

const DA: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Gratis prøver",
  breadcrumbVertical: "Statsborgerskab og naturalisation",
  haveActivationKey: "Har du en nøgle?",
  topicOutlineHeading: "Emneoversigt",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Kernemner for ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Øvelsesspørgsmål om ${topicLabel}.`,
  sessionSnapshotAria: "Hvad denne simulation er",
  sessionSnapshotHeading: "Hvad denne simulation er",
  labelQuestions: "Spørgsmål",
  labelTime: "Tid",
  labelReadinessTarget: "UniPrep2Go-klarhedsmål",
  labelDomains: "Emner",
  labelExamBody: "Prøveansvarlig",
  labelStatus: "Status",
  labelPlannedQuestions: "Planlagte spørgsmål",
  labelComingSoon: "Kommer snart",
  labelPreview: "Forhåndsvisning",
  questionsShortFree: (free, full) => `${free} gratis · ${full} fuld prøve`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratis · ${fullMin} min fuld`,
  statusLivePrefix: "Aktiv · ",
  freeAccessClause: (freeCount) =>
    `første ${freeCount} spørgsmål gratis (fast rækkefølge), ubegrænsede forsøg`,
  certifierEyebrow: "Hvem står for prøven",
  certifierIndependence: (certifier) =>
    `UniPrep2Go er uafhængig forberedelse — ikke tilknyttet eller godkendt af ${certifier}.`,
  moreFaqSummary: "Flere FAQ",
  moreFaqHint: "Format, scoring og ansvarsfraskrivelser",
  relatedGuidesHeading: "Forberedelsesguides",
  relatedGuidesLead: "Praktiske trin og studieplaner til denne rute.",
  relatedGuidesBrowseAll: "Alle guides →",
  sampleSectionLead: (practiceLabel) =>
    `Disse prøver spejler temaerne i den tidsstyrerede simulering « ${practiceLabel} ». Korrekte svar og forklaringer låses op i sessionen.`,
  aboutExamSummary: (examName) => `Om ${examName}`,
  aboutExamHint: "Hvad det er, hvem det er til, forberedelse, officielle fakta og kilder",
  relatedExamsHeading: "Relaterede prøver på denne rute",
  relatedExamsBrowseHub: "Alle øvelsestests til statsborgerskab og naturalisation →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `På UniPrep2Go: gratis ${practiceLabel} med ${freeCount} spørgsmål (≈${freeMinutes} min), emnerapport og svarforhåndsvisning — uden konto. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Den fulde prøve har ${q} spørgsmål / ${min} minutter på ${EXAM_PASS_PRODUCT_NAME} for ${civicExamPassListPriceLabel(slug, "da")} (livstid for denne prøve; ubegrænsede forsøg, kort på sitet og Anki, når det følger med).`,
  sampleSectionHeading: (label) => `Eksempelspørgsmål — ${label}`,
  sampleCardLabel: (i) => `Eksempel ${i}`,
  verifyOfficialSiteLabel: "Tjek på den officielle hjemmeside ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — korte svar`,
  jsonLdFreeOfferName: (freeCount) => `Gratis diagnostisk test · ${freeCount} spørgsmål`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Første ${freeCount} spørgsmål gratis i fast rækkefølge · ${freeMin} min · ubegrænsede forsøg. Emnerapport og gennemgang inkluderet.`,
};

const FI: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Ilmaiset harjoitukset",
  breadcrumbVertical: "Kansalaisuus ja naturalisaatio",
  haveActivationKey: "Onko avainta?",
  topicOutlineHeading: "Aihealueet",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Keskeiset aiheet: ${shortTitle} — ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Harjoituskysymyksiä: ${topicLabel}.`,
  sessionSnapshotAria: "Mitä tämä simulaatio on",
  sessionSnapshotHeading: "Mitä tämä simulaatio on",
  labelQuestions: "Kysymykset",
  labelTime: "Aika",
  labelReadinessTarget: "UniPrep2Go-valmiustavoite",
  labelDomains: "Aiheet",
  labelExamBody: "Toteuttaja",
  labelStatus: "Tila",
  labelPlannedQuestions: "Suunnitellut kysymykset",
  labelComingSoon: "Tulossa",
  labelPreview: "Esikatselu",
  questionsShortFree: (free, full) => `${free} ilmaiseksi · ${full} koko simulaatio`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min ilmaiseksi · ${fullMin} min koko`,
  statusLivePrefix: "Käytössä · ",
  freeAccessClause: (freeCount) =>
    `ensimmäiset ${freeCount} kysymystä ilmaiseksi (kiinteä järjestys), rajattomat uusinnat`,
  certifierEyebrow: "Kuka järjestää kokeen",
  certifierIndependence: (certifier) =>
    /migri|maahanmuuttovirasto/i.test(certifier)
      ? "UniPrep2Go on itsenäinen valmennus — ei sidoksissa Maahanmuuttovirastoon (Migri) eikä sen hyväksymä."
      : `UniPrep2Go on itsenäinen valmennus — ei sidoksissa ${certifier}iin eikä sen hyväksymä.`,
  moreFaqSummary: "Lisää UKK",
  moreFaqHint: "Muoto, pisteytys ja vastuuvapauslausekkeet",
  relatedGuidesHeading: "Valmisteluoppaat",
  relatedGuidesLead: "Käytännön ohjeet ja opiskelusuunnitelmat tälle polulle.",
  relatedGuidesBrowseAll: "Kaikki oppaat →",
  sampleSectionLead: (practiceLabel) =>
    `Nämä esimerkit heijastavat aikataulutetun simulaation « ${practiceLabel} » aiheita. Oikeat vastaukset ja selitykset avautuvat harjoituksessa.`,
  aboutExamSummary: (examName) =>
    examName.trim().toLowerCase() === "kansalaisuuskoe"
      ? "Tietoa kansalaisuuskokeesta"
      : `Tietoa kokeesta ${examName}`,
  aboutExamHint: "Mitä se on, kenelle se on, valmistautuminen, viralliset tiedot ja lähteet",
  relatedExamsHeading: "Liittyvät kokeet tällä polulla",
  relatedExamsBrowseHub: "Kaikki kansalaisuuden ja naturalisaation harjoitukset →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `UniPrep2Go: ilmainen ${practiceLabel} — ${freeCount} kysymystä (≈${freeMinutes} min), aiheraportti ja vastausesikatselu — ilman tiliä. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Täysi simulaattori on ${q} kysymystä / ${min} minuuttia ${EXAM_PASS_PRODUCT_NAME} hintaan ${civicExamPassListPriceLabel(slug, "fi")} (elinikäinen tämän kokeen osalta; rajattomat yritykset, kortit sivustolla ja Anki-paketti mukana ollessa).`,
  sampleSectionHeading: (label) => `Esimerkkikysymyksiä — ${label}`,
  sampleCardLabel: (i) => `Esimerkki ${i}`,
  verifyOfficialSiteLabel: "Tarkista viralliselta sivustolta ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — pikavastaukset`,
  jsonLdFreeOfferName: (freeCount) => `Ilmainen diagnoosi · ${freeCount} kysymystä`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Ensimmäiset ${freeCount} kysymystä ilmaiseksi kiinteässä järjestyksessä · ${freeMin} min · rajattomat uusinnat. Aiheraportti ja vastausten läpikäynti mukana.`,
};

const NB: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Gratis øvelsestester",
  breadcrumbVertical: "Statsborgerskap og naturalisasjon",
  haveActivationKey: "Har du en nøkkel?",
  topicOutlineHeading: "Emneoversikt",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Kjerneområder for ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Øvingsspørsmål om ${topicLabel}.`,
  sessionSnapshotAria: "Hva denne simuleringen er",
  sessionSnapshotHeading: "Hva denne simuleringen er",
  labelQuestions: "Spørsmål",
  labelTime: "Tid",
  labelReadinessTarget: "UniPrep2Go-klarhetsmål",
  labelDomains: "Temaer",
  labelExamBody: "Ansvarlig organ",
  labelStatus: "Status",
  labelPlannedQuestions: "Planlagte spørsmål",
  labelComingSoon: "Kommer snart",
  labelPreview: "Forhåndsvisning",
  questionsShortFree: (free, full) => `${free} gratis · ${full} i full prøve`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratis · ${fullMin} min full prøve`,
  statusLivePrefix: "Aktiv · ",
  freeAccessClause: (freeCount) =>
    `første ${freeCount} spørsmål gratis (fast rekkefølge), ubegrensede forsøk`,
  certifierEyebrow: "Hvem arrangerer prøven",
  certifierIndependence: (certifier) =>
    `UniPrep2Go er uavhengig forberedelse — ikke tilknyttet eller godkjent av ${certifier}.`,
  moreFaqSummary: "Flere FAQ",
  moreFaqHint: "Format, poengsum og ansvarsfraskrivelser",
  relatedGuidesHeading: "Forberedelsesguider",
  relatedGuidesLead: "Praktiske steg og studieplaner for denne ruten.",
  relatedGuidesBrowseAll: "Alle guider →",
  sampleSectionLead: (practiceLabel) =>
    `Disse eksemplene speiler temaene i den tidsstyrte simuleringen « ${practiceLabel} ». Riktige svar og forklaringer låses opp i økten.`,
  aboutExamSummary: (examName) => `Om ${examName}`,
  aboutExamHint: "Hva det er, hvem det er for, forberedelse, offisielle fakta og kilder",
  relatedExamsHeading: "Relaterte prøver på denne ruten",
  relatedExamsBrowseHub: "Alle øvingstester for statsborgerskap og naturalisasjon →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `På UniPrep2Go: gratis ${practiceLabel} med ${freeCount} spørsmål (≈${freeMinutes} min), emnerapport og svarforhåndsvisning — uten konto. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Den fulle prøven har ${q} spørsmål / ${min} minutter på ${EXAM_PASS_PRODUCT_NAME} for ${civicExamPassListPriceLabel(slug, "nb")} (livstid for denne prøven; ubegrensede forsøk, kort på nettstedet og Anki når det følger med).`,
  sampleSectionHeading: (label) => `Eksempelspørsmål — ${label}`,
  sampleCardLabel: (i) => `Eksempel ${i}`,
  verifyOfficialSiteLabel: "Sjekk på den offisielle nettsiden ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — korte svar`,
  jsonLdFreeOfferName: (freeCount) => `Gratis diagnostisk test · ${freeCount} spørsmål`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Første ${freeCount} spørsmål gratis i fast rekkefølge · ${freeMin} min · ubegrensede forsøk. Emnerapport og gjennomgang inkludert.`,
};

const SV: CivicPageEnrichmentCopy = {
  breadcrumbHub: "Gratis övningstester",
  breadcrumbVertical: "Medborgarskap och naturalisation",
  haveActivationKey: "Har du en nyckel?",
  topicOutlineHeading: "Ämnesöversikt",
  topicOutlineLead: (shortTitle, topicSummary) =>
    `Kärnområden för ${shortTitle}: ${topicSummary}.`,
  topicBlurbTemplate: (topicLabel) => `Övningsfrågor om ${topicLabel}.`,
  sessionSnapshotAria: "Vad den här simuleringen är",
  sessionSnapshotHeading: "Vad den här simuleringen är",
  labelQuestions: "Frågor",
  labelTime: "Tid",
  labelReadinessTarget: "UniPrep2Go-beredskapsmål",
  labelDomains: "Ämnesområden",
  labelExamBody: "Examensansvarig",
  labelStatus: "Status",
  labelPlannedQuestions: "Planerade frågor",
  labelComingSoon: "Kommer snart",
  labelPreview: "Förhandsvisning",
  questionsShortFree: (free, full) => `${free} gratis · ${full} fullständigt`,
  timeShortFree: (freeMin, fullMin) => `${freeMin} min gratis · ${fullMin} min fullständigt`,
  statusLivePrefix: "Aktiv · ",
  freeAccessClause: (freeCount) =>
    `första ${freeCount} frågorna gratis (fast ordning), obegränsade försök`,
  certifierEyebrow: "Vem arrangerar provet",
  certifierIndependence: (certifier) =>
    `UniPrep2Go är oberoende förberedelse — inte knuten till eller godkänd av ${certifier}.`,
  moreFaqSummary: "Fler FAQ",
  moreFaqHint: "Format, poäng och ansvarsfriskrivningar",
  relatedGuidesHeading: "Förberedelseguider",
  relatedGuidesLead: "Praktiska steg och studieplaner kopplade till den här vägen.",
  relatedGuidesBrowseAll: "Alla guider →",
  sampleSectionLead: (practiceLabel) =>
    `Dessa exempel speglar teman i den tidsatta simuleringen « ${practiceLabel} ». Rätta svar och förklaringar låses upp i passet.`,
  aboutExamSummary: (examName) => `Om provet ${examName}`,
  aboutExamHint: "Vad det är, för vem, förberedelse, officiella fakta och källor",
  relatedExamsHeading: "Relaterade prov på den här vägen",
  relatedExamsBrowseHub: "Alla övningstester för medborgarskap och naturalisering →",
  landingAnswerBlock: (practiceLabel, freeCount, freeMinutes, examPassTail) =>
    `På UniPrep2Go: gratis ${practiceLabel} med ${freeCount} frågor (≈${freeMinutes} min), ämnesrapport och svarsförhandsvisning — utan konto. ${examPassTail}`,
  examPassAnswerBlockTail: (q, min, slug) =>
    `Hela simuleringen har ${q} frågor / ${min} minuter på ${EXAM_PASS_PRODUCT_NAME} för ${civicExamPassListPriceLabel(slug, "sv")} (livstid för detta prov; obegränsade försök, kort på webbplatsen och Anki-kortlek när den ingår).`,
  sampleSectionHeading: (label) => `Exempelfrågor — ${label}`,
  sampleCardLabel: (i) => `Exempel ${i}`,
  verifyOfficialSiteLabel: "Kontrollera på den officiella webbplatsen ↗",
  featuredFaqHeading: (shortTitle) => `${shortTitle} — snabba svar`,
  jsonLdFreeOfferName: (freeCount) => `Gratis diagnostik · ${freeCount} frågor`,
  jsonLdFreeOfferDescription: (freeCount, freeMin) =>
    `Första ${freeCount} frågorna gratis i fast ordning · ${freeMin} min · obegränsade försök. Ämnesrapport och svarsgranskning ingår.`,
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicPageEnrichmentCopy>> = {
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

export function getCivicPageEnrichmentCopy(locale: MockRunnerUiLocale): CivicPageEnrichmentCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}