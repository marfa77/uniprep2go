import type { ExamFactsFields } from "@/lib/exam-facts";
import { getExamFactsProfileForDeck } from "@/lib/exam-facts";
import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import type { MockExamConfig } from "./types";
import {
  buildMockOfficialSourceTrustBody,
  isPlaceholderOfficialFormat,
  mockSessionMatchesOfficialFormat,
  officialSpecsFromExamFacts,
  type OfficialFormatSpecs,
} from "./mock-format-honesty";

function formatOfficialSegmentLocalized(specs: OfficialFormatSpecs, locale: MockRunnerUiLocale): string {
  const parts: string[] = [];
  const qWord =
    locale === "de"
      ? "Fragen"
      : locale === "es"
        ? "preguntas"
        : locale === "fr"
          ? "questions"
          : locale === "nl"
            ? "vragen"
            : locale === "it"
              ? "domande"
              : locale === "pt"
                ? "perguntas"
                : locale === "cs"
                  ? "otázek"
                  : locale === "pl"
                    ? "pytań"
                    : locale === "da"
                      ? "spørgsmål"
                      : locale === "nb"
                        ? "spørsmål"
                      : locale === "fi"
                        ? "kysymystä"
                        : locale === "sv"
                          ? "frågor"
                          : "questions";
  const minWord =
    locale === "de"
      ? "Minuten"
      : locale === "es"
        ? "minutos"
        : locale === "fr"
          ? "minutes"
          : locale === "nl"
            ? "minuten"
            : locale === "it"
              ? "minuti"
              : locale === "pt"
                ? "minutos"
                : locale === "cs"
                  ? "minut"
                  : locale === "pl"
                    ? "min"
                    : locale === "da"
                      ? "minutter"
                      : locale === "nb"
                        ? "minutter"
                        : locale === "fi"
                          ? "minuuttia"
                          : locale === "sv"
                            ? "minuter"
                            : "minutes";

  if (specs.questionCount !== undefined) parts.push(`${specs.questionCount} ${qWord}`);
  if (specs.durationMinutes !== undefined) parts.push(`${specs.durationMinutes} ${minWord}`);
  if (specs.passPercent !== undefined) parts.push(`${specs.passPercent} %`);
  const core = parts.join(" / ");
  return core ? `${core} (${specs.sourceHint})` : specs.sourceHint;
}

function studyAidsTail(locale: MockRunnerUiLocale): string {
  switch (locale) {
    case "fr":
      return "Questions originales d'entraînement UniPrep2Go — pas de questions officielles divulguées.";
    case "es":
      return "Preguntas originales de práctica UniPrep2Go — no son preguntas oficiales filtradas.";
    case "de":
      return "Originale UniPrep2Go-Übungsfragen — keine geleakten offiziellen Prüfungsfragen.";
    case "nl":
      return "Originele UniPrep2Go-oefenvragen — geen gelekte officiële examenvragen.";
    case "it":
      return "Domande di allenamento originali UniPrep2Go — non domande ufficiali trapelate.";
    case "pt":
      return "Perguntas originais de treino UniPrep2Go — não são perguntas oficiais vazadas.";
    case "cs":
      return "Originální cvičné otázky UniPrep2Go — nejde o uniklé oficiální otázky.";
    case "pl":
      return "Oryginalne pytania treningowe UniPrep2Go — nie są to wyciekłe oficjalne pytania.";
    case "da":
      return "Originale UniPrep2Go-øvelsesspørgsmål — ikke lækkede officielle prøvespørgsmål.";
    case "fi":
      return "Alkuperäiset UniPrep2Go-harjoituskysymykset — eivät ole vuotaneita virallisia kysymyksiä.";
    case "nb":
      return "Originale UniPrep2Go-øvingsspørsmål — ikke lekkede offisielle prøvespørsmål.";
    case "sv":
      return "Originella UniPrep2Go-övningsfrågor — inte läckta officiella provfrågor.";
    default:
      return "Questions are original UniPrep2Go study aids — not leaked official items.";
  }
}

