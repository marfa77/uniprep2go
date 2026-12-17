/**
 * Translated official-format facts formerly carried in English `officialSourceNote`
 * on the “how many questions” civic FAQ answer (one supplement per localized slug).
 */
const BY_SLUG: Readonly<Record<string, string>> = {
  "ccse-espana-readiness-check":
    " Examen oficial Cervantes: 25 preguntas en 5 tareas, 45 minutos, 15 de 25; preguntas de 3 opciones o verdadero/falso. Aproximadamente el 60 % sobre gobierno, legislación y participación cívica, y aproximadamente el 40 % sobre cultura, historia y sociedad. DELE A2 es aparte. No es material Cervantes.",
  "leben-in-deutschland-readiness-check":
    " Offizielle BAMF-Prüfung: 33 Fragen / 60 Minuten / 17 richtig für die Einbürgerung (15 für einige Niederlassungs- und Integrationswege). Kein BAMF-Material.",
  "belgium-flanders-mo-readiness-check":
    " Elke poging trekt 60 vragen uit een bank van 300 unieke vragen. Officiële AgII-standaardtest: 41 meerkeuzevragen / 120 minuten na de MO-cursus (~60 uur; 60 % test / 40 % proces). Geen AgII-materiaal.",
  "belgium-wallonie-citoyennete-readiness-check":
    " Chaque tentative tire 60 questions d’une banque de 120 questions (60 questions / 45 minutes / 70 %). Pas de QCM civique officiel en Wallonie : le parcours d’intégration (arrêté en vigueur depuis le 1er janvier 2025) est gratuit — module d’accueil, au moins 60 heures de formation citoyenneté, cours de français d’au moins 400 heures sauf si un test de positionnement montre l’A2 (l’A2 dispense le cours de français ; un score inférieur n’est pas une sanction, mais les 400 heures doivent encore être justifiées), orientation socio-professionnelle si requise. wallonie.be (23 juillet 2026) : un primo-arrivant termine dans les 18 mois suivant l’arrêté du permis de séjour (prolongeable). parcoursintegration.be indique aussi 3 mois pour contacter le CRI et 36 mois sur son schéma — ces deux pages officielles n’emploient pas la même échéance ; confirmez auprès du CRI. Non officiel CRI.",
  "luxembourg-vivre-ensemble-readiness-check":
    " Format officiel Vivre ensemble : 40 questions à choix multiples en 60 minutes (10 / 20 / 10 par module), tirées d’une banque de 168 questions (règlement grand-ducal du 7 avril 2017). Le règlement ne publie pas de note de passage ; l’objectif 70 % (28/40) reprend la cible citée par les sites de préparation. Sproochentest séparé. Non officiel SFA.",
  "naturalisation-suisse-readiness-check":
    " Pas d’examen civique fédéral unique — cantons et communes fixent leurs tests. Cette simulation puise 60 questions dans une banque de 120 questions (thèmes fédéraux seulement).",
  "swiss-citizenship-readiness-check":
    " Es gibt keinen einheitlichen eidgenössischen Einbürgerungs-Mehrfachauswahltest — Kantone und Gemeinden variieren. Diese Simulation zieht 60 Fragen aus einer Bank von 120 Fragen (nur eidgenössische Staatskunde).",
  "naturalizzazione-svizzera-readiness-check":
    " Non esiste un unico esame civico federale — Cantoni e Comuni variano. Ogni simulazione estrae 60 domande da una banca di 120 domande (solo temi federali).",
  "portugal-nacionalidade-readiness-check":
    " O formato oficial do teste cívico de nacionalidade ainda aguarda regulamento — este diagnóstico é 60 perguntas / 45 minutos / 70 % sobre os cinco temas legais. Não é material IRN.",
  "czech-citizenship-readiness-check":
    " Oficiální zkouška z reálií: 30 otázek / 30 minut / 60 % z databáze NPI (~300 položek). Tato diagnostika je delší — neoficiální materiál MV ČR/NPI.",
  "polish-citizenship-readiness-check":
    " Polska nie prowadzi dziś urzędowego egzaminu obywatelskiego — to diagnostyka tematów proponowanego testu „wiedza o Polsce”. Żywy wymóg to zwykle PaF B1.",
  "denmark-indfoedsretsproeven-readiness-check":
    " Officiel prøve: 45 flervalsspørgsmål / 45 minutter / 36 af 45 plus mindst 4 af 5 værdidelsspørgsmål (~946 DKK). Denne diagnosticering har ikke det dobbelte værdidelkrav.",
  "finland-kansalaisuuskoe-readiness-check":
    " Virallista kansalaisuuskoetta ei ole vielä julkaistu (hakemukset 1.3.2027 alkaen, 18–64-vuotiaat) — tämä simulaatio arpoo 60 kysymystä 120 kysymyksen pankista (30 per aihe). Ei Maahanmuuttoviraston materiaalia.",
  "norway-statsborgerproven-readiness-check":
    " Offisiell HK-dir-prøve: 36 spørsmål (32 teller) / 60 minutter / 24 av 32 (75 %), kun på norsk. Denne diagnostikken er 60 spørsmål / 45 minutter / 70 %. Ikke UDI-materiale.",
  "sweden-medborgarskapsprov-readiness-check":
    " Officiellt Medborgarskapsprov rullas ut (samhällskunskap, från aug 2026); exakt format kan fortfarande förändras — denna simulering är 60 frågor / 45 minuter / 70 %. Inte Migrationsverket-material.",
};

export function civicQuestionCountSupplement(mockSlug: string): string {
  return BY_SLUG[mockSlug] ?? "";
}