import type { BlogPostDraft } from "../types";

export const norwayStatsborgerprovenPost: BlogPostDraft = {
  slug: "norway-statsborgerproven-format-questions-pass",
  title: "Norway Statsborgerprøven: The 36-Question Filter Between You and a Norwegian Passport",
  titleTag: "Norway Statsborgerprøven 2027: Format, Questions & How to Pass",
  metaDescription:
    "36 questions. 32 scored. 24 correct to pass. The Norwegian citizenship test is in bokmål or nynorsk only. Here is the exact syllabus and why HK-dir runs it, not UDI.",
  publishedAt: "2026-07-28",
  contentUpdated: "2026-11-24",
  eyebrow: "Norway · Statsborgerprøven",
  clusterId: "norway-citizenship",
  relatedSlugs: [
    "sweden-medborgarskapsprov-2026-new-test",
    "denmark-indfoedsretsproeven-47-percent-pass-rate",
    "portugal-nationality-test-2026-new-civic-exam",
  ],
  intro:
    "**The Statsborgerprøven is a multiple-choice test in Norwegian: 36 questions, 32 of them scored, and you need at least 24 right within 60 minutes.** Most citizenship applicants also need an oral Norwegian test at B1. This guide covers the official format from HK-dir, the free syllabus the questions come from, and how the test fits UDI's citizenship requirements.",
  mockSlug: "norway-statsborgerproven-readiness-check",
  deckSlug: "norwegian-a2-norskprove-anki-deck",
  cta: {
    mockLabel: "Take the free Norway Statsborgerprøven readiness check",
    deckLabel: "Get the Norwegian Norskprøve deck on Prep2Go",
    summary:
      "Drill civic themes with the free Norway Statsborgerprøven readiness check (Prep2Go-sourced bank). Lock Norwegian vocabulary with the Norskprøve deck on Prep2Go, and drill civics with the Statsborgerprøven Anki deck before your HK-dir sitting.",
    extraLinks: [
      {
        href: "/decks/norway-statsborgerproven-anki-deck",
        label: "Norway Statsborgerprøven Anki waitlist (civics)",
      },
      {
        href: "https://www.prep2go.study",
        label: "Prep2Go.study — language & immigration decks",
      },
    ],
  },
  sections: [
    {
      heading: "What does the Statsborgerprøven look like?",
      blocks: [
        {
          type: "table",
          caption: "Statsborgerprøven (HK-dir, checked 24 Nov 2026)",
          headers: ["Detail", "Official rule"],
          rows: [
            ["Format", "Multiple choice"],
            ["Questions", "36, of which 32 count; 4 are new questions being piloted"],
            ["To pass", "At least 24 correct answers"],
            ["Time", "Up to 60 minutes; the test centre keeps time"],
            ["Language", "Norwegian only, in bokmål or nynorsk; also available as an audio recording in both"],
          ],
        },
        {
          type: "p",
          text: "Because only 32 questions count and you cannot tell which four are pilots, treat every question as scored. Practise with the [Norway Statsborgerprøven readiness check](/mock-exams/norway-statsborgerproven-readiness-check).",
        },
      ],
    },
    {
      heading: "What is the syllabus?",
      blocks: [
        {
          type: "p",
          text: "HK-dir (the Directorate for Higher Education and Skills) says the content is set by the goals of the **75-hour social studies curriculum** for adult immigrants. The free learning resource **samfunnskunnskap.no** covers the syllabus, and HK-dir says the answers to the test questions can be found there. Study it in Norwegian, because the test is only in Norwegian.",
        },
      ],
    },
    {
      heading: "Where does the test fit in a citizenship application?",
      blocks: [
        {
          type: "p",
          text: "For applications submitted on or after **1 October 2022**, UDI lists these knowledge requirements:",
        },
        {
          type: "ul",
          items: [
            "Pass an **oral Norwegian test at B1** or higher. Level A2 is enough if you are stateless, or over 55 and came to Norway as a protection applicant or resettled refugee, or over 55 and receive disability benefits.",
            "**And** pass the citizenship test **or** the Norwegian social studies test (samfunnskunnskapsprøven) in Norwegian.",
          ],
        },
        {
          type: "p",
          text: "UDI also lists ways to be exempted from the oral test, for example through Norwegian or Sámi grades from school in Norway or 30 credits of university study in Norwegian or Sámi. Residence and other requirements are set out on UDI's citizenship pages.",
        },
      ],
    },
    {
      heading: "How do you register?",
      blocks: [
        {
          type: "p",
          text: "HK-dir runs a separate website for candidates, **prove.hkdir.no**, with everything about the tests and registration, including dates, fees and test centres. HK-dir also publishes results for the citizenship test since 2020 in its statistics tool, if you want to see the official figures.",
        },
      ],
    },
    {
      heading: "How should you prepare?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Build reading Norwegian first", body: "The questions are only in Norwegian. If reading is slow, work on vocabulary with the [Norwegian A2 Norskprøve deck](https://www.prep2go.study/shop/deck/norwegian-norskprove-anki-deck)." },
            { title: "Work through samfunnskunnskap.no", body: "It covers the curriculum and contains the answers. Take notes in Norwegian." },
            { title: "Practise under the time limit", body: "36 questions in up to 60 minutes; aim comfortably above 24 correct before you register." },
            { title: "Plan the oral B1 test too", body: "Most applicants need both the citizenship test and an oral Norwegian test at B1." },
          ],
        },
        {
          type: "p",
          text: "Also applying in another Nordic country? See the [Denmark citizenship test guide](/blog/denmark-indfoedsretsproeven-47-percent-pass-rate).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How many questions are on the Norwegian citizenship test?",
      answer: "36 multiple-choice questions, of which 32 count towards your result (HK-dir, checked 24 Nov 2026).",
    },
    {
      question: "What is the passing score for the Statsborgerprøven?",
      answer: "At least 24 correct answers.",
    },
    {
      question: "Is the Norwegian citizenship test available in English?",
      answer: "No. It is only in Norwegian, in bokmål or nynorsk, and is also available as an audio recording.",
    },
    {
      question: "Where can I find the official study material?",
      answer: "samfunnskunnskap.no covers the syllabus, and HK-dir says the answers to the test questions are found there.",
    },
    {
      question: "Can I take the social studies test instead?",
      answer: "UDI accepts either the citizenship test or the Norwegian social studies test taken in Norwegian.",
    },
    {
      question: "What Norwegian level do I need for citizenship?",
      answer: "For applications from 1 October 2022, an oral test at B1 or higher, with A2 accepted for some groups (UDI).",
    },
  ],
  bottomLine:
    "Learn the samfunnskunnskap.no syllabus in Norwegian, aim well above 24 correct, and plan the oral B1 test alongside it. Sources: [HK-dir — content of the tests](https://hkdir.no/voksenopplaering/norsk-og-samfunnskunnskap/administrere-og-gjennomfore-prover/praktisk-informasjon-til-provestedene/innhold-i-provene), [HK-dir candidate site](https://prove.hkdir.no/) and [UDI — Norwegian language requirements for citizenship](https://www.udi.no/en/important-messages/changes-in-requirements-for-norwegian-skills-to-obtain-norwegian-citizenship/), checked 24 Nov 2026.",
};
