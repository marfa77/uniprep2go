export const CITIZENSHIP_GUIDE_PILOT_SLUGS = [
  "life-in-the-uk-readiness-check",
  "leben-in-deutschland-readiness-check",
  "finland-kansalaisuuskoe-readiness-check",
] as const;

export type CitizenshipGuidePilotSlug = (typeof CITIZENSHIP_GUIDE_PILOT_SLUGS)[number];

export type CitizenshipGuideComparisonRow = {
  label: string;
  official: string;
  diagnostic: string;
};

export type CitizenshipGuideFailTrap = {
  title: string;
  detail: string;
};

export type CitizenshipGuideDeckCta = "live" | "hidden";

export type CitizenshipGuideContent = {
  slug: CitizenshipGuidePilotSlug;
  examLabel: string;
  comparisonNote: string;
  rows: CitizenshipGuideComparisonRow[];
  languageVsCivics: {
    heading: string;
    paragraphs: string[];
  };
  failTrapsHeading: string;
  failTraps: CitizenshipGuideFailTrap[];
  blogAngleSlug?: string;
  blogAngleLabel?: string;
  deckCta: CitizenshipGuideDeckCta;
};

const GUIDE_CONTENT: Record<CitizenshipGuidePilotSlug, CitizenshipGuideContent> = {
  "life-in-the-uk-readiness-check": {
    slug: "life-in-the-uk-readiness-check",
    examLabel: "Life in the UK Test",
    comparisonNote:
      "The Home Office sitting is the scored event. This page is a longer free diagnostic on handbook themes — not live Home Office items.",
    rows: [
      { label: "Questions", official: "24 multiple-choice", diagnostic: "60 multiple-choice" },
      { label: "Time", official: "45 minutes", diagnostic: "45 minutes" },
      { label: "Pass score", official: "18 of 24 (75%)", diagnostic: "75% on this diagnostic" },
      { label: "Fee", official: "£50 (verify on GOV.UK)", diagnostic: "Free" },
      { label: "Delivery", official: "Approved UK test centre", diagnostic: "Browser — timed or learn mode" },
      { label: "Source", official: "Official handbook (GOV.UK)", diagnostic: "Independent theme practice" },
    ],
    languageVsCivics: {
      heading: "Life in the UK is civics — not IELTS or ESOL",
      paragraphs: [
        "The Life in the UK Test assesses knowledge of British values, history, government, and everyday life from the official handbook. It is not an English-language exam like IELTS, SELT, or ESOL used on other visa routes.",
        "You may still need separate English evidence (B1 SELT or equivalent) for naturalisation depending on your pathway — verify on GOV.UK alongside the handbook edition named for your sitting.",
      ],
    },
    failTrapsHeading: "Common mistakes before you book",
    failTraps: [
      {
        title: "Drilling random 24-question apps instead of the handbook",
        detail:
          "Many free apps reuse outdated stems or skip Chapter 3 history weight. Align every session with the current GOV.UK handbook edition, then use this 60-question diagnostic only to score weak domains.",
      },
      {
        title: "Treating a 60Q diagnostic pass as a guaranteed 18/24",
        detail:
          "This mock is longer and uses independent items. Passing here means topic repair — finish with a strict 24-question / 45-minute set at 75% before you pay the £50 sitting fee.",
      },
      {
        title: "Confusing settlement and citizenship routes",
        detail:
          "Indefinite Leave to Remain and British citizenship both use the same test format today, but your ID, booking, and file timing differ. Book only through GOV.UK-approved channels.",
      },
      {
        title: "Ignoring British values vs trivia dates",
        detail:
          "Examiners test principles (rule of law, democracy, tolerance) and significance — not year-list memorisation alone. If you only remember dates without context, history rows stay red on the topic report.",
      },
    ],
    blogAngleSlug: "life-in-the-uk-test-why-one-in-three-fail",
    blogAngleLabel: "Why one in three fail (angle guide)",
    deckCta: "live",
  },
  "leben-in-deutschland-readiness-check": {
    slug: "leben-in-deutschland-readiness-check",
    examLabel: "Einbürgerungstest / Leben in Deutschland",
    comparisonNote:
      "BAMF publishes the official 33-question Einbürgerungstest. This page is a longer free diagnostic on overlapping civics themes — not BAMF test-centre material.",
    rows: [
      { label: "Questions", official: "33 multiple-choice", diagnostic: "60 multiple-choice" },
      { label: "Time", official: "60 minutes", diagnostic: "60 minutes" },
      { label: "Pass score", official: "17 of 33 for citizenship (15 for some PR paths)", diagnostic: "55% on this diagnostic" },
      { label: "Fee", official: "Test-centre fee (verify BAMF)", diagnostic: "Free" },
      { label: "Delivery", official: "Authorized BAMF test centre", diagnostic: "Browser — timed or learn mode" },
      { label: "Bundesland items", official: "Yes — state-specific questions", diagnostic: "Federal + general themes (confirm your Land list separately)" },
    ],
    languageVsCivics: {
      heading: "Einbürgerungstest is civics — not Goethe, telc, ÖSD, or DTZ",
      paragraphs: [
        "Leben in Deutschland / Einbürgerungstest tests society and constitution knowledge in German. It is separate from German language certificates (Goethe, telc, ÖSD, DTZ) that many naturalisation files still require.",
        "Some integration paths use a shorter LiD variant (15 correct) — confirm whether your file needs Einbürgerungstest (17) or integration LiD before you book.",
      ],
    },
    failTrapsHeading: "Common mistakes before the BAMF sitting",
    failTraps: [
      {
        title: "Studying only federal topics and skipping your Bundesland",
        detail:
          "Roughly one-third of official items can be state-specific. Download the question catalogue for your Bundesland from BAMF and drill those stems separately from this federal diagnostic.",
      },
      {
        title: "Using a German A2 vocabulary deck as civics prep",
        detail:
          "Language flashcards do not replace the Einbürgerungstest catalogue. Pair vocabulary study with civics MCQs — the Citizenship & Naturalization Anki Bundle covers civics themes, not telc grammar.",
      },
      {
        title: "Confusing Einbürgerungstest with general integration LiD",
        detail:
          "Naturalisation usually needs 17/33. Some residence/integration routes accept 15/33. Verify your pathway on bamf.de before you optimise for the wrong cut score.",
      },
      {
        title: "Assuming 55% on this 60Q mock equals 17/33 on exam day",
        detail:
          "Different length, different pass rule. Use this diagnostic for topic scoring, then sit a timed 33-question block at the official threshold before paying the test-centre fee.",
      },
    ],
    blogAngleSlug: "germany-einbuergerungstest-vs-leben-in-deutschland-difference",
    blogAngleLabel: "Einbürgerungstest vs Leben in Deutschland (comparison)",
    deckCta: "live",
  },
  "finland-kansalaisuuskoe-readiness-check": {
    slug: "finland-kansalaisuuskoe-readiness-check",
    examLabel: "Kansalaisuuskoe",
    comparisonNote:
      "Migri will publish binding rules and learning materials before the first sitting. Figures below mix confirmed law dates with provisional format discussion — confirm on migri.fi.",
    rows: [
      { label: "Applies from", official: "Applications from 1 March 2027, ages 18–64", diagnostic: "Practice anytime (prep hub)" },
      { label: "Questions", official: "~20–40 MCQ (provisional — confirm Migri)", diagnostic: "60 per attempt from a 120-question bank" },
      { label: "Time", official: "Not stably published yet", diagnostic: "45 minutes" },
      { label: "Pass score", official: "Most answers correct by law; ~70% proposed — confirm Migri", diagnostic: "70% on this diagnostic" },
      { label: "Language", official: "Finnish or Swedish, digital on site", diagnostic: "Finnish (this page)" },
      { label: "Spaced recall", official: "Learning package on migri.fi (when published)", diagnostic: "120-card Finnish Anki deck ($9) — same bank as this mock" },
      { label: "Source", official: "Migri + University of Helsinki material and questions", diagnostic: "Independent theme practice — not Migri items" },
    ],
    languageVsCivics: {
      heading: "Kansalaisuuskoe is society knowledge — not English practice",
      paragraphs: [
        "The citizenship test covers Finnish legislation, rights, equality, history, and culture in Finnish or Swedish. English study guides alone will not match exam-day language requirements.",
        "Exemptions apply if you hold a Finnish/Swedish matriculation exam or a higher-education degree completed in Finland in Finnish or Swedish, or for very weighty reasons — verify your case on migri.fi before you assume you must sit the test.",
      ],
    },
    failTrapsHeading: "Common mistakes before March 2027",
    failTraps: [
      {
        title: "Filing date vs law effective date",
        detail:
          "The Act is effective 1 January 2027, but the test applies to applications submitted from 1 March 2027. Applications by 28 February 2027 may follow transition rules — confirm timing for your file.",
      },
      {
        title: "Memorising rumoured Q-counts from blogs",
        detail:
          "Press briefings cited ~20–40 questions and ~70% pass — not final until Migri publishes materials. Study themes (Eduskunta, rights, EU 1995, Kela, Migri) rather than invented item banks.",
      },
      {
        title: "Studying in English when the live test is FI/SV",
        detail:
          "This diagnostic is in Finnish. If you need Swedish, build vocabulary in that language and watch migri.fi for the official bilingual learning pack.",
      },
      {
        title: "Waiting for an official bank while ignoring civic literacy",
        detail:
          "No public timed bank exists yet. Use Migri announcements plus this free mock to score weak domains now — switch to official samples the day they publish.",
      },
    ],
    blogAngleSlug: "finland-kansalaisuuskoe-2027-new-test",
    blogAngleLabel: "Finland 2027 timeline & exemptions (news angle)",
    deckCta: "live",
  },
};

