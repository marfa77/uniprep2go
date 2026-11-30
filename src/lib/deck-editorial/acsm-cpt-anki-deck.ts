import type { DeckEditorialBundle } from "./types";

const CHECKED = "29 Nov 2026";

export const acsmCptDeckEditorial: DeckEditorialBundle = {
  slug: "acsm-cpt-anki-deck",
  mockSlug: "acsm-cpt-readiness-check",
  sections: [
    {
      heading: "What the ACSM CPT cards are built for",
      paragraphs: [
        "The ACSM Certified Personal Trainer outline groups the work into four performance domains: initial client consultation and assessment, exercise programming and implementation, exercise leadership and client education, and legal and professional responsibilities. Programming carries the most weight, so the cards lean on the ideas you need to apply there.",
        "Flashcards suit this material because the exam asks you to recall a rule and then use it on a client. A card can put a client scenario or a term on the front, and the reason and the right decision on the back. That trains the retrieval you need across every domain, from the assessment you choose to the way you explain a plan to the client. ACSM says each domain is divided into job tasks, so a good card ties one idea to one task: why you would pick a particular assessment, how you would adjust a programme after it, or what you must tell a client before a session starts.",
      ],
    },
    {
      heading: "Studying for the ACSM CPT with spaced repetition",
      paragraphs: [
        "**Plan:** take the free start of the [ACSM CPT practice test](/mock-exams/acsm-cpt-readiness-check) to see which domain needs work. Add a small batch of new cards each day, begin with assessment and programming, and review every day so older cards keep coming back before you forget them. Keep the cards short: one question, one answer, and one reason, so that you can clear a review session quickly.",
        "Write your own card whenever you miss a practice question, quoting the rule that decides the answer. In the last week, stop adding cards and rehearse at the pace of the real exam, a little over a minute per item. The Anki deck is a supplementary study aid, not official ACSM material, and UniPrep2Go is not affiliated with ACSM.",
      ],
    },
  ],
  sources: [
    { label: "ACSM — Certified Personal Trainer", url: "https://acsm.org/certification/get-certified/personal-trainer/", checked: CHECKED },
    {
      label: "ACSM — Certified Personal Trainer exam content outline (PDF)",
      url: "https://acsm.org/wp-content/uploads/2024/12/ACSM-Certified-Personal-Trainer-Exam-Content-Outline.pdf",
      checked: CHECKED,
    },
  ],
};
