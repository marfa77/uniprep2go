import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { civicMockPageUiLocale } from "./civic-mock-ui-slugs";

const EN_FOOTNOTE =
  "Recent UniPrep2Go activity on this check — not an official exam volume.";

const COPY: Record<
  MockRunnerUiLocale,
  { started(n: string, plural: boolean): string; footnote: string }
> = {
  en: {
    started: (n, plural) =>
      `${n} ${plural ? "people have" : "person has"} started this timed check`,
    footnote: EN_FOOTNOTE,
  },
  fr: {
    started: (n, plural) =>
      `${n} ${plural ? "personnes ont" : "personne a"} commencé ce test chronométré`,
    footnote:
      "Activité récente sur UniPrep2Go — ce n’est pas un volume officiel d’examen.",
  },
  es: {
    started: (n, plural) =>
      `${n} ${plural ? "personas han" : "persona ha"} empezado este simulacro cronometrado`,
    footnote:
      "Actividad reciente en UniPrep2Go — no es volumen oficial del examen.",
  },
  de: {
    started: (n, plural) =>
      `${n} ${plural ? "Personen haben" : "Person hat"} diesen zeitgesteuerten Test gestartet`,
    footnote:
      "Aktuelle UniPrep2Go-Aktivität — kein offizielles Prüfungsaufkommen.",
  },
  nl: {
    started: (n, plural) =>
      `${n} ${plural ? "mensen zijn" : "persoon is"} met deze getimede test begonnen`,
    footnote:
      "Recente UniPrep2Go-activiteit — geen officieel examenvolume.",
  },
  it: {
    started: (n, plural) =>
      `${n} ${plural ? "persone hanno" : "persona ha"} avviato questa simulazione a tempo`,
    footnote:
      "Attività recente su UniPrep2Go — non è volume ufficiale d’esame.",
  },
  pt: {
    started: (n, plural) =>
      `${n} ${plural ? "pessoas iniciaram" : "pessoa iniciou"} este simulacro cronometrado`,
    footnote:
      "Atividade recente na UniPrep2Go — não é volume oficial do exame.",
  },
  cs: {
    started: (n, plural) =>
      `${n} ${plural ? "lidí zahájilo" : "uživatel zahájil"} tento časovaný test`,
    footnote:
      "Nedávná aktivita na UniPrep2Go — nejde o oficiální objem zkoušek.",
  },
  pl: {
    started: (n, plural) =>
      `${n} ${plural ? "osób rozpoczęło" : "osoba rozpoczęła"} ten test na czas`,
    footnote:
      "Ostatnia aktywność na UniPrep2Go — to nie oficjalny wolumen egzaminów.",
  },
  da: {
    started: (n, plural) =>
      `${n} ${plural ? "personer er" : "person er"} startet på denne tidsstyrede test`,
    footnote:
      "Seneste UniPrep2Go-aktivitet — ikke officielt eksamensvolumen.",
  },
  fi: {
    started: (n, plural) =>
      `${n} ${plural ? "henkilöä on" : "henkilö on"} aloittanut tämän aikarajatun testin`,
    footnote:
      "Viimeaikaista UniPrep2Go-käyttöä — ei virallinen koetilasto.",
  },
  nb: {
    started: (n, plural) =>
      `${n} ${plural ? "personer har" : "person har"} startet denne tidsbegrensede testen`,
    footnote:
      "Nylig UniPrep2Go-aktivitet — ikke offisielt eksamensvolum.",
  },
  sv: {
    started: (n, plural) =>
      `${n} ${plural ? "personer har" : "person har"} startat detta tidsbegränsade test`,
    footnote:
      "Senaste UniPrep2Go-aktivitet — inte officiell provvolym.",
  },
};

function formatCount(locale: MockRunnerUiLocale, count: number): string {
  try {
    return count.toLocaleString(
      locale === "nb" ? "nb-NO" : locale === "sv" ? "sv-SE" : locale,
    );
  } catch {
    return count.toLocaleString("en-US");
  }
}

export function civicMockStartCountLines(
  slug: string,
  count: number,
): { main: string; footnote: string } | null {
  const locale = civicMockPageUiLocale(slug);
  if (!locale || locale === "en") return null;
  const row = COPY[locale];
  const n = formatCount(locale, count);
  return {
    main: row.started(n, count !== 1),
    footnote: row.footnote,
  };
}