export function isCitizenshipGuidePilot(slug: string): slug is CitizenshipGuidePilotSlug {
  return (CITIZENSHIP_GUIDE_PILOT_SLUGS as readonly string[]).includes(slug);
}

const LEben_GUIDE_DE: CitizenshipGuideContent = {
  slug: "leben-in-deutschland-readiness-check",
  examLabel: "Einbürgerungstest / Leben in Deutschland",
  comparisonNote:
    "Das BAMF veröffentlicht den offiziellen 33-Fragen-Einbürgerungstest. Diese Seite ist ein längerer kostenloser Diagnosetest zu ähnlichen Themen — kein Prüfungszentrumsmaterial.",
  rows: [
    { label: "Fragen", official: "33 Multiple-Choice", diagnostic: "60 Multiple-Choice" },
    { label: "Zeit", official: "60 Minuten", diagnostic: "60 Minuten" },
    {
      label: "Bestehensgrenze",
      official: "17 von 33 für Einbürgerung (15 für manche Aufenthaltswege)",
      diagnostic: "55 % in dieser Übung",
    },
    { label: "Gebühr", official: "Gebühr im Testzentrum (BAMF prüfen)", diagnostic: "Kostenlos" },
    {
      label: "Durchführung",
      official: "Autorisierte BAMF-Testzentren",
      diagnostic: "Browser — Zeit- oder Lernmodus",
    },
    {
      label: "Bundesland-Aufgaben",
      official: "Ja — landesspezifische Fragen",
      diagnostic: "Bundes- und Allgemeinthemen (Landesliste separat prüfen)",
    },
  ],
  languageVsCivics: {
    heading: "Einbürgerungstest ist Staatskunde — nicht Goethe, telc, ÖSD oder DTZ",
    paragraphs: [
      "Leben in Deutschland / Einbürgerungstest prüft Gesellschafts- und Verfassungswissen auf Deutsch. Das ist getrennt von Deutschsprachzertifikaten (Goethe, telc, ÖSD, DTZ), die viele Einbürgerungsdossiers zusätzlich verlangen.",
      "Manche Integrationswege nutzen eine kürzere LiD-Variante (15 richtig) — klären Sie vor der Anmeldung, ob Sie Einbürgerungstest (17) oder Integrations-LiD brauchen.",
    ],
  },
  failTrapsHeading: "Typische Fehler vor dem BAMF-Termin",
  failTraps: [
    {
      title: "Nur Bundesthemen und kein Bundesland",
      detail:
        "Etwa ein Drittel der offiziellen Aufgaben kann landesspezifisch sein. Laden Sie den Fragenkatalog für Ihr Bundesland von BAMF herunter und üben Sie ihn getrennt von diesem Bundes-Diagnoseblock.",
    },
    {
      title: "Deutsch-A2-Vokabeldeck als Staatskunde-Ersatz",
      detail:
        "Sprachkarten ersetzen nicht den Einbürgerungstest-Katalog. Kombinieren Sie Sprache mit Staatskunde-MCQs — das verknüpfte Anki-Bündel deckt Staatskunde ab, keine telc-Grammatik.",
    },
    {
      title: "Einbürgerungstest mit allgemeinem Integrations-LiD verwechseln",
      detail:
        "Einbürgerung braucht meist 17/33. Manche Aufenthalts-/Integrationswege akzeptieren 15/33. Prüfen Sie Ihren Weg auf bamf.de, bevor Sie für die falsche Grenze optimieren.",
    },
    {
      title: "55 % in dieser 60-Fragen-Übung mit 17/33 am Prüfungstag gleichsetzen",
      detail:
        "Andere Länge, andere Bestehensregel. Nutzen Sie diese Übung für Themen-Scores, dann einen strengen 33-Fragen-Block zur offiziellen Schwelle, bevor Sie die Testgebühr zahlen.",
    },
  ],
  blogAngleSlug: "germany-einbuergerungstest-vs-leben-in-deutschland-difference",
  blogAngleLabel: "Einbürgerungstest vs Leben in Deutschland (Vergleich)",
  deckCta: "live",
};

