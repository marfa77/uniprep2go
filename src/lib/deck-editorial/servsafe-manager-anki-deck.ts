import type { DeckEditorialBundle } from "./types";

const CHECKED = "23 Nov 2026";

export const servsafeDeckEditorial: DeckEditorialBundle = {
  slug: "servsafe-manager-anki-deck",
  mockSlug: "servsafe-manager-mock",
  sections: [
    {
      heading: "What you need to remember for ServSafe Manager",
      paragraphs: [
        "The ServSafe Manager exam scores 80 of its 90 questions, and you need 70% to pass. That is 56 correct.",
        "Many questions turn on an exact number or on the order of steps. You can understand food safety well and still blank on a temperature, so these are worth learning by heart. Our flashcards cover them in five groups:",
      ],
      bullets: [
        "**Time and temperature:** minimum internal cooking temperatures, limits for hot and cold holding, and the cooling steps.",
        "**Foodborne illness:** the major pathogens with their sources and symptoms, and when a food handler must be excluded or restricted.",
        "**Contamination and hygiene:** how to wash hands, the rules for gloves and allergen cross-contact.",
        "**Receiving, storage, cleaning and sanitizing:** the storage order in the cooler, and how cleaning differs from sanitizing.",
        "**HACCP and manager duties:** the seven principles in order, and corrective actions.",
      ],
    },
    {
      heading: "How to fit the review into a working week",
      paragraphs: [
        "Food safety numbers stay with you better after short daily reviews than after one long night of cramming. Ten to fifteen minutes on a break or before a shift is enough for the flashcards.",
        "Begin with the free questions in the [ServSafe Manager practice test](/mock-exams/servsafe-manager-mock) to find your weakest area. Then add 15–20 new cards a day, starting there. If you make your own cards, put the food on the front and the temperature with its unit on the back, one fact per card. That keeps cooking and holding temperatures from blurring together.",
        "For HACCP, learn the seven principles as one ordered list and also one at a time. A question may ask for the sequence, or describe something in a kitchen and ask which step it is.",
        "Two days before the exam, stop adding new cards and only review the ones you have. The practice test page explains the exam format, passing score, retake limits and proctoring rules. If you would like a reading plan too, see the [ServSafe Manager study guide](/blog/servsafe-manager-exam-study-guide-2026).",
      ],
    },
  ],
  sources: [
    { label: "ServSafe — Manager FAQs", url: "https://www.servsafe.com/ServSafe-Manager/FAQs", checked: CHECKED },
  ],
};
