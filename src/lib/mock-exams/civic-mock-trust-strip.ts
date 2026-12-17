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
                    : locale === "da" || locale === "nb"
                      ? "spørgsmål"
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
      return "Questions originales d'entraînement UniPrep2Go — pas d'items officiels divulgués.";
    case "es":
      return "Preguntas originales de práctica UniPrep2Go — no son ítems oficiales filtrados.";
    case "de":
      return "Originale UniPrep2Go-Übungsfragen — keine geleakten offiziellen Prüfungsitems.";
    case "nl":
      return "Originele UniPrep2Go-oefenvragen — geen gelekte officiële examenitems.";
    case "it":
      return "Domande di allenamento originali UniPrep2Go — non item ufficiali trapelati.";
    case "pt":
      return "Perguntas originais de treino UniPrep2Go — não são itens oficiais vazados.";
    case "cs":
      return "Originální cvičné otázky UniPrep2Go — ne jde o uniklé oficiální položky.";
    case "pl":
      return "Oryginalne pytania treningowe UniPrep2Go — nie są to wyciekłe oficjalne itemy.";
    case "da":
      return "Originale UniPrep2Go-øvelsesspørgsmål — ikke lækkede officielle eksamensitems.";
    case "fi":
      return "Alkuperäiset UniPrep2Go-harjoituskysymykset — eivät ole vuotaneita virallisia kohteita.";
    case "nb":
      return "Originale UniPrep2Go-øvingsspørsmål — ikke lekkede offisielle eksamensitems.";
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
  const specs = officialSpecsFromExamFacts(facts);
  const certifier = options.certifier?.trim();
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
                : "Matches published official format. ";
    const cert =
      certifier &&
      (locale === "fr"
        ? `Poids, durée et règles suivent ${certifier}. `
        : locale === "es"
          ? `Pesos, tiempo y reglas según ${certifier}. `
          : locale === "de"
            ? `Gewichte, Zeit und Bestehensgrenze nach ${certifier}. `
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
                : `Unofficial practice: ${config.questionCount}-question, ${config.durationMinutes}-minute mock${passPart}; official exam is ${officialSeg}. `;
    return `${mockLead}${tail}`;
  }

  return buildMockOfficialSourceTrustBody({
    config,
    officialFormat,
    certifier,
    examFacts: facts,
  });
}