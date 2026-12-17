import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

/** Full hero lead paragraph (under runner) — translated from English SEO intros, no truncation. */
const HERO_LEADS: Partial<Record<string, Partial<Record<MockRunnerUiLocale, string>>>> = {
  "belgium-flanders-mo-readiness-check": {
    nl: "Getimede diagnostische oefening over MO-thema's in het Vlaamse inburgeringstraject — geen officiële AgII-standaardtest op computer. Versterk zwakke domeinen met het gekoppelde Anki-deck voordat u de 60-urige MO-cursus en de examenversie op integratie-inburgering.be plant.",
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    fr: "Diagnostic chronométré en français sur les thèmes du parcours citoyenneté wallon — pas l'entretien officiel du CRI ni un QCM national. Titre d'habitant de longue durée : formation citoyenneté obligatoire (60 h) et parcours d'intégration (400 h) sur 18 ou 36 mois selon le cas ; renforcez les thèmes faibles avec le deck Anki lié.",
  },
  "ccse-espana-readiness-check": {
    es: "Simulacro cronometrado CCSE para la nacionalidad española: revise los temas del manual del Instituto Cervantes y cierre lagunas con el mazo Anki enlazado de 343 tarjetas. Examen oficial CCSE: 25 preguntas en 5 tareas, 45 minutos, 15 de 25, sin penalización por error. Este simulacro son 60 preguntas en 45 minutos al mismo 60 %. El DELE A2 es un examen distinto.",
  },
  "czech-citizenship-readiness-check": {
    cs: "Časovaný diagnostický test zkoušky z reálií pro žádost o české občanství — nejde o jazykovou zkoušku trvalého pobytu. Oficiální formát MV ČR / NPI: 30 otázek, 30 minut, úspěch 18/30 (60 %). Tento trénink má 60 otázek za 45 minut s cílem 70 % připravenosti UniPrep2Go. Procvičte slabá témata propojeným Anki balíčkem.",
  },
  "denmark-indfoedsretsproeven-readiness-check": {
    da: "Tidsafgrænset træning i værdier, historie og dansk demokrati før indfødsretsprøven — ikke den officielle værdidel hos kommunalbestyrelsen. Brug emnerapporten og styrk svage områder med det tilknyttede Anki-kort, før du booker den rigtige prøve.",
  },
  "finland-kansalaisuuskoe-readiness-check": {
    fi: "Ajastettu harjoitus Suomen kansalaisuuskokeen teemoihin (Migri), kun hakemukset 1.3.2027 alkaen edellyttävät koetta — ei Maahanmuuttoviraston virallista koetta. Virallinen muoto julkaistaan erikseen; tämä sivu on pidempi 60 kysymyksen diagnostiikka. Korjaa heikot aiheet linkitetyllä Anki-paketilla.",
  },
  "leben-in-deutschland-readiness-check": {
    de: "Zeitgesteuerter Trainingslauf zu Politik, Geschichte, Gesellschaft und Bundesländern für den Einbürgerungstest — nicht das offizielle BAMF-Zentrumspapier. Offiziell 33 Fragen / 60 Minuten, Bestehen mit 17 richtigen. Nutzen Sie den Themenbericht und das verknüpfte Anki-Deck, bevor Sie den Termin buchen.",
  },
  "luxembourg-vivre-ensemble-readiness-check": {
    fr: "Simulation alignée sur les trois modules officiels « Vivre ensemble au Grand-Duché » pour la voie naturalisation — le Sproochentest A2 reste séparé. Format publié : 40 questions / 60 minutes (28/40 indiqué sur guichet.lu). Diagnostic gratuit 60 questions : renforcez avec le deck Anki lié (sous-paquets par module).",
  },
  "norway-statsborgerproven-readiness-check": {
    nb: "Tidsbegrenset tematrening før statsborgerprøven — bekreft alltid format, språkkrav og gebyr på UDI. Denne siden er en lengre diagnostikk med temarapport; bruk det tilknyttede Anki-kortet på svake områder før du melder deg på den offisielle prøven.",
  },
  "polish-citizenship-readiness-check": {
    pl: "Diagnoza tematów obywatelskich na scenariusz A (wykład PaF NAWA — jeszcze nieobowiązkowy) lub scenariusz B (długoterminowy rezydent UE: argumentacja B2, kontekst Sejmu i wiadomości prezydenckich). To nie jest państwowy egzamin wielokrotnego wyboru — użyj raportu tematów i talii Anki przed formalnościami w urzędzie.",
  },
  "portugal-nacionalidade-readiness-check": {
    pt: "Simulacro cronometrado de conhecimento cívico para a nacionalidade portuguesa — o formato oficial do teste ainda está em regulamentação (cinco temas legais; confirme em justica.gov.pt). Não substitui literacia cívica presencial nem requisitos de residência. Reforce temas fracos com o baralho Anki ligado antes do IRN.",
  },
  "sweden-medborgarskapsprov-readiness-check": {
    sv: "Tidsatt samhällskunskapsträning inför medborgarskapsprovet — bekräfta officiellt format hos Migrationsverket/UHR. Den här sidan är en längre diagnostik med ämnesrapport; använd det länkade Anki-kortet på svaga områden innan du bokar det riktiga provet.",
  },
  "swiss-citizenship-readiness-check": {
    de: "Zeitgesteuerter Trainingslauf zu eidgenössischen Staatskunde-Themen für die ordentliche Einbürgerung — die Schweiz hat keinen einheitlichen bundesweiten Wissens-MCQ; Kanton und Gemeinde legen das echte Papier fest. Nutzen Sie den Themenbericht und das deutsche Anki-Deck (207 Karten) mit Exam Pass, bevor Sie beim SEM/Kanton nachfragen.",
  },
};

export function getCivicMockHeroLead(slug: string): string | undefined {
  const locale = civicMockPageUiLocale(slug);
  if (!locale || locale === "en") return undefined;
  return HERO_LEADS[slug]?.[locale];
}