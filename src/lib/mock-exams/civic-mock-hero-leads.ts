import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

/** Full hero lead paragraph (under runner) — faithful translation of English `whatIsExam` intro, mock counts from config. */
const HERO_LEADS: Partial<Record<string, Partial<Record<MockRunnerUiLocale, string>>>> = {
  "belgium-flanders-mo-readiness-check": {
    nl: "Vlaanderen kent geen officiële landelijke MO-computerstandaardtest zoals AgII op papier: de inburgering combineert NT2, MO-cursusuren en parcoursstappen. Deze UniPrep2Go-pagina is een onafhankelijke getimede diagnostiek (60 vragen, 45 minuten, 70 % op UniPrep2Go) over MO-thema's in het Vlaamse inburgeringstraject — versterk zwakke domeinen met het gekoppelde Anki-deck voordat u de 60-urige MO-cursus en het examen op integratie-inburgering.be plant.",
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    fr: "La Wallonie ne propose pas aujourd'hui un QCM régional unique équivalent au CCSE ou Life in the UK : les obstacles réels sont souvent le français (vers A2) et le parcours d'intégration / citoyenneté. Un test fédéral belge reste discuté — tant qu'il n'est pas voté, ne le traitez pas comme un examen national stable. Cette page est un diagnostic français indépendant (60 questions tirées d'une banque de 120, 45 minutes, 70 %) sur les thèmes citoyenneté wallonne — pas un livret officiel du gouvernement wallon.",
  },
  "ccse-espana-readiness-check": {
    es: "El CCSE (Conocimientos constitucionales y socioculturales de España) es la prueba oficial de Instituto Cervantes para la nacionalidad española: 25 preguntas en 5 tareas, 45 minutos, 15 de 25 para aprobar, sin penalización por error. El DELE A2 es un requisito de idioma aparte. Esta página es un simulacro independiente de 60 preguntas en 45 minutos al mismo 60 % de referencia para cerrar lagunas con el mazo Anki enlazado de 343 tarjetas — no es material oficial del Instituto Cervantes.",
  },
  "czech-citizenship-readiness-check": {
    cs: "Zkouška z reálií je samostatný písemný test občanských znalostí pro většinu žádostí o české občanství (odděleně od jazykové zkoušky B1). Oficiálně 30 otázek za 30 minut, úspěch 60 %, z publikovaného fondu NPI. Tato stránka UniPrep2Go je nezávislý časovaný diagnostický test (60 otázek, 45 minut, cíl 70 % UniPrep2Go) na překrývající se témata — ne materiál MV ČR a ne náhrada oficiální zkoušky v centru.",
  },
  "denmark-indfoedsretsproeven-readiness-check": {
    da: "Indfødsretsprøven er den officielle videnstest for mange naturalisationsansøgere — adskilt fra dansk sprogkravet. Officielt 45 spørgsmål på 45 minutter med dobbelt beståelseskrav (samlet score plus værdispørgsmål). Denne side er en uafhængig tidsafgrænset diagnostik (60 spørgsmål, 45 minutter, 70 % på UniPrep2Go) til emnescoring — ikke kommunalbestyrelsens prøve og ikke et erstat for den officielle værdidel.",
  },
  "finland-kansalaisuuskoe-readiness-check": {
    fi: "Kansalaisuuskoe on uusi Migri:n järjestämä tietotesti hakemuksille 1.3.2027 alkaen (laki 1.1.2027). Virallinen digitaalinen koe suomeksi tai ruotsiksi; HY:n oppimateriaali migri.fi:ssä — lopullinen muoto vahvistamatta. Tämä UniPrep2Go-sivu on itsenäinen suomenkielinen diagnostiikka (60 kysymystä / yritys, 120 kysymyksen pankki, 45 minuuttia, 70 %), joka näyttää heikot teemat — ei Migrin materiaalia eikä virallisen kokeen korvike.",
  },
  "leben-in-deutschland-readiness-check": {
    de: "Der Einbürgerungstest (Leben in Deutschland) ist die Live-33-Fragen-Prüfung des BAMF für viele Einbürgerungswege: 33 Fragen in 60 Minuten, Bestehen mit 17 richtigen. Diese UniPrep2Go-Seite ist ein unabhängiger Trainingslauf (60 Fragen, 45 Minuten, 70 % Diagnose) zu Politik, Geschichte, Gesellschaft und Bundesländern — nicht BAMF-Zentrumsunterlage und kein Ersatz für den Termin im Testzentrum.",
  },
  "luxembourg-vivre-ensemble-readiness-check": {
    fr: "« Vivre ensemble au Grand-Duché de Luxembourg » est l'exigence de connaissances pour la nationalité : cours de 24 h ou examen d'une heure de 40 QCM (10 droits fondamentaux, 20 institutions, 10 histoire/UE). Le Sproochentest est distinct. Cette page est une simulation française indépendante au même format (40 questions, 60 minutes, cible 28/40) — pas un document officiel ; commencez par 25 questions gratuites, puis le deck Anki lié par module.",
  },
  "naturalisation-francaise-readiness-check": {
    fr: "Depuis janvier 2026, la naturalisation française impose un examen civique écrit en conditions réelles : en général 40 QCM en 45 minutes avec 80 % de réussite (institutions, histoire, valeurs et symboles, droits et vie civique). Ce n’est plus « seulement un entretien » pour les parcours concernés. Le français B2 reste une exigence distincte. Cette page UniPrep2Go est un diagnostic indépendant (40 questions, 45 minutes, 80 %) sur ces thèmes — pas un document de préfecture ni un substitut à l’examen civique en centre agréé.",
  },
  "naturalisation-suisse-readiness-check": {
    fr: "La Suisse n’a pas d’examen fédéral unique en QCM pour la naturalisation ordinaire : cantons et communes organisent entretiens et tests locaux aux formats variables. Les thèmes fédéraux (politique et démocratie directe, histoire/culture, géographie et système social, procédure) restent stables dans le cadre SEM. Cette page est un diagnostic indépendant en français (60 questions, 45 minutes, 70 %) sur ces thèmes fédéraux uniquement — pas l’examen de votre commune.",
  },
  "naturalizzazione-svizzera-readiness-check": {
    it: "La Svizzera NON ha un unico esame federale a quiz per la naturalizzazione ordinaria: cantoni e comuni organizzano colloqui e prove locali con formati molto diversi. Restano stabili i temi federali di Staatskunde nel quadro SEM. Questa pagina UniPrep2Go è una diagnostica indipendente in italiano (60 domande, 45 minuti, 70%) solo su quei temi federali — non materiale SEM, non l’esame del vostro Comune e non un sostituto del colloquio locale.",
  },
  "norway-statsborgerproven-readiness-check": {
    nb: "Statsborgerprøven er UDI/HK-dirs kunnskapstest for norsk statsborgerskap — adskilt fra språkkrav. Offisielt 36 tellende spørsmål på 60 minutter med 75 % grense. Denne siden er en uavhengig lengre diagnostikk (60 spørsmål, 45 minutter, 70 % på UniPrep2Go) med temarapport — ikke HK-dir-prøven og ikke offisielt materiell.",
  },
  "polish-citizenship-readiness-check": {
    pl: "Polska nie ma dziś jednego ustawowego egzaminu obywatelskiego MCQ: scenariusz A to wykład PaF B1 NAWA (opcjonalny), scenariusz B to długoterminowy rezydent UE z argumentacją na poziomie B2 i kontekstem Konstytucji/Sejmu. Ta strona UniPrep2Go to niezależna diagnostyka (60 pytań, 45 minut, 70 %) do oceny tematów — nie materiał urzędowy MSWiA.",
  },
  "portugal-nacionalidade-readiness-check": {
    pt: "Portugal está a introduzir um requisito de conhecimento cívico para a nacionalidade, mas o formato público estável (número de perguntas, tempo, nota de corte) ainda não é fiável para todos os requerentes — confirme em justica.gov.pt / IRN. O CIPLE A2 é requisito de língua separado. Esta página é um simulacro especulativo independente (60 perguntas, 45 minutos, 70%) sobre os cinco temas legais — não substitui prova oficial nem literacia presencial.",
  },
  "sweden-medborgarskapsprov-readiness-check": {
    sv: "Sveriges Medborgarskapsprov är fortfarande under utveckling — bekräfta bindande format hos Migrationsverket/UHR före provdagen. Den här sidan är en oberoende tidsatt samhällskunskapsträning (60 frågor, 45 minuter, 70%) med ämnesrapport — inte Migrationsverkets material och inte ett officiellt provprov.",
  },
  "swiss-citizenship-readiness-check": {
    de: "Die Schweiz hat KEINE bundesweite Multiple-Choice-Einbürgerungsprüfung: Kanton und Gemeinde legen Interviews und lokale Tests fest. Relativ stabil sind die föderalen Staatskunde-Themen (Politik und direkte Demokratie, Geschichte/Kultur, Geografie/Sozialsystem, Verfahren) im SEM-Rahmen. Diese Seite ist ein unabhängiger deutschsprachiger Diagnosetest (60 Fragen, 45 Minuten, 70 %) nur zu diesen föderalen Themen — nicht SEM-Material und nicht das Gemeindeformat.",
  },
};

export function getCivicMockHeroLead(slug: string): string | undefined {
  const locale = civicMockPageUiLocale(slug);
  if (!locale || locale === "en") return undefined;
  return HERO_LEADS[slug]?.[locale];
}