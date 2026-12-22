import type { BlogPostDraft } from "../types";

export const swedenMedborgarskapsprovPost: BlogPostDraft = {
  slug: "sweden-medborgarskapsprov-2026-new-test",
  title: "Sweden Medborgarskapsprov: How the New Citizenship Test Works",
  titleTag: "Sweden Citizenship Test 2027: Medborgarskapsprov Format & Prep",
  metaDescription:
    "Sweden citizenship test 2027 prep: trial sitting held August 2026; next planned April–May 2027. What the law says, what UHR has published, and how to study before the medborgarskapsprov.",
  publishedAt: "2026-07-28",
  contentUpdated: "2026-11-24",
  eyebrow: "Sweden · Medborgarskapsprov",
  clusterId: "sweden-citizenship",
  relatedSlugs: [
    "norway-statsborgerproven-format-questions-pass",
    "denmark-indfoedsretsproeven-47-percent-pass-rate",
    "portugal-nationality-test-2026-new-civic-exam",
  ],
  intro:
    "**Sweden now has a citizenship test.** The Citizenship Act changed on 6 June 2026, UHR held a first trial society test on 15 August 2026, and the next sitting is planned for April–May 2027. Most applicants also need eight years of residence under the new rules. This guide sets out what UHR and Migrationsverket have published, what is still to be announced, and how to study the official material.",
  mockSlug: "sweden-medborgarskapsprov-readiness-check",
  deckSlug: "swedish-a2-sfi-anki-deck",
  cta: {
    mockLabel: "Take the free Sweden Medborgarskapsprov readiness check",
    deckLabel: "Get the Swedish SFI deck on Prep2Go",
    summary:
      "Practice Samhällskunskap themes with the free Sweden Medborgarskapsprov readiness check (Prep2Go-sourced). Build Swedish with the SFI deck on Prep2Go, and drill civics with the Medborgarskapsprov Anki deck.",
    extraLinks: [
      {
        href: "/decks/sweden-medborgarskapsprov-anki-deck",
        label: "Sweden Medborgarskapsprov Anki waitlist (civics)",
      },
      {
        href: "https://www.prep2go.study",
        label: "Prep2Go.study — language & immigration decks",
      },
    ],
  },
  sections: [
    {
      heading: "Has Sweden's citizenship test started?",
      blocks: [
        {
          type: "p",
          text: "Yes, in stages. Sweden's Citizenship Act changed on **6 June 2026**, and the Swedish Council for Higher Education (**UHR**) now runs the citizenship test. The first society test (samhällskunskap) was held on **15 August 2026** as a trial sitting: it had 60 questions, of which 40 could count. UHR says the next society test is planned for **April–May 2027**, with dates, places, fees and the number of questions still to be announced. A Swedish language test will be introduced later.",
        },
      ],
    },
    {
      heading: "What changed on 6 June 2026?",
      blocks: [
        {
          type: "p",
          text: "Migrationsverket says the new rules apply from 6 June 2026 to all undecided applications, with no transitional arrangements. Among them:",
        },
        {
          type: "ul",
          items: [
            "**Residence:** at least **eight years** for adults as a general rule (previously five), with shorter periods for some groups, such as 2 years for Nordic citizens and 7 years for refugees.",
            "**Self-support:** income of at least three income base amounts a year, about SEK 20,000 a month before tax, with exemptions.",
            "**Knowledge of Swedish language and society** for applicants aged 16 to 66. You can show it through school grades, municipal adult education or folk high school, or a pass in SFI course D; otherwise you take the citizenship test.",
          ],
        },
      ],
    },
    {
      heading: "How does the test work?",
      blocks: [
        {
          type: "table",
          caption: "Medborgarskapsprovet (UHR, checked 24 Nov 2026)",
          headers: ["Detail", "What UHR says"],
          rows: [
            ["Who runs it", "UHR; Migrationsverket decides who must take it and sends an invitation"],
            ["Registration", "Only after a letter from Migrationsverket, through a UHR account; currently closed"],
            ["Language", "Swedish only"],
            ["Format", "On paper, multiple choice, four options with one correct answer"],
            ["Pass mark", "Set by UHR and shown with your result; not published in advance"],
            ["Results", "In your UHR account and sent automatically to Migrationsverket"],
            ["Adjustments", "An adapted test or adapted room for disability or other needs"],
          ],
        },
        {
          type: "p",
          text: "UHR does not run Swedex or Tisus; those are separate Swedish tests from other providers.",
        },
      ],
    },
    {
      heading: "What should you study?",
      blocks: [
        {
          type: "p",
          text: "UHR and Skolverket published the official learning material **\"Sverige i fokus\"** (1st edition, corrected 10 August 2026), as a PDF and as 14 audio chapters. UHR warns that practice tests from other providers are not checked by UHR or any authority, so use them only to practise, and treat the official material as the source.",
        },
        {
          type: "steps",
          items: [
            { title: "Read Sverige i fokus chapter by chapter", body: "Listen to the audio version too; the test is in Swedish." },
            { title: "Build your Swedish", body: "Reading speed matters; the [Swedish SFI deck](https://www.prep2go.study/shop/deck/swedish-sfi-anki-deck) helps with everyday vocabulary." },
            { title: "Practise society questions", body: "Use the [Sweden medborgarskapsprov readiness check](/mock-exams/sweden-medborgarskapsprov-readiness-check) and check every answer against Sverige i fokus." },
            { title: "Watch for UHR's announcement", body: "Dates, fees and the number of questions for the April–May 2027 test will appear on uhr.se." },
          ],
        },
        {
          type: "p",
          text: "Comparing Nordic tests? See [Norway's statsborgerprøven](/blog/norway-statsborgerproven-format-questions-pass) and [Finland's kansalaisuuskoe](/blog/finland-kansalaisuuskoe-2027-new-test).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Does Sweden have a citizenship test now?",
      answer: "Yes. UHR held the first society test on 15 August 2026 as a trial sitting, and plans the next one for April–May 2027 (UHR, checked 24 Nov 2026).",
    },
    {
      question: "Who has to take it?",
      answer: "Applicants aged 16 to 66 who cannot show knowledge of Swedish language and society another way, for example through school grades or a pass in SFI course D. Migrationsverket sends the invitation.",
    },
    {
      question: "Can I take the test in English?",
      answer: "No. UHR says the citizenship test can only be taken in Swedish.",
    },
    {
      question: "What is the pass mark?",
      answer: "UHR sets it and shows it with your result. It has not been published in advance, and the format of the next sitting is still to be announced.",
    },
    {
      question: "How long must I live in Sweden before applying?",
      answer: "Since 6 June 2026, generally at least eight years for adults, with shorter periods for some groups (Migrationsverket).",
    },
    {
      question: "What is the official study material?",
      answer: "\"Sverige i fokus\", published by UHR with Skolverket as a PDF and 14 audio chapters.",
    },
  ],
  bottomLine:
    "Sweden's test is real but still being rolled out: study Sverige i fokus in Swedish and watch uhr.se for the 2027 sitting details. Sources: [UHR — om medborgarskapsprovet](https://www.uhr.se/medborgarskapsprovet/om-medborgarskapsprovet/), [UHR — frågor och svar](https://www.uhr.se/medborgarskapsprovet/fragor-och-svar/), [UHR — utbildningsmaterial](https://www.uhr.se/medborgarskapsprovet/utbildningsmaterial/) and [Migrationsverket — new rules from 6 June 2026](https://www.migrationsverket.se/nyheter/news-archive/2026-05-06-new-rules-for-swedish-citizenship-from-6-june-2026.html), checked 24 Nov 2026.",
};
