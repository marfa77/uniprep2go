import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

export type CivicMissCohortCopy = {
  kicker: string;
  attemptsHeading: (attempts: string) => string;
  body: (accuracy: number, topic: string, topicAccuracy: number) => string;
  deckLink: (topic: string) => string;
  finePrint: (minAttempts: number) => string;
};

const EN: CivicMissCohortCopy = {
  kicker: "What people miss on this check",
  attemptsHeading: (a) => `${a} first exam-mode attempts`,
  body: (accuracy, topic, topicAccuracy) =>
    `Average first-attempt accuracy ${accuracy}%. Most missed topic: ${topic} (${topicAccuracy}% correct). This is UniPrep2Go session data — not the official exam pass rate.`,
  deckLink: (topic) => `Practice ${topic} in the linked deck`,
  finePrint: (min) =>
    `Shown only after ${min} first timed exam-mode completes. Learn mode and retakes are excluded.`,
};

const BY_LOCALE: Record<MockRunnerUiLocale, CivicMissCohortCopy> = {
  en: EN,
  fr: {
    kicker: "Ce que les candidats ratent sur ce test",
    attemptsHeading: (a) => `${a} premières tentatives en mode examen`,
    body: (accuracy, topic, topicAccuracy) =>
      `Précision moyenne au premier essai : ${accuracy} %. Thème le plus raté : ${topic} (${topicAccuracy} % de bonnes réponses). Données de session UniPrep2Go — pas le taux de réussite officiel.`,
    deckLink: (topic) => `Réviser ${topic} dans le paquet lié`,
    finePrint: (min) =>
      `Affiché seulement après ${min} premières sessions chronométrées en mode examen. Mode apprentissage et reprises exclus.`,
  },
  es: {
    kicker: "Lo que suelen fallar en este simulacro",
    attemptsHeading: (a) => `${a} primeros intentos en modo examen`,
    body: (accuracy, topic, topicAccuracy) =>
      `Precisión media en el primer intento: ${accuracy} %. Tema más fallado: ${topic} (${topicAccuracy} % correctas). Datos de sesión de UniPrep2Go — no es la tasa oficial del examen.`,
    deckLink: (topic) => `Practicar ${topic} en el mazo enlazado`,
    finePrint: (min) =>
      `Se muestra solo tras ${min} primeras sesiones cronometradas en modo examen. Modo aprendizaje y reintentos excluidos.`,
  },
  de: {
    kicker: "Typische Schwachstellen in dieser Übung",
    attemptsHeading: (a) => `${a} erste Versuche im Prüfungsmodus`,
    body: (accuracy, topic, topicAccuracy) =>
      `Durchschnittliche Trefferquote beim ersten Versuch: ${accuracy} %. Am häufigsten verfehlt: ${topic} (${topicAccuracy} % richtig). UniPrep2Go-Sitzungsdaten — keine offizielle Bestehensquote.`,
    deckLink: (topic) => `${topic} im verknüpften Deck üben`,
    finePrint: (min) =>
      `Erst nach ${min} abgeschlossenen zeitgesteuerten Erstversuchen im Prüfungsmodus. Lernmodus und Wiederholungen ausgeschlossen.`,
  },
  nl: {
    kicker: "Wat mensen missen op deze oefentest",
    attemptsHeading: (a) => `${a} eerste pogingen in examenmodus`,
    body: (accuracy, topic, topicAccuracy) =>
      `Gemiddelde nauwkeurigheid bij de eerste poging: ${accuracy} %. Meest gemiste domein: ${topic} (${topicAccuracy} % goed). UniPrep2Go-sessiedata — geen officiële slagingskans.`,
    deckLink: (topic) => `${topic} oefenen in het gekoppelde deck`,
    finePrint: (min) =>
      `Alleen na ${min} eerste getimede examenmodus-sessies. Leermodus en herkansen uitgesloten.`,
  },
  it: {
    kicker: "Errori frequenti in questa simulazione",
    attemptsHeading: (a) => `${a} primi tentativi in modalità esame`,
    body: (accuracy, topic, topicAccuracy) =>
      `Accuratezza media al primo tentativo: ${accuracy} %. Argomento più sbagliato: ${topic} (${topicAccuracy} % corrette). Dati di sessione UniPrep2Go — non il tasso ufficiale d’esame.`,
    deckLink: (topic) => `Esercitare ${topic} nel mazzo collegato`,
    finePrint: (min) =>
      `Mostrato solo dopo ${min} prime sessioni a tempo in modalità esame. Modalità studio e ripetizioni escluse.`,
  },
  pt: {
    kicker: "O que costuma falhar neste simulacro",
    attemptsHeading: (a) => `${a} primeiras tentativas em modo exame`,
    body: (accuracy, topic, topicAccuracy) =>
      `Precisão média na primeira tentativa: ${accuracy} %. Tema mais falhado: ${topic} (${topicAccuracy} % corretas). Dados de sessão UniPrep2Go — não é a taxa oficial do exame.`,
    deckLink: (topic) => `Praticar ${topic} no baralho ligado`,
    finePrint: (min) =>
      `Só após ${min} primeiras sessões cronometradas em modo exame. Modo de estudo e repetições excluídos.`,
  },
  cs: {
    kicker: "Na čem lidé v tomto testu chybují",
    attemptsHeading: (a) => `${a} prvních pokusů v režimu zkoušky`,
    body: (accuracy, topic, topicAccuracy) =>
      `Průměrná úspěšnost při prvním pokusu: ${accuracy} %. Nejvíce chybované téma: ${topic} (${topicAccuracy} % správně). Data relací UniPrep2Go — ne oficiální úspěšnost zkoušky.`,
    deckLink: (topic) => `Procvičit ${topic} v propojeném balíčku`,
    finePrint: (min) =>
      `Zobrazeno až po ${min} prvních časovaných pokusech v režimu zkoušky. Režim učení a opakování vyloučeny.`,
  },
  pl: {
    kicker: "Na czym kandydaci tracą punkty",
    attemptsHeading: (a) => `${a} pierwszych prób w trybie egzaminu`,
    body: (accuracy, topic, topicAccuracy) =>
      `Średnia trafność przy pierwszej próbie: ${accuracy} %. Najczęściej błędny temat: ${topic} (${topicAccuracy} % poprawnych). Dane sesji UniPrep2Go — nie oficjalny wskaźnik zdawalności.`,
    deckLink: (topic) => `Ćwicz ${topic} w powiązanej talii`,
    finePrint: (min) =>
      `Po ${min} pierwszych czasowanych sesjach w trybie egzaminu. Tryb nauki i powtórki pominięte.`,
  },
  da: {
    kicker: "Det folk misser i denne test",
    attemptsHeading: (a) => `${a} første forsøg i eksamenstilstand`,
    body: (accuracy, topic, topicAccuracy) =>
      `Gennemsnitlig træfsikkerhed første forsøg: ${accuracy} %. Mest missede emne: ${topic} (${topicAccuracy} % rigtige). UniPrep2Go-sessionsdata — ikke officiel beståelsesrate.`,
    deckLink: (topic) => `Øv ${topic} i det linkede sæt`,
    finePrint: (min) =>
      `Vises først efter ${min} tidsstyrede førsteforsøg i eksamenstilstand. Læretilstand og gentagne forsøg er udeladt.`,
  },
  fi: {
    kicker: "Missä testissä eniten virheitä",
    attemptsHeading: (a) => `${a} ensimmäistä yritystä koetilassa`,
    body: (accuracy, topic, topicAccuracy) =>
      `Keskimääräinen osumaraja ensimmäisellä yrityksellä: ${accuracy} %. Useimmin epäonnistuttu aihe: ${topic} (${topicAccuracy} % oikein). UniPrep2Go-sessiodata — ei virallinen läpäisyprosentti.`,
    deckLink: (topic) => `Harjoittele aihetta ${topic} linkitetyssä paketissa`,
    finePrint: (min) =>
      `Näytetään vasta ${min} ensimmäisen aikataulutetun koetilan yrityksen jälkeen. Oppimistila ja uudet yritykset pois lukien.`,
  },
  nb: {
    kicker: "Det folk ofte misser på denne testen",
    attemptsHeading: (a) => `${a} første forsøk i eksamensmodus`,
    body: (accuracy, topic, topicAccuracy) =>
      `Gjennomsnittlig treffsikkerhet første forsøk: ${accuracy} %. Mest bommet tema: ${topic} (${topicAccuracy} % riktig). UniPrep2Go-øktdata — ikke offisiell beståelsesrate.`,
    deckLink: (topic) => `Øv på ${topic} i det koblede settet`,
    finePrint: (min) =>
      `Vises bare etter ${min} tidsbegrensede førsteforsøk i eksamensmodus. Læringsmodus og nye forsøk er utelatt.`,
  },
  sv: {
    kicker: "Det testtagare ofta missar",
    attemptsHeading: (a) => `${a} första försök i provläge`,
    body: (accuracy, topic, topicAccuracy) =>
      `Genomsnittlig träffsäkerhet första försöket: ${accuracy} %. Mest missade ämne: ${topic} (${topicAccuracy} % rätt). UniPrep2Go-sessionsdata — inte officiell godkännandegrad.`,
    deckLink: (topic) => `Öva ${topic} i det länkade kortet`,
    finePrint: (min) =>
      `Visas först efter ${min} tidsbegränsade förstaförsök i provläge. Studieläge och omförsök undantas.`,
  },
};

export function getCivicMissCohortCopy(slug: string): CivicMissCohortCopy | null {
  const locale = civicMockPageUiLocale(slug);
  if (!locale || locale === "en") return null;
  return BY_LOCALE[locale];
}