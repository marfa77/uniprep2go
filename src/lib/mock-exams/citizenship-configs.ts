import {
  NICHE_SESSION_QUESTIONS,
  fourNicheTopics,
  nicheReadinessConfig,
} from "./niche-readiness";
import type { MockExamConfig } from "./types";
import { formatCatalogListPrice } from "../catalog-price";

const CIVIC_PRICE = formatCatalogListPrice();

const NOTE =
  `Questions sourced from the Prep2Go Naturalization banks (same civics Q&A as the matching ${CIVIC_PRICE} country Anki deck). Independent readiness check — not official government exam material.`;

/** Citizenship civics mocks. Each links to its ${CIVIC_PRICE} country Anki deck. */
export const citizenshipMockExamConfigs: MockExamConfig[] = [
  nicheReadinessConfig({
    slug: "leben-in-deutschland-readiness-check",
    title: "Leben in Deutschland Readiness Check",
    shortTitle: "Leben in Deutschland",
    linkedDeckSlug: "leben-in-deutschland-anki-deck",
    durationMinutes: 60,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 55,
    topics: fourNicheTopics(
      [
        { id: "politics-rights", label: "Politics, constitution & rights" },
        { id: "history", label: "German history" },
        { id: "society-law", label: "Society, religion & law" },
        { id: "federal-states", label: "Federal states & everyday life" },
      ],
      55,
    ),
    officialSourceNote:
      "Independent readiness check on BAMF Einbürgerungstest / Leben in Deutschland themes. Official exam: 33 questions / 60 minutes / 17 correct for citizenship (15 for some PR/integration paths). This diagnostic is 60 questions / 60 minutes / 55%. Not official BAMF material.",
    description:
      `60-question Leben in Deutschland / Einbürgerungstest diagnostic (free 25-question version) (60 min, 55% pass) — longer than the official 33/60/17 BAMF paper. Pairs with the ${CIVIC_PRICE} country Anki deck. Independent prep.`,
    examBody:
      "BAMF — Einbürgerungstest / Leben in Deutschland (33Q official; this page is a longer diagnostic)",
    questionSourceNote: NOTE,
    lastUpdated: "2026-07-26",
    searchAliases: ["Einbürgerungstest", "LiD", "German citizenship test", "Leben in Deutschland"],
  }),
  nicheReadinessConfig({
    slug: "naturalisation-francaise-readiness-check",
    title: "Naturalisation française Readiness Check",
    shortTitle: "Naturalisation française",
    linkedDeckSlug: "naturalisation-francaise-anki-deck",
    durationMinutes: 60,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics([
      { id: "institutions", label: "Institutions & Republic" },
      { id: "history", label: "French history" },
      { id: "values-symbols", label: "Values & symbols" },
      { id: "rights-duties", label: "Rights, duties & civic life" },
    ]),
    officialSourceNote:
      "Independent readiness check for the French Examen civique (live from 1 Jan 2026: 40 MCQs / 45 min / 32/40). This diagnostic is 60 questions / 60 minutes / 70%. B2 language is separate. Not préfecture or official civic-exam material.",
    description:
      `60-question French naturalisation civics diagnostic (free 25-question version) for the 2026 Examen civique themes — institutions, history, values, rights. Official civic exam is 40Q/45min/80%; B2 language is separate. Pairs with the ${CIVIC_PRICE} country Anki deck.`,
    examBody:
      "France — Examen civique (naturalisation; B2 language separate)",
    questionSourceNote: NOTE,
    lastUpdated: "2026-07-26",
    searchAliases: [
      "naturalisation française",
      "examen civique naturalisation",
      "French citizenship test",
      "examen civique 2026",
    ],
  }),
  nicheReadinessConfig({
    slug: "life-in-the-uk-readiness-check",
    title: "Life in the UK Readiness Check",
    shortTitle: "Life in the UK",
    linkedDeckSlug: "life-in-the-uk-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 75,
    topics: fourNicheTopics(
      [
        { id: "values", label: "British values" },
        { id: "history", label: "UK history" },
        { id: "government", label: "Government & law" },
        { id: "everyday", label: "Everyday life & society" },
      ],
      75,
    ),
    officialSourceNote:
      "Independent readiness check on Life in the UK handbook themes. Official Home Office test: 24 questions / 45 minutes / 18/24 (75%), £50. This diagnostic is 60 questions / 45 minutes / 75%. Not official Home Office material.",
    description:
      `60-question Life in the UK diagnostic (free 25-question version) (45 min, 75%) — longer than the official 24-question Home Office test. Pairs with the ${CIVIC_PRICE} country Anki deck. Independent prep.`,
    examBody:
      "UK Home Office — Life in the UK Test (24Q official; this page is a longer diagnostic)",
    questionSourceNote: NOTE,
    lastUpdated: "2026-07-26",
    searchAliases: ["Life in the UK test", "LITUK", "British citizenship test"],
  }),
  nicheReadinessConfig({
    slug: "canadian-citizenship-readiness-check",
    title: "Canadian Citizenship Readiness Check",
    shortTitle: "Canadian Citizenship",
    linkedDeckSlug: "canadian-citizenship-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 75,
    topics: fourNicheTopics(
      [
        { id: "history", label: "Canadian history" },
        { id: "government", label: "Government & politics" },
        { id: "rights", label: "Rights & responsibilities" },
        { id: "symbols-geography", label: "Symbols, regions & geography" },
      ],
      75,
    ),
    officialSourceNote:
      "Independent readiness check on Discover Canada themes. Official IRCC test, read 21 November 2026: 20 multiple-choice or true/false questions, 45 minutes, 15 of 20, up to 3 attempts in the 30-day period on the invitation. This diagnostic is 60 questions / 45 minutes / 75%. Not official IRCC material.",
    description:
      `60-question Canadian citizenship diagnostic (free 25-question version) — longer than the official 20-question IRCC test. Pairs with the ${CIVIC_PRICE} country Anki deck. Independent prep.`,
    examBody:
      "IRCC — Discover Canada citizenship test (20Q official; this page is a longer diagnostic)",
    questionSourceNote: NOTE,
    lastUpdated: "2026-11-21",
    searchAliases: ["Canadian citizenship test", "Discover Canada", "IRCC citizenship"],
  }),
  nicheReadinessConfig({
    slug: "australian-citizenship-readiness-check",
    title: "Australian Citizenship Readiness Check",
    shortTitle: "Australian Citizenship",
    linkedDeckSlug: "australian-citizenship-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 75,
    topics: fourNicheTopics(
      [
        { id: "values", label: "Australian values" },
        { id: "history", label: "Australian history" },
        { id: "government", label: "Government & democracy" },
        { id: "australia", label: "Australia & Australians" },
      ],
      75,
    ),
    officialSourceNote:
      "Independent readiness check on Our Common Bond themes. Official test: 20 MCQs / 45 minutes / 75% plus all 5 values questions correct. This diagnostic is 60 questions / 45 minutes / 75% and does not enforce the values dual-gate. Not Home Affairs material.",
    description:
      `60-question Australian citizenship diagnostic (free 25-question version) drawn from a 199-question bank. Official exam is 20Q/45min with a values dual-gate — this page is longer theme practice without that gate. Pairs with the ${CIVIC_PRICE} country Anki deck.`,
    examBody:
      "Australia Home Affairs — citizenship test (20Q + values gate; this page is a longer diagnostic)",
    questionSourceNote: NOTE,
    lastUpdated: "2026-11-19",
    searchAliases: ["Australian citizenship test", "Aussie citizenship practice"],
  }),
  nicheReadinessConfig({
    slug: "ccse-espana-readiness-check",
    title: "CCSE (España) Readiness Check",
    shortTitle: "CCSE España",
    linkedDeckSlug: "ccse-espana-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 60,
    topics: fourNicheTopics(
      [
        { id: "constitution", label: "Government & constitution" },
        { id: "institutions-rights", label: "Institutions, elections & rights" },
        { id: "geography-culture", label: "Geography, history & culture" },
        { id: "everyday-life", label: "Everyday life & procedures" },
      ],
      60,
    ),
    officialSourceNote:
      "Independent readiness check on CCSE themes. Instituto Cervantes (Rome exam page, read 2026-11-23): 25 questions in 5 tasks, 45 minutes, 15 of 25. Tasks are 3-option items or true/false. Wrong and blank answers score 0 and are not subtracted. About 60% of the items are government, legislation, and civic participation, and about 40% are culture, history, and society. The current exams page still points to the CCSE 2026 manual. This diagnostic draws 60 questions from a 299-question bank, 45 minutes, 60%. DELE A2 is a separate exam. Not Cervantes material.",
    description:
      `60-question CCSE diagnostic (free 25-question version) drawn from a 299-question bank — longer than the official 25-question, 5-task Cervantes exam. DELE A2 is separate. Pairs with the ${CIVIC_PRICE} CCSE España Anki deck.`,
    examBody:
      "Instituto Cervantes — CCSE (25Q official; DELE A2 separate)",
    questionSourceNote:
      "Questions sourced from the Prep2Go Immigration app CCSE (España) deck (Q&A converted to MCQ with distractors sampled from the same deck). Independent readiness check — not official Instituto Cervantes material.",
    lastUpdated: "2026-12-09",
    searchAliases: [
      "CCSE",
      "CCSE España",
      "prueba CCSE",
      "nacionalidad española test",
      "Instituto Cervantes citizenship test",
    ],
  }),
  nicheReadinessConfig({
    slug: "swiss-citizenship-readiness-check",
    title: "Einbürgerung Schweiz Readiness Check",
    shortTitle: "Einbürgerung Schweiz",
    linkedDeckSlug: "einburgerung-schweiz-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "politics-democracy", label: "Politik, Institutionen & direkte Demokratie" },
        { id: "history-culture", label: "Geschichte, Kultur & Alltag" },
        { id: "geography-society", label: "Geographie & Sozialsystem" },
        { id: "naturalisation", label: "Einbürgerungsverfahren" },
      ],
      70,
    ),
    officialSourceNote:
      "Switzerland has no single federal citizenship MCQ — canton/commune tests vary. This is an independent German-language diagnostic of federal Staatskunde themes only (60Q session / 45 min / 70% from a 300-question bank). Not SEM or cantonal exam material.",
    description:
      `60-question German federal Staatskunde diagnostic (free 25-question version) drawn from a 300-question bank for Swiss ordinary naturalisation. Canton/commune knowledge tests differ — this page covers federal themes only. Pairs with the ${CIVIC_PRICE} Swiss language Anki deck.`,
    examBody:
      "Switzerland — federal Staatskunde DE (no federal MCQ; canton/commune varies)",
    questionSourceNote:
      "300 German Staatskunde MCQs; each session still draws 60. The linked Anki deck stays 207 cards. Independent — not official Swiss government material.",
    lastUpdated: "2026-12-09",
    searchAliases: [
      "Swiss citizenship test",
      "Einbürgerung Schweiz",
      "Staatskunde Schweiz",
      "Swiss naturalisation practice German",
    ],
  }),
  nicheReadinessConfig({
    slug: "naturalisation-suisse-readiness-check",
    title: "Naturalisation Suisse Readiness Check",
    shortTitle: "Naturalisation Suisse",
    linkedDeckSlug: "naturalisation-suisse-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "politics-democracy", label: "Politique, institutions & démocratie directe" },
        { id: "history-culture", label: "Histoire, culture & vie quotidienne" },
        { id: "geography-society", label: "Géographie & système social" },
        { id: "naturalisation", label: "Procédure de naturalisation" },
      ],
      70,
    ),
    officialSourceNote:
      "Switzerland has no single federal citizenship MCQ — canton/commune tests vary. This is an independent French-language diagnostic of federal civics themes only (60Q session / 45 min / 70% from a 220-item bank). Not SEM or cantonal exam material.",
    description:
      `60-question French federal civics diagnostic (free 25-question version) from a 220-item bank for Swiss ordinary naturalisation. Canton/commune tests differ — this page covers federal themes only. Pairs with the ${CIVIC_PRICE} Swiss language Anki deck.`,
    examBody:
      "Switzerland — federal Staatskunde FR (no federal MCQ; canton/commune varies)",
    questionSourceNote:
      "Original UniPrep2Go bank: 220 French civics MCQs; each session still draws 60. Expanded 2026-12-09. Prep2Go app deck lineage for early items. Independent — not official Swiss government material.",
    lastUpdated: "2026-12-09",
    searchAliases: [
      "naturalisation suisse test",
      "examen naturalisation suisse",
      "Staatsbürgerschaft Schweiz français",
    ],
  }),
  nicheReadinessConfig({
    slug: "naturalizzazione-svizzera-readiness-check",
    title: "Naturalizzazione Svizzera Readiness Check",
    shortTitle: "Naturalizzazione Svizzera",
    linkedDeckSlug: "naturalizzazione-svizzera-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "politics-democracy", label: "Politica, istituzioni e democrazia diretta" },
        { id: "history-culture", label: "Storia, cultura e vita quotidiana" },
        { id: "geography-society", label: "Geografia e sistema sociale" },
        { id: "naturalisation", label: "Procedura di naturalizzazione" },
      ],
      70,
    ),
    officialSourceNote:
      "Switzerland has no single federal citizenship MCQ — canton/commune tests vary. This is an independent Italian-language diagnostic of federal civics themes only (60Q session / 45 min / 70% from a 220-item bank). Not SEM or cantonal exam material.",
    description:
      `60-question Italian federal civics diagnostic (free 25-question version) from a 220-item bank for Swiss ordinary naturalisation. Canton/commune tests differ — this page covers federal themes only. Pairs with the ${CIVIC_PRICE} Swiss language Anki deck.`,
    examBody:
      "Switzerland — federal Staatskunde IT (no federal MCQ; canton/commune varies)",
    questionSourceNote:
      "Original UniPrep2Go bank: 220 Italian civics MCQs; each session still draws 60. Expanded 2026-12-09. Prep2Go app deck lineage for early items. Independent — not official Swiss government material.",
    lastUpdated: "2026-12-09",
    searchAliases: [
      "naturalizzazione svizzera test",
      "esame cittadinanza svizzera",
      "Staatsbürgerschaft Schweiz italiano",
    ],
  }),
  nicheReadinessConfig({
    slug: "czech-citizenship-readiness-check",
    title: "Czech Citizenship Readiness Check",
    shortTitle: "Czech Citizenship",
    linkedDeckSlug: "czech-citizenship-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "state-rights", label: "State, constitution & rights" },
        { id: "history-geo-eu", label: "History, geography & EU" },
        { id: "society-daily", label: "Society, culture & daily life" },
        { id: "services-extras", label: "Education, health & extras" },
      ],
      70,
    ),
    officialSourceNote:
      "Independent readiness check on Czech citizenship / reálie themes — not official MV ČR or NPI material. Official zkouška z reálií is 30 questions / 30 minutes / 60% from the NPI pool. This diagnostic draws 60 questions in 45 minutes from a 201-question bank, with a 70% target. Permanent residence usually needs language (often A2), not reálie.",
    description:
      "Czech reálie diagnostic: 60 questions (free 25-question start) drawn from a 201-question bank, 45 minutes, 70%. Official exam is 30Q/30min/60%. Live 169-card Anki. Independent prep — not Interior Ministry / NPI material.",
    examBody: "Czech Republic — zkouška z českých reálií (citizenship); this page draws 60 from a 201-question bank",
    questionSourceNote:
      "201 Czech questions on reálie themes. Each session still draws 60 questions in 45 minutes. Independent diagnostic — not the official NPI 300-item booklet.",
    lastUpdated: "2026-12-09",
    searchAliases: [
      "Czech citizenship test",
      "občanství ČR test",
      "zkouška z českých reálií",
      "zkouska z realii",
      "Czech naturalisation practice",
    ],
  }),
  nicheReadinessConfig({
    slug: "polish-citizenship-readiness-check",
    title: "Polish Citizenship Readiness Check",
    shortTitle: "Polish Citizenship",
    linkedDeckSlug: "polish-citizenship-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "state-rights", label: "State, constitution & rights" },
        { id: "history-geo-eu", label: "History, geography & EU" },
        { id: "society-daily", label: "Society, culture & daily life" },
        { id: "services-extras", label: "Education, health & extras" },
      ],
      70,
    ),
    officialSourceNote:
      "Poland has no official citizenship civics exam in force today — this is an independent readiness check on proposed / future “wiedza o Polsce” themes. Not MSWiA, UDSC, or NAWA material. Live naturalisation exam hurdle is usually PaF B1 language.",
    description:
      "60-question Polish-language civics diagnostic (free 25-question version) drawn from a 205-question bank, for a proposed knowledge-of-Poland / test obywatelski path — not an official exam (none is required for citizenship today). Pairs with the live 170-card Polish Citizenship Anki deck. Independent prep.",
    examBody: "Poland — proposed citizenship civics (no official test yet); language via PaF B1",
    questionSourceNote:
      "205 Polish questions on proposed wiedza o Polsce themes. Each session still draws 60 questions in 45 minutes. Independent future-proofing diagnostic — not an official Polish government citizenship test.",
    lastUpdated: "2026-12-09",
    searchAliases: [
      "Polish citizenship test",
      "obywatelstwo polskie test",
      "wiedza o Polsce",
      "test obywatelski",
      "Polish naturalisation practice",
    ],
  }),
  nicheReadinessConfig({
    slug: "denmark-indfoedsretsproeven-readiness-check",
    title: "Denmark Indfødsretsprøven Readiness Check",
    shortTitle: "Denmark Indfødsretsprøven",
    linkedDeckSlug: "denmark-indfoedsretsproeven-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "constitution-democracy", label: "Constitution & democracy" },
        { id: "history-society", label: "Society, culture & history" },
        { id: "welfare-daily", label: "Welfare & daily life" },
        { id: "geo-eu-extras", label: "Geography, EU & extras" },
      ],
      70,
    ),
    officialSourceNote:
      "Independent readiness check on Indfødsretsprøven themes. Official exam: 45 MCQs / 45 minutes / 36/45 plus ≥4/5 values questions. Next sitting 26 May 2027; register by 21 April 2027. The 2027 fee is not set; the 2026 fee was 946 DKK. This diagnostic is 60 questions / 45 minutes / 70% without the values dual-gate. Not official Danish government material.",
    description:
      "Danish Indfødsretsprøven diagnostic: 60 questions (free 25-question version) drawn from a 206-question bank. Official test is 45Q/45min with an 80% + values dual-gate — this page is longer theme practice. Live 191-card Anki. Independent prep.",
    examBody:
      "Denmark — Indfødsretsprøven (45Q official + values gate; this page is a longer diagnostic)",
    questionSourceNote:
      "206 Danish questions on Indfødsretsprøven themes. Each session still draws 60 questions in 45 minutes and does not apply the values dual-gate. Independent readiness check — not official Danish government material.",
    lastUpdated: "2026-12-09",
    searchAliases: ["Indfødsretsprøven", "Danish citizenship test", "Denmark citizenship quiz"],
  }),
  nicheReadinessConfig({
    slug: "portugal-nacionalidade-readiness-check",
    title: "Portugal Nacionalidade Readiness Check",
    shortTitle: "Portugal Nacionalidade",
    linkedDeckSlug: "portugal-nacionalidade-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "state-rights", label: "State & rights" },
        { id: "nationality-civic", label: "Nationality & civic participation" },
        { id: "history-geo-eu", label: "History, geography & EU" },
        { id: "society-services", label: "Society & public services" },
      ],
      70,
    ),
    officialSourceNote:
      "Portugal’s 2026 nationality law mandates a civic knowledge test, but official Q/time/pass were not yet published when this bank shipped — treat format as pending regulation. This is an independent 60-question / 45-minute / 70% diagnostic drawn from a 220-question bank on the legal themes. Not official IRN material.",
    description:
      "60-question Portuguese nationality civic diagnostic (free 25-question version) drawn from a 220-question bank, 45 minutes, 70% target. Official exam format still pending implementing rules — independent prep, not IRN.",
    examBody:
      "Portugal — nationality civic knowledge (format pending regulation; independent diagnostic)",
    questionSourceNote:
      "220 European Portuguese questions on the 2026 nationality knowledge areas. Each session still draws 60 questions in 45 minutes. Independent diagnostic — not official IRN / AIMA material.",
    lastUpdated: "2026-12-09",
    searchAliases: ["nacionalidade portuguesa", "conhecimento cívico nacionalidade", "Portugal citizenship test"],
  }),
  nicheReadinessConfig({
    slug: "norway-statsborgerproven-readiness-check",
    title: "Norway Statsborgerprøven Readiness Check",
    shortTitle: "Norway Statsborgerprøven",
    linkedDeckSlug: "norway-statsborgerproven-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "state-democracy", label: "State & democracy" },
        { id: "history-geo-eu", label: "History, geography & EEA" },
        { id: "rights-society", label: "Rights & society" },
        { id: "services-extras", label: "Services & extras" },
      ],
      70,
    ),
    officialSourceNote:
      "Independent readiness check on Statsborgerprøven / samfunnskunnskap themes. Official HK-dir exam: 36 questions (32 scored) / 60 minutes / 24/32 (75%), Norwegian only. This diagnostic draws 60 questions in 45 minutes from a 179-question bank, with a 70% target. Not UDI/HK-dir material.",
    description:
      "Norwegian Statsborgerprøven diagnostic: 60 questions (free 25-question start) drawn from a 179-question bank, 45 minutes, 70%. Official HK-dir exam is 36Q (32 scored) / 60 min / 75%. Live 170-card Anki. Independent prep.",
    examBody:
      "Norway — Statsborgerprøven (HK-dir; 36Q official; this page draws 60 from a 179-question bank)",
    questionSourceNote:
      "179 Norwegian questions on Statsborgerprøven themes. Each session still draws 60 questions in 45 minutes. Independent diagnostic — not official UDI / HK-dir material.",
    lastUpdated: "2026-12-09",
    searchAliases: ["Statsborgerprøven", "Norwegian citizenship test", "statsborgerskap quiz"],
  }),
  nicheReadinessConfig({
    slug: "sweden-medborgarskapsprov-readiness-check",
    title: "Sweden Medborgarskapsprov Readiness Check",
    shortTitle: "Sweden Medborgarskapsprov",
    linkedDeckSlug: "sweden-medborgarskapsprov-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "state-democracy", label: "State & democracy" },
        { id: "history-geo-eu", label: "History, geography & EU" },
        { id: "rights-society", label: "Rights & society" },
        { id: "services-extras", label: "Services & extras" },
      ],
      70,
    ),
    officialSourceNote:
      "Sweden’s Medborgarskapsprov society-knowledge test is new/rolling out (from Aug 2026); exact Q/time/pass/cost were unpublished at bank ship time. This is an independent 60Q / 45 min / 70% Samhällskunskap theme diagnostic — not official UHR/Migrationsverket material.",
    description:
      "Swedish Medborgarskapsprov diagnostic: 60 questions (free 25-question version) drawn from a 203-question bank. Official format may still be settling — independent theme practice. Live 170-card Anki.",
    examBody:
      "Sweden — Medborgarskapsprov (new society test; official format confirm on UHR)",
    questionSourceNote:
      "203 Swedish questions on Medborgarskapsprov themes. Each session still draws 60 questions in 45 minutes. Independent readiness check — not official Swedish Migration Agency material.",
    lastUpdated: "2026-12-09",
    searchAliases: ["Medborgarskapsprov", "Swedish citizenship test", "medborgarskap quiz"],
  }),
  nicheReadinessConfig({
    slug: "belgium-flanders-mo-readiness-check",
    title: "Belgium Flanders MO Readiness Check",
    shortTitle: "Belgium Flanders MO",
    linkedDeckSlug: "belgium-flanders-mo-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "institutions-orientation", label: "Institutions & orientation" },
        { id: "history-geo-eu", label: "History, geography & EU" },
        { id: "rights-nationality", label: "Rights & nationality" },
        { id: "society-daily", label: "Society & daily life" },
      ],
      70,
    ),
    officialSourceNote:
      "Flanders has no single federal civics MCQ like BAMF/LITUK. Live path: Dutch (NT2) plus Maatschappelijke Oriëntatie. Official standaardtest MO is 41 digital MCQ / 120 minutes (11 sokkelvragen) after a ~60-hour course; test 60% + process 40%. This 60Q / 45 min check draws from a 300-question bank and is independent MO-theme practice — not AgII material. A federal civic test has been proposed, not assumed live.",
    description:
      "60-question Flanders MO / social-orientation diagnostic (free 25-question version) from a 300-question bank. Not an official national citizenship MCQ (Belgium’s civic test is proposed). Live 300-card Anki included in Exam Pass $25 lifetime for this exam. Independent prep.",
    examBody:
      "Belgium Flanders — Maatschappelijke oriëntatie (inburgering MO; not a federal naturalisation MCQ)",
    questionSourceNote:
      "Questions rewritten from Prep2Go Belgium Flanders MO (maatschappelijke oriëntatie) themes as full-stem MCQs with parallel-form near-miss distractors. Independent readiness check — not official Flemish government material.",
    ankiDeckCardCount: 300,
    lastUpdated: "2026-11-28",
    searchAliases: ["maatschappelijke oriëntatie", "Flanders MO test", "inburgering Vlaanderen"],
  }),
  nicheReadinessConfig({
    slug: "belgium-wallonie-citoyennete-readiness-check",
    title: "Belgium Wallonie Citoyenneté Readiness Check",
    shortTitle: "Belgium Wallonie Citoyenneté",
    linkedDeckSlug: "belgium-wallonie-citoyennete-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "institutions-integration", label: "Institutions & integration" },
        { id: "history-geo-eu", label: "History, geography & EU" },
        { id: "rights-nationality", label: "Rights & nationality" },
        { id: "society-daily", label: "Society & daily life" },
      ],
      70,
    ),
    officialSourceNote:
      "Wallonia has no civics multiple-choice exam. The parcours d'intégration (decree in force 1 January 2025) is free. Pages read 22 Nov 2026: a welcome module, at least 60 hours of citizenship training, French classes of at least 400 hours unless a placement test shows A2 (A2 dispenses the French course; a lower score is not a sanction, but the 400 hours still have to be shown), and socio-professional orientation when required. wallonie.be, updated 23 July 2026, says a primo-arrivant finishes within 18 months of the residence-permit order, and that deadline can be extended. parcoursintegration.be also shows 3 months to contact the CRI and 36 months on its diagram. Those two official pages do not use the same deadline; confirm it with the CRI. This independent diagnostic is 60 questions / 45 minutes / 70%, drawn from a 166-question bank. The 165-card Anki deck is live. Not official CRI material.",
    description:
      "60-question Wallonie citoyenneté theme diagnostic (free 25-question version) drawn from a 166-question bank. Wallonia has no civics MCQ: the live path is the free parcours, with 60 hours of citizenship training and French classes unless a placement test shows A2. Live 165-card Anki deck. Independent prep.",
    examBody:
      "Belgium Wallonia — citoyenneté / parcours (no official QCM bank; proposed federal test separate)",
    questionSourceNote:
      "166 French questions on Wallonie citoyenneté themes. Each timed attempt draws 60. Not official Walloon government material.",
    lastUpdated: "2026-12-09",
    searchAliases: ["citoyenneté Wallonie", "parcours d'intégration", "Belgium citizenship Wallonia"],
  }),
  nicheReadinessConfig({
    slug: "luxembourg-vivre-ensemble-readiness-check",
    title: "Luxembourg Vivre ensemble Readiness Check",
    shortTitle: "Luxembourg Vivre ensemble",
    linkedDeckSlug: "luxembourg-vivre-ensemble-anki-deck",
    durationMinutes: 60,
    questionCount: 40,
    passPercent: 70,
    topics: [
      { id: "droits-fondamentaux", label: "Droits fondamentaux", questionCount: 10, weightPercent: 25, targetPercent: 70 },
      { id: "institutions", label: "Institutions de l’État et des communes", questionCount: 20, weightPercent: 50, targetPercent: 70 },
      { id: "histoire-europe", label: "Histoire & intégration européenne", questionCount: 10, weightPercent: 25, targetPercent: 70 },
    ],
    officialSourceNote:
      "Independent simulation in the official Vivre ensemble format: 40 MCQs in 60 minutes, 10 fundamental rights / 20 state & communal institutions / 10 history & European integration (règlement grand-ducal of 7 April 2017), drawn from a 220-question French bank checked against the 2023 Constitution. The regulation does not publish a pass mark; the 70% (28/40) target mirrors the figure prep sites cite. Sproochentest is separate. Not official SFA material.",
    description:
      `Luxembourg Vivre ensemble exam simulation in the official format: free 25-question diagnostic, full mock 40 questions, 60 minutes, 10/20/10 module split, score per module. Fix weak modules with the ${CIVIC_PRICE} FR + EN Anki pair (239 cards per language). Independent prep.`,
    examBody:
      "Luxembourg — Vivre ensemble (40Q official or course; Sproochentest separate)",
    questionSourceNote:
      "Original French MCQs written by UniPrep2Go for the three official modules, with a specific explanation for every wrong option. Facts and article numbers checked against the Constitution of 1 July 2023, the 2017 nationality law and regulation, and guichet.lu. Not official Luxembourg government material.",
    lastUpdated: "2026-12-09",
    searchAliases: ["Vivre ensemble Luxembourg", "Luxembourg citizenship test", "nationalité luxembourgeoise"],
  }),
  nicheReadinessConfig({
    slug: "finland-kansalaisuuskoe-readiness-check",
    title: "Finland Kansalaisuuskoe Readiness Check",
    shortTitle: "Finland Kansalaisuuskoe",
    linkedDeckSlug: "finland-kansalaisuuskoe-anki-deck",
    durationMinutes: 45,
    questionCount: NICHE_SESSION_QUESTIONS,
    passPercent: 70,
    topics: fourNicheTopics(
      [
        { id: "state-democracy", label: "Valtio ja demokratia" },
        { id: "history-geo-eu", label: "Historia, maantiede ja EU" },
        { id: "rights-society", label: "Oikeudet ja yhteiskunta" },
        { id: "services-extras", label: "Palvelut ja arki" },
      ],
      70,
    ),
    officialSourceNote:
      "Finland’s kansalaisuuskoe applies to citizenship applications submitted from 1 March 2027 by applicants aged 18–64 (Citizenship Act amendment SäädK 552/2026, effective 1 Jan 2027). Migri organizes the digital on-site multiple-choice test in Finnish or Swedish; Helsingin yliopisto writes the learning material and questions, due around the turn of 2026–2027. The Act requires most (valtaosa) answers correct; proposals cited ~20–40 MCQs and ~70% — confirm binding format when Migri publishes. This is an independent 60Q / 45 min / 70% Finnish diagnostic from a 220-question bank — not official Maahanmuuttovirasto material. Pairs with the 120-card Finland kansalaisuuskoe Anki deck ({PRICE}).",
    description:
      "60-question Finnish-language kansalaisuuskoe diagnostic (free 25-question version) for the 2027 citizenship test path, drawn from 220 unique questions across state and democracy, history and EU, rights, and everyday services. Official item bank not published yet. Pairs with the {PRICE} 120-card Anki deck on the linked deck page.",
    ankiDeckCardCount: 120,
    examBody:
      "Finland — kansalaisuuskoe (Migri; applications from 1 Mar 2027; format confirm on migri.fi)",
    questionSourceNote:
      "Authored by UniPrep2Go for Finland kansalaisuuskoe (2027) theme practice — 220 independent Finnish MCQs across four themes named in the amended Citizenship Act and Migri guidance, each wrong option with its own explanation. Not official Maahanmuuttovirasto or University of Helsinki material.",
    lastUpdated: "2026-12-09",
    searchAliases: [
      "kansalaisuuskoe",
      "Finnish citizenship test",
      "Suomen kansalaisuuskoe",
      "kansalaisuustesti",
    ],
  }),
];

export const citizenshipMockSlugs = citizenshipMockExamConfigs.map((c) => c.slug);
