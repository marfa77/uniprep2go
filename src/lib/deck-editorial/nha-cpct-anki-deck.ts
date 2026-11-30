import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const nhaCpctDeckEditorial: DeckEditorialBundle = {
  slug: "nha-cpct-anki-deck",
  mockSlug: "nha-cpct-readiness-check",
  sections: [
    {
      heading: "What the CPCT/A cards are built for",
      paragraphs: [
        "The National Healthcareer Association (NHA) test plan for the Certified Patient Care Technician/Assistant (CPCT/A) exam names five domains: patient care, compliance, safety and professional responsibility, infection control, phlebotomy, and EKG. The exam has 100 scored items plus 20 pretest items in two hours, and patient care is the largest domain.",
        "Each card covers one small, testable idea from those domains, such as the step that comes before a procedure, an infection control rule, or what a basic EKG tracing shows. Cards that ask for the next step or the reason behind a rule give you practice at recalling the answer rather than just recognising it. Keep a separate small set for the phlebotomy and EKG material, because those two domains are smaller and can be reviewed in a short daily session alongside the larger ones.",
      ],
    },
    {
      heading: "Studying for the CPCT/A with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [CPCT/A practice test](/mock-exams/nha-cpct-readiness-check) to find your weakest domain. Add a few new cards a day, begin with patient care, and review daily so that older cards return just before you would forget them. When you miss a practice question, write a new card for the fact behind it, and delete cards that you answer easily every time so that your daily review stays short.",
        "NHA says unscored pretest questions are mixed in and you cannot tell which they are, so review every card as if it counts. In the final week, stop adding cards and practise at the real pace of about a minute per question. The Anki deck is a supplementary study aid, and UniPrep2Go is not affiliated with NHA.",
      ],
    },
  ],
  sources: [
    { label: "NHA — CPCT/A test plan (PDF)", url: "https://info.nhanow.com/hubfs/Test%20Plans/nha-2018-cpct-test-plan-1.pdf", checked: CHECKED },
    { label: "NHA — Candidate Handbook (PDF)", url: "https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf", checked: CHECKED },
  ],
};