export function buildCivicMockOfficialTrustStrip(
  config: MockExamConfig,
  locale: MockRunnerUiLocale,
  options: { officialFormat?: string; certifier?: string },
): string {
  if (locale === "en") {
    return buildMockOfficialSourceTrustBody({
      config,
      officialFormat: options.officialFormat,
      certifier: options.certifier,
      examFacts:
        config.linkedDeckSlug
          ? getExamFactsProfileForDeck(config.linkedDeckSlug)?.exam_facts
          : null,
    });
  }

  const officialFormat = options.officialFormat;
  const facts: ExamFactsFields | null =
    config.linkedDeckSlug ? getExamFactsProfileForDeck(config.linkedDeckSlug)?.exam_facts ?? null : null;
  const certifier = options.certifier?.trim();
  const specsRaw = officialSpecsFromExamFacts(facts);
  const specs =
    specsRaw && certifier
      ? { ...specsRaw, sourceHint: certifier }
      : specsRaw;
  const tail = studyAidsTail(locale);
  const passPart = ` · ${config.passRule.passPercent} %`;

  if (isPlaceholderOfficialFormat(officialFormat) && !specs) {
    switch (locale) {
      case "fr":
        return (
          "Format officiel : pas encore vérifié ici. Poids des thèmes calqués sur les programmes publiés quand disponibles. " +
          tail
        );
      case "es":
        return (
          "Formato oficial: aún no verificado aquí. Los pesos temáticos siguen los programas publicados cuando existen. " +
          tail
        );
      case "de":
        return (
          "Offizielles Format: hier noch nicht verifiziert. Themegewichte orientieren sich an veröffentlichten Leitplänen. " +
          tail
        );
      case "nl":
        return (
          "Officieel format: hier nog niet geverifieerd. Themagewichten volgen gepubliceerde leerplannen waar beschikbaar. " +
          tail
        );
      case "it":
        return (
          "Formato ufficiale: non ancora verificato qui. I pesi dei temi seguono i programmi pubblicati quando disponibili. " +
          tail
        );
      case "pt":
        return (
          "Formato oficial: ainda não verificado aqui. Os pesos temáticos seguem os programas publicados quando existem. " +
          tail
        );
      case "cs":
        return (
          "Oficiální formát: zde zatím neověřen. Váhy témat vycházejí z publikovaných osnov, kde jsou k dispozici. " +
          tail
        );
      case "pl":
        return (
          "Format oficjalny: niezweryfikowany tutaj. Wagi tematów według opublikowanych programów, gdy są dostępne. " +
          tail
        );
      case "da":
        return (
          "Officielt format: endnu ikke verificeret her. Emnevægte følger offentliggjorte læseplaner, når de findes. " +
          tail
        );
      case "fi":
        return (
          "Virallinen muoto: ei vielä varmennettu täällä. Aihepainot seuraavat julkaistuja opetussuunnitelmia. " +
          tail
        );
      case "nb":
        return (
          "Offisielt format: ikke verifisert her ennå. Temavekter følger publiserte læreplaner der de finnes. " +
          tail
        );
      case "sv":
        return (
          "Officiellt format: ännu inte verifierat här. Ämnestvikter följer publicerade kursplaner när de finns. " +
          tail
        );
      default:
        return buildMockOfficialSourceTrustBody({
          config,
          officialFormat,
          certifier,
          examFacts: facts,
        });
    }
  }

  if (specs && mockSessionMatchesOfficialFormat(config, specs)) {
    const lead =
      locale === "fr"
        ? "Aligné sur le format officiel publié. "
        : locale === "es"
          ? "Coincide con el formato oficial publicado. "
          : locale === "de"
            ? "Entspricht dem veröffentlichten offiziellen Format. "
            : locale === "nl"
              ? "Komt overeen met het gepubliceerde officiële format. "
              : locale === "it"
                ? "Allineato al formato ufficiale pubblicato. "
                : locale === "pt"
                  ? "Alinhado com o formato oficial publicado. "
                  : locale === "cs"
                    ? "Odpovídá publikovanému oficiálnímu formátu. "
                    : locale === "pl"
                      ? "Zgodne z opublikowanym formatem urzędowym. "
                      : locale === "da"
                        ? "Matcher det offentliggjorte officielle format. "
                        : locale === "fi"
                          ? "Vastaa julkaistua virallista muotoa. "
                          : locale === "nb"
                            ? "Matcher publisert offisielt format. "
                            : locale === "sv"
                              ? "Matchar publicerat officiellt format. "
                              : "Matches published official format. ";
    const cert =
      certifier &&
      (locale === "fr"
        ? `Poids, durée et règles suivent ${certifier}. `
        : locale === "es"
          ? `Pesos, tiempo y reglas según ${certifier}. `
          : locale === "de"
            ? `Gewichte, Zeit und Bestehensgrenze nach ${certifier}. `
            : locale === "nl"
              ? `Gewichten, tijd en slaagregels volgen ${certifier}. `
              : locale === "it"
                ? `Pesi, tempo e regole di superamento seguono ${certifier}. `
                : locale === "pt"
                  ? `Pesos, tempo e regras de aprovação seguem ${certifier}. `
                  : locale === "cs"
                    ? `Váhy, čas a pravidla úspěchu podle ${certifier}. `
                    : locale === "pl"
                      ? `Wagi, czas i próg zdania według ${certifier}. `
                      : locale === "da"
                        ? `Vægte, tid og beståelsesregler følger ${certifier}. `
                        : locale === "fi"
                          ? `Painot, aika ja läpäisyrajat ${certifier} mukaan. `
                          : locale === "nb"
                            ? `Vekter, tid og beståelsesregler følger ${certifier}. `
                            : locale === "sv"
                              ? `Vikter, tid och godkännanderegler följer ${certifier}. `
                              : `Topic weights and pass rules follow ${certifier}. `);
    return `${lead}${cert ?? ""}${tail}`;
  }

  if (specs) {
    const officialSeg = formatOfficialSegmentLocalized(specs, locale);
    const mockLead =
      locale === "fr"
        ? `Entraînement non officiel : notre simulateur ${config.questionCount} questions / ${config.durationMinutes} minutes${passPart} ; l'examen officiel : ${officialSeg}. `
        : locale === "es"
          ? `Práctica no oficial: nuestro simulacro de ${config.questionCount} preguntas y ${config.durationMinutes} minutos${passPart}; el examen oficial: ${officialSeg}. `
          : locale === "de"
            ? `Inoffizielle Übung: unser Simulator mit ${config.questionCount} Fragen / ${config.durationMinutes} Minuten${passPart}; offizielle Prüfung: ${officialSeg}. `
            : locale === "nl"
              ? `Onofficiële oefening: onze simulator ${config.questionCount} vragen / ${config.durationMinutes} minuten${passPart}; officieel examen: ${officialSeg}. `
              : locale === "it"
                ? `Pratica non ufficiale: simulazione ${config.questionCount} domande / ${config.durationMinutes} minuti${passPart}; esame ufficiale: ${officialSeg}. `
                : locale === "pt"
                  ? `Prática não oficial: simulação de ${config.questionCount} perguntas / ${config.durationMinutes} minutos${passPart}; exame oficial: ${officialSeg}. `
                  : locale === "cs"
                    ? `Neoficiální příprava: simulace ${config.questionCount} otázek / ${config.durationMinutes} min${passPart}; oficiální zkouška: ${officialSeg}. `
                    : locale === "pl"
                      ? `Nieoficjalne przygotowanie: symulacja ${config.questionCount} pytań / ${config.durationMinutes} min${passPart}; egzamin urzędowy: ${officialSeg}. `
                      : locale === "da"
                        ? `Uofficiel træning: simulation med ${config.questionCount} spørgsmål / ${config.durationMinutes} min${passPart}; officiel prøve: ${officialSeg}. `
                        : locale === "fi"
                          ? `Epävirallinen harjoittelu: ${config.questionCount} kysymyksen simulaatio / ${config.durationMinutes} min${passPart}; virallinen koe: ${officialSeg}. `
                          : locale === "nb"
                            ? `Uoffisiell øving: simulering med ${config.questionCount} spørsmål / ${config.durationMinutes} min${passPart}; offisiell prøve: ${officialSeg}. `
                            : locale === "sv"
                              ? `Inofficiell övning: simulering med ${config.questionCount} frågor / ${config.durationMinutes} min${passPart}; officiellt prov: ${officialSeg}. `
                              : `Unofficial practice: ${config.questionCount}-question, ${config.durationMinutes}-minute practice run${passPart}; official exam is ${officialSeg}. `;
    return `${mockLead}${tail}`;
  }

  const fallbackLead =
    locale === "fr"
      ? `Entraînement non officiel : simulateur ${config.questionCount} questions / ${config.durationMinutes} minutes${passPart}. `
      : locale === "es"
        ? `Práctica no oficial: simulacro de ${config.questionCount} preguntas / ${config.durationMinutes} minutos${passPart}. `
        : locale === "de"
          ? `Inoffizielle Übung: Simulator mit ${config.questionCount} Fragen / ${config.durationMinutes} Minuten${passPart}. `
          : locale === "nl"
            ? `Onofficiële oefening: simulatie ${config.questionCount} vragen / ${config.durationMinutes} minuten${passPart}. `
            : locale === "it"
              ? `Pratica non ufficiale: simulazione ${config.questionCount} domande / ${config.durationMinutes} minuti${passPart}. `
              : locale === "pt"
                ? `Prática não oficial: simulação de ${config.questionCount} perguntas / ${config.durationMinutes} minutos${passPart}. `
                : locale === "cs"
                  ? `Neoficiální příprava: simulace ${config.questionCount} otázek / ${config.durationMinutes} min${passPart}. `
                  : locale === "pl"
                    ? `Nieoficjalne przygotowanie: symulacja ${config.questionCount} pytań / ${config.durationMinutes} min${passPart}. `
                    : locale === "da"
                      ? `Uofficiel træning: simulation med ${config.questionCount} spørgsmål / ${config.durationMinutes} min${passPart}. `
                      : locale === "fi"
                        ? `Epävirallinen harjoittelu: ${config.questionCount} kysymyksen simulaatio / ${config.durationMinutes} min${passPart}. `
                        : locale === "nb"
                          ? `Uoffisiell øving: simulering med ${config.questionCount} spørsmål / ${config.durationMinutes} min${passPart}. `
                          : locale === "sv"
                            ? `Inofficiell övning: simulering med ${config.questionCount} frågor / ${config.durationMinutes} min${passPart}. `
                            : `Unofficial practice: ${config.questionCount}-question, ${config.durationMinutes}-minute practice run${passPart}. `;

  return `${fallbackLead}${tail}`;
}