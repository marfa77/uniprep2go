import type { BlogPostDraft } from "../types";

const CHECKED = "3 Dec 2026";

export const cdlHazmatStateFingerprintingPost: BlogPostDraft = {
  slug: "cdl-hazmat-endorsement-state-fingerprinting-background-check",
  title: "CDL HazMat fingerprinting: TSA HME fee and agent vs DMV states",
  titleTag: "CDL HazMat: TSA $88.25 HME fee & fingerprints",
  metaDescription:
    "New or renewing CDL HazMat HME applicants pay $88.25 to TSA ($41 with a valid TWIC). Fingerprints are required at enrollment and each 5-year renewal — agent states use TSA centers.",
  publishedAt: "2026-07-27",
  contentUpdated: "2026-12-03",
  eyebrow: "CDL HazMat · TSA & DMV fingerprinting",
  clusterId: "cdl-hazmat",
  relatedSlugs: [
    "cdl-general-knowledge-test-50-questions-what-to-expect",
    "epa-608-practice-test-what-to-expect",
    "epa-608-type-1-vs-type-2-which-first",
  ],
  intro:
    "**A new or renewing HazMat endorsement (HME) costs $88.25 in TSA fees, or $41 with a qualifying TWIC, and you give fingerprints when you enroll and again at each renewal.** TSA has to clear you through a security threat assessment before the endorsement goes on your CDL. Most drivers enroll with TSA's enrollment provider, while drivers licensed in eight states go through their state. The knowledge test is a separate state exam, and you can practise for it with our [CDL HazMat readiness check](/mock-exams/cdl-hazmat-readiness-check), which is not an official test.",
  mockSlug: "cdl-hazmat-readiness-check",
  deckSlug: "cdl-hazmat-anki-deck",
  cta: {
    mockLabel: "Take the free CDL HazMat readiness check",
    deckLabel: "View the CDL HazMat Anki deck (notify when live)",
    summary:
      "While TSA processes your threat assessment, you can study for your state's HazMat knowledge test. Our free [CDL HazMat readiness check](/mock-exams/cdl-hazmat-readiness-check) covers placarding, shipping papers and emergency response.",
  },
  sections: [
    {
      heading: "Where do you enroll: TSA center or your state?",
      blocks: [
        {
          type: "p",
          text: "It depends on the state that issued your license. TSA runs the threat assessment for every state, but drivers in **Florida, Kentucky, Maryland, New York, Pennsylvania, Texas, Virginia and Wisconsin** go to their state Department of Motor Vehicles for application and fingerprinting information.",
        },
        {
          type: "p",
          text: "Everywhere else, you pre-enroll online or by phone with TSA's enrollment provider and finish at an enrollment center with your documents and fingerprints. Book online or call (855) 347-8371, weekdays 8 a.m. to 10 p.m. Eastern. Walk-ins are accepted, but people with appointments go first.",
        },
        {
          type: "p",
          text: "In New York, from 1 Dec 2026 applicants must visit two enrollment centers and give fingerprints at each: one set for the New York HME and one for the TSA HME.",
        },
      ],
    },
    {
      heading: "How much does the TSA HazMat threat assessment cost?",
      blocks: [
        {
          type: "table",
          caption: "TSA HME fees (tsa.gov/for-industry/hazmat-endorsement, checked " + CHECKED + ")",
          headers: ["Applicant", "Fee"],
          rows: [
            ["New or renewing applicant", "$88.25"],
            ["Reduced fee: valid TWIC, licensed in a state that accepts the TWIC threat assessment", "$41.00"],
          ],
        },
        {
          type: "p",
          text: "The $88.25 fee took effect on 1 October 2026, after the FBI raised its fingerprint-based criminal history check by $3 and its name-based check by $0.75 (91 FR 34655; [TSA HazMat endorsement](https://www.tsa.gov/for-industry/hazmat-endorsement)). The $41 TWIC rate did not change.",
        },
        {
          type: "p",
          text: "The fee is non-refundable and covers a threat assessment valid for five years. Your state sets the endorsement's expiry date on your CDL and charges its own license and endorsement fees separately.",
        },
      ],
    },
    {
      heading: "Do TWIC holders pay less for a HazMat endorsement?",
      blocks: [
        {
          type: "p",
          text: "Usually, yes, but it depends on your state and how long your TWIC has left. A lost, stolen or cancelled TWIC cannot be used. TSA explains the comparability paths in its [HME program guidance](https://tsaenrollmentbyidemia.tsa.dhs.gov/programs/hme) and on its [Streamlining Act actions](https://www.tsa.gov/for-industry/surface/twicr/messaging-streamlining-act-tsa-actions) page.",
        },
        {
          type: "table",
          caption:
            "TWIC-based HME fees (TSA HazMat endorsement + enrollment programs, checked " + CHECKED + ")",
          headers: ["Rate", "Fee", "When it applies"],
          rows: [
            [
              "Standard",
              "$88.25",
              "New or renewing applicant without a qualifying TWIC comparability path.",
            ],
            [
              "Reduced (full comparability)",
              "$41",
              "Valid TWIC with **at least one year** left on the threat assessment and a CDL from Arizona, California, Delaware, District of Columbia, Hawaii, Missouri, North Carolina, Nebraska, New Mexico, Nevada, Oregon, South Dakota, Utah, Virginia, Washington, West Virginia or Wyoming. HME expiry aligns with the TWIC.",
            ],
            [
              "Reduced (partial comparability)",
              "$41",
              "Valid TWIC with **at least four years** left and a CDL from Alabama, Colorado, Kansas, Minnesota, Montana, North Dakota, New Jersey, Ohio, Oklahoma or Vermont. HME expiry aligns with the TWIC.",
            ],
            [
              "No-cost (participating states)",
              "$0 STA fee",
              "Under Section 1978 of the TSA Modernization Act (Public Law 115-254), a state may issue an HME without a security-threat-assessment fee when it verifies a valid TWIC and notifies TSA; HME expiry may not exceed the TWIC’s. TSA lists **16 participating states**: Alabama, Alaska, California, Hawaii, Iowa, Idaho, Illinois, Kentucky, Louisiana, Maryland, South Dakota, Utah, Virginia, Washington, Wisconsin, Wyoming.",
            ],
          ],
        },
        {
          type: "p",
          text: "Find your licensing state in the table. If it appears in more than one row, ask your state which one applies to you. A TWIC-based HME expires together with the TWIC assessment, and your state must verify the card before issuing.",
        },
      ],
    },
    {
      heading: "Who can apply, and what can disqualify you?",
      blocks: [
        {
          type: "p",
          text: "You need a CDL issued by a U.S. state and one of these statuses: U.S. citizen, lawful permanent resident, naturalized citizen, or a nonimmigrant, asylee or refugee in lawful status. States can set stricter rules on citizenship or lawful presence.",
        },
        {
          type: "topics",
          items: [
            {
              title: "Permanent disqualifying offenses (Part A)",
              body: "These count whenever they happened, whether through a conviction, a guilty or no-contest plea, or a finding of not guilty by reason of insanity. Examples:",
              bullets: [
                "Espionage, sedition or treason, and federal crimes of terrorism",
                "A crime involving a transportation security incident",
                "Improper transportation of hazardous materials",
                "Unlawful possession, use or sale of an explosive; threats involving explosives or lethal devices",
                "Murder; certain RICO violations; attempts or conspiracies to commit these",
              ],
            },
            {
              title: "Interim disqualifying offenses (Part B)",
              body: "These count if you were convicted (or had a similar finding) within 7 years of applying, or were released from incarceration within 5 years of applying. Examples:",
              bullets: [
                "Unlawful dealing in firearms; extortion; bribery; smuggling",
                "Fraud and misrepresentation, including identity fraud and money laundering",
                "Immigration violations; controlled-substance distribution",
                "Arson, kidnapping, robbery, rape, assault with intent to kill, voluntary manslaughter",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Being wanted or under indictment for a Part A or Part B felony also disqualifies you until it is resolved (Part C).",
        },
      ],
    },
    {
      heading: "How long does TSA take, and when should you start?",
      blocks: [
        {
          type: "p",
          text: "Enroll at least 60 days before you need a decision, for renewals too. TSA aims to give a status within 60 days of receiving your information, and says some applicants wait more than 45 days. Missing data or hard-to-read fingerprints can add time.",
        },
        {
          type: "p",
          text: "Don't wait by the mailbox. TSA notifies your state licensing agency, and you see the result when the state issues your CDL with the HME. You can check status online, except in the eight state-run states, where you ask the state or call 1-833-848-4759.",
        },
      ],
    },
    {
      heading: "Renewing or moving to another state",
      blocks: [
        {
          type: "p",
          text: "Renewal is generally every five years, with new fingerprints. Some states review more often because their license cycles are shorter, and states may require written tests.",
        },
        {
          type: "p",
          text: "If you move, you may not need a new threat assessment, as long as your new state can issue an HME that expires within five years of your last completed one.",
        },
      ],
    },
    {
      heading: "What to do while you wait for TSA",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Ask about your state's order of steps",
              body: "States differ on whether you can take the HazMat knowledge test before TSA clears you, so ask your licensing agency.",
            },
            {
              title: "Study for the knowledge test",
              body: "Use the wait on placarding, shipping papers, loading and emergency response. The [CDL HazMat readiness check](/mock-exams/cdl-hazmat-readiness-check) shows you where to start.",
            },
            {
              title: "Keep your CDL basics fresh",
              body: "If you are still working on general knowledge, the [CDL general knowledge guide](/blog/cdl-general-knowledge-test-50-questions-what-to-expect) covers the core test.",
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How much does the TSA HazMat endorsement cost?",
      answer:
        "$88.25 for new and renewing applicants, or $41 with a qualifying TWIC. Some states issue the endorsement to valid TWIC holders with no threat assessment fee, and state fees are always separate.",
    },
    {
      question: "Can I get a HazMat endorsement free with a TWIC?",
      answer:
        "The TSA fee can be waived in 16 participating states, listed in the table above, once the state verifies your valid TWIC and notifies TSA. The endorsement cannot expire later than the TWIC.",
    },
    {
      question: "Which states accept TWIC for the $41 HME rate?",
      answer:
        "With at least one year left on the TWIC: Arizona, California, Delaware, District of Columbia, Hawaii, Missouri, North Carolina, Nebraska, New Mexico, Nevada, Oregon, South Dakota, Utah, Virginia, Washington, West Virginia and Wyoming. With at least four years left: Alabama, Colorado, Kansas, Minnesota, Montana, North Dakota, New Jersey, Ohio, Oklahoma and Vermont.",
    },
    {
      question: "How long does the TSA HazMat background check take?",
      answer:
        "TSA aims to answer within 60 days of enrollment, so give yourself at least that long before you need the endorsement.",
    },
    {
      question: "How long is the HazMat threat assessment valid?",
      answer: "Five years. Renewal generally needs new fingerprints, and some states review more often.",
    },
    {
      question: "Will TSA send me an approval letter?",
      answer:
        "No. TSA tells your state licensing agency, and your state shows the result when it issues your CDL.",
    },
    {
      question: "Can I get a HazMat endorsement with a criminal record?",
      answer:
        "It depends on the offense and how long ago it was. Check TSA's disqualifying offenses page before you pay, because the fee is non-refundable.",
    },
  ],
  bottomLine:
    "Budget $88.25 (or $41 with a qualifying TWIC), enroll at least 60 days ahead, and check first whether your state is one of the eight that handle enrollment themselves. Sources: [TSA HazMat endorsement](https://www.tsa.gov/for-industry/hazmat-endorsement) and [TSA disqualifying offenses](https://www.tsa.gov/Disqualifying-Offenses-Factors), checked " +
    CHECKED +
    ".",
};