const FINLAND_GUIDE_FI: CitizenshipGuideContent = {
  slug: "finland-kansalaisuuskoe-readiness-check",
  examLabel: "Kansalaisuuskoe",
  comparisonNote:
    "Migri julkaisee sitovat säännöt ja oppimateriaalit ennen ensimmäistä koetta. Alla olevat luvut yhdistävät vahvistettuja lakipäiviä ja alustavaa keskustelua — tarkista migri.fi.",
  rows: [
    {
      label: "Voimaan",
      official: "Hakemukset 1.3.2027 alkaen, ikä 18–64",
      diagnostic: "Harjoittele milloin tahansa (valmennussivu)",
    },
    {
      label: "Kysymykset",
      official: "Noin 20–40 monivalintaa (alustava — vahvista Migri)",
      diagnostic: "60 kysymystä / yritys, 120 kysymyksen pankki",
    },
    { label: "Aika", official: "Ei vielä vakaasti julkaistu", diagnostic: "45 minuuttia" },
    {
      label: "Läpäisyraja",
      official: "Laki: useimmat vastaukset oikein; ehdotus ~70 % — vahvista Migri",
      diagnostic: "70 % tässä harjoituksessa",
    },
    { label: "Kieli", official: "Suomi tai ruotsi, digitaalinen paikan päällä", diagnostic: "Suomi (tämä sivu)" },
    {
      label: "Toistuva opinto",
      official: "Oppimispaketti migri.fi (kun julkaistaan)",
      diagnostic: "120 kortin suomenkielinen Anki-paketti (9 $) — sama kysymyspankki kuin tässä harjoituksessa",
    },
    {
      label: "Lähde",
      official: "Migri + Helsingin yliopiston materiaali ja kysymykset",
      diagnostic: "Itsenäinen harjoitus — ei Migri-kysymyksiä",
    },
  ],
  languageVsCivics: {
    heading: "Kansalaisuuskoe on yhteiskuntatietoa — ei englannin harjoittelua",
    paragraphs: [
      "Kansalaisuuskoe käsittelee lainsäädäntöä, oikeuksia, tasa-arvoa, historiaa ja kulttuuria suomeksi tai ruotsiksi. Pelkät englanninkieliset oppaat eivät vastaa koepäivän kielivaatimusta.",
      "Vapautuksia on esimerkiksi suomen/ruotsin ylioppilaskirjoituksella tai Suomessa suomeksi/ruotsiksi suoritetulla korkeakoulututkinnolla — tarkista oma tilanne migri.fi ennen kuin oletat, että koetta ei tarvita.",
    ],
  },
  failTrapsHeading: "Yleiset virheet ennen maaliskuuta 2027",
  failTraps: [
    {
      title: "Hakemuspäivä vs lain voimaantulo",
      detail:
        "Laki astuu voimaan 1.1.2027, mutta koe koskee hakemuksia, jotka jätetään 1.3.2027 alkaen. 28.2.2027 mennessä jätetyt hakemukset voivat noudattaa siirtymäsääntöjä — varmista aikataulu.",
    },
    {
      title: "Blogien kysymysmäärät ulkoa opittuna",
      detail:
        "Tiedotusmaininnoissa ~20–40 kysymystä ja ~70 % — lopullinen muoto vasta Migri julkaisee materiaalit. Harjoittele teemoja (eduskunta, oikeudet, EU 1995, Kela) eikä keksittyjä pankkeja.",
    },
    {
      title: "Englannin opiskelu kun koe on FI/SV",
      detail:
        "Tämä harjoitus on suomeksi. Tarvitsetko ruotsia, rakenna sanasto ruotsiksi ja seuraa migri.fi:n virallista kaksikielistä pakettia.",
    },
    {
      title: "Virallisen pankin odottelu ilman kansalaisuuslukutaitoa",
      detail:
        "Julkista aikataulutettua pankkia ei vielä ole. Käytä Migri-uutisia ja tätä ilmaista harjoitusta heikkojen teemojen löytämiseen — vaihda virallisiin näytteisiin heti kun ne julkaistaan.",
    },
  ],
  blogAngleSlug: "finland-kansalaisuuskoe-2027-new-test",
  blogAngleLabel: "Suomen 2027 aikajana ja vapautukset",
  deckCta: "live",
};

export function getCitizenshipGuideContent(
  slug: string,
  locale?: string,
): CitizenshipGuideContent | null {
  if (!isCitizenshipGuidePilot(slug)) {
    return null;
  }
  if (slug === "leben-in-deutschland-readiness-check" && locale === "de") {
    return LEben_GUIDE_DE;
  }
  if (slug === "finland-kansalaisuuskoe-readiness-check" && locale === "fi") {
    return FINLAND_GUIDE_FI;
  }
  if (locale && locale !== "en") {
    return null;
  }
  return GUIDE_CONTENT[slug];
}
