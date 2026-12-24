import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

/** Faithful translation of prod English `whatIsExam` lead (or prod native lead for FR civique). */
const HERO_LEADS: Partial<Record<string, Partial<Record<MockRunnerUiLocale, string>>>> = {
  "belgium-flanders-mo-readiness-check": {
    nl: "België heeft vandaag geen enkele federale meerkeuze-‘burgerschapsexamen’ voor naturalisatie. In Vlaanderen is de maatschappelijke oriëntatie (MO) plus bewijs van Nederlands binnen het inburgeringstraject voor veel nieuwkomers de belangrijkste hindernis — geen landelijke MCQ zoals CCSE of Life in the UK. Een federaal voorstel blijft besproken. Deze UniPrep2Go-pagina is een onafhankelijke Nederlandstalige diagnostiek (60 vragen, 45 minuten, 70 %) over MO-thema's — geen officiële AgII-toets.",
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
    da: "Indfødsretsprøven er den officielle videnstest for mange naturalisationsansøgere — adskilt fra det danske sprogkrav. Officielt 45 spørgsmål på 45 minutter med dobbelt beståelseskrav (samlet score plus værdispørgsmål). Denne side er en uafhængig tidsafgrænset diagnostik (60 spørgsmål, 45 minutter, 70 % på UniPrep2Go) til point pr. emne — ikke kommunalbestyrelsens prøve og ikke en erstatning for den officielle værdidel.",
  },
  "finland-kansalaisuuskoe-readiness-check": {
    fi: "Kansalaisuuskoe on uusi Migri:n järjestämä tietotesti hakemuksille 1.3.2027 alkaen (laki 1.1.2027). Virallinen digitaalinen koe suomeksi tai ruotsiksi; HY:n oppimateriaali migri.fi:ssä — lopullinen muoto vahvistamatta. Tämä UniPrep2Go-sivu on itsenäinen suomenkielinen diagnostiikka (60 kysymystä / yritys, 120 kysymyksen pankki, 45 minuuttia, 70 %), joka näyttää heikot teemat — ei Migrin materiaalia eikä virallisen kokeen korvike.",
  },
  "leben-in-deutschland-readiness-check": {
    de: "Für viele Wege zur Einbürgerung müssen Sie den Einbürgerungstest (Leben in Deutschland) des BAMF bestehen. Er hat 33 Fragen, Sie haben 60 Minuten Zeit, und mit 17 richtigen Antworten sind Sie durch. Bei uns können Sie vorher in Ruhe üben: 60 Fragen in 60 Minuten zu Politik, Geschichte, Gesellschaft und Bundesländern, mit einem Ziel von 55 %. Das ist unsere eigene Übung, kein Material des BAMF, und sie ersetzt nicht den Termin im Testzentrum.",
  },
  "luxembourg-vivre-ensemble-readiness-check": {
    fr: "« Vivre ensemble au Grand-Duché de Luxembourg » est l'exigence de connaissances pour la nationalité : cours de 24 h ou examen d'une heure de 40 QCM (10 droits fondamentaux, 20 institutions, 10 histoire/UE). Le Sproochentest est distinct. Cette page est une simulation française indépendante au même format (40 questions, 60 minutes, cible 28/40) — pas un document officiel ; commencez par 25 questions gratuites, puis le deck Anki lié par module.",
  },
  "naturalisation-francaise-readiness-check": {
    fr: "L'examen civique est une épreuve obligatoire depuis 2026 pour certaines demandes de naturalisation et de premiers titres de séjour. Il vérifie vos connaissances sur l'histoire, les institutions, les droits et la vie en société en France.",
  },
  "naturalisation-suisse-readiness-check": {
    fr: "La Suisse n’a pas d’examen fédéral unique en QCM pour la naturalisation ordinaire : cantons et communes organisent entretiens et tests locaux aux formats variables. Les thèmes fédéraux (politique et démocratie directe, histoire/culture, géographie et système social, procédure) restent stables dans le cadre SEM. Cette page est un diagnostic indépendant en français (60 questions, 45 minutes, 70 %) sur ces thèmes fédéraux uniquement — pas l’examen de votre commune.",
  },
  "naturalizzazione-svizzera-readiness-check": {
    it: "La Svizzera NON ha un unico esame federale a quiz per la naturalizzazione ordinaria: cantoni e comuni organizzano colloqui e prove locali con formati molto diversi. Restano stabili i temi federali di Staatskunde nel quadro SEM. Questa pagina UniPrep2Go è una diagnostica indipendente in italiano (60 domande, 45 minuti, 70%) solo su quei temi federali — non materiale SEM, non l’esame del vostro Comune e non un sostituto del colloquio locale.",
  },
  "norway-statsborgerproven-readiness-check": {
    nb: "Statsborgerprøven er UDI/HK-dirs kunnskapstest for norsk statsborgerskap — adskilt fra språkkrav. Offisielt 36 spørsmål på 60 minutter, hvorav 32 tellende, med 75 % grense. Denne siden er en uavhengig lengre diagnostikk (60 spørsmål, 45 minutter, 70 % på UniPrep2Go) med temarapport — ikke HK-dir-prøven og ikke offisielt materiell.",
  },
  "polish-citizenship-readiness-check": {
    pl: "Polska obecnie nie wymaga testu wiedzy obywatelskiej („wiedza o Polsce”) w formie MCQ do naturalizacji. Według obecnych przepisów przeszkodą egzaminacyjną jest język: państwowy certyfikat z języka polskiego (PaF) na poziomie B1, plus kontrole pobytu, dochodu, mieszkania i bezpieczeństwa w ścieżce wojewody / MSWiA. Rządowe projekty przewidują przyszły test obywatelski — dopóki nie ma ustawy, traktuj format jako propozycję. Ta strona UniPrep2Go to niezależna diagnostyka po polsku (60 pytań, 45 minut, 70 %) na tematy konstytucji, historii i życia publicznego — nie materiał urzędowy MSWiA.",
  },
  "portugal-nacionalidade-readiness-check": {
    pt: "Portugal está a introduzir um requisito de conhecimento cívico para a nacionalidade, mas o formato público estável (número de perguntas, tempo, nota de corte) ainda não é fiável para todos os requerentes — confirme em justica.gov.pt / IRN. O CIPLE A2 é requisito de língua separado. Esta página é um simulacro especulativo independente (60 perguntas, 45 minutos, 70%) sobre os cinco temas legais — não substitui prova oficial nem literacia presencial.",
  },
  "sweden-medborgarskapsprov-readiness-check": {
    sv: "Sveriges Medborgarskapsprov är fortfarande under utveckling — bekräfta bindande format hos Migrationsverket/UHR före provdagen. Den här sidan är en oberoende tidsatt samhällskunskapsträning (60 frågor, 45 minuter, 70%) med ämnesrapport — inte Migrationsverkets material och inte ett officiellt övningsprov.",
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