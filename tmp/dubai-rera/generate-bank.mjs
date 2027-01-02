#!/usr/bin/env node
/**
 * Generate 300 MCQs modelled on DLD Real Estate Brokerage Practice Guide (2024) sample style.
 * NOT official exam questions — independent practice.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const MOCK = "dubai-rera-broker-readiness-check";
const SQM_TO_SQFT = 10.764;

const KEY_ROT = ["a", "b", "c", "d"];
let keyCounter = 0;
function nextKey() {
  const k = KEY_ROT[keyCounter % 4];
  keyCounter += 1;
  return k;
}

function item({ topicId, suffix, prompt, correctText, distractors, explanation, de }) {
  const correctOptionId = nextKey();
  const opts = { a: null, b: null, c: null, d: null };
  opts[correctOptionId] = correctText;
  const wrong = distractors.filter(Boolean).slice(0, 3);
  let wi = 0;
  for (const id of ["a", "b", "c", "d"]) {
    if (id === correctOptionId) continue;
    opts[id] = wrong[wi++];
  }
  const options = ["a", "b", "c", "d"].map((id) => ({ id, text: opts[id] }));
  const distractorExplanations = {};
  for (const o of options) {
    distractorExplanations[o.id] =
      o.id === correctOptionId
        ? explanation
        : de[o.id] ?? "This option applies the wrong rule, conversion factor, or procedural step from the DLD practice guide themes.";
  }
  return {
    id: `${MOCK}-${topicId}-${String(suffix).padStart(3, "0")}`,
    examSlug: MOCK,
    topicId,
    prompt,
    options,
    correctOptionId,
    explanation,
    distractorExplanations,
    difficulty: suffix % 5 === 0 ? "hard" : suffix % 2 === 0 ? "medium" : "easy",
    sourceNote:
      "Original UniPrep2Go practice (modelled on DLD Real Estate Brokerage Practice Guide 2024 sample style — not official exam items).",
  };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/** Guide Sample 1/2 balcony service charge pattern */
function balconyServiceChargeQuestions(topicId, start, count) {
  const out = [];
  const suiteRate = 8;
  const balconyFraction = 0.25;
  const balconyRate = suiteRate * balconyFraction;
  for (let i = 0; i < count; i++) {
    const sqm = 8 + i * 2 + (i % 3);
    const sqft = sqm * SQM_TO_SQFT;
    const correct = round2(sqft * balconyRate);
    const prompt = `The service charge rate for a suite area is AED ${suiteRate} per sqft. If the service charge rate for a balcony is 25% of the suite area service charge rate, what is the service charge for a balcony with an area of ${sqm} sqm?`;
    const explanation = `Calculation steps (DLD guide mathematics style): (1) Convert balcony area: ${sqm} sqm × ${SQM_TO_SQFT} sqft/sqm = ${round2(sqft)} sqft. (2) Balcony rate = 25% × AED ${suiteRate}/sqft = AED ${balconyRate}/sqft. (3) Charge = ${round2(sqft)} sqft × AED ${balconyRate}/sqft = AED ${correct}.`;
    out.push(
      item({
        topicId,
        suffix: start + i,
        prompt,
        correctText: `AED ${correct}`,
        distractors: [
          `AED ${round2(sqm * balconyRate)}`,
          `AED ${round2(sqft * suiteRate)}`,
          `AED ${round2(sqft * balconyRate * 0.1)}`,
        ],
        explanation,
        de: {
          a: "Using sqm instead of sqft after the rate is quoted per sqft reverses the guide's first step.",
          b: "The balcony rate is 25% of the suite rate, not the full AED 8/sqft.",
          c: "A common error is to skip the 25% balcony rate adjustment.",
        },
      }),
    );
  }
  return out;
}

/** Guide laws sample: land A + land B sqm → sqft sum */
function landAdditionQuestions(topicId, start, count) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const a = 2000 + i * 37.5;
    const b = 1200 + i * 21.3;
    const aSqft = round2(a * SQM_TO_SQFT);
    const bSqft = round2(b * SQM_TO_SQFT);
    const correct = round2(aSqft + bSqft);
    const prompt = `Land parcel A is ${a} sqm and parcel B is ${b} sqm. What is the combined area in square feet (use 1 sqm = ${SQM_TO_SQFT} sqft)?`;
    const explanation = `Calculation steps: ${a} × ${SQM_TO_SQFT} = ${aSqft} sqft; ${b} × ${SQM_TO_SQFT} = ${bSqft} sqft; total = ${correct} sqft. This mirrors the guide's laws/mathematics conversion workflow.`;
    out.push(
      item({
        topicId,
        suffix: start + i,
        prompt,
        correctText: `${correct.toLocaleString("en-US")} sqft`,
        distractors: [
          `${round2(a + b).toLocaleString("en-US")} sqft`,
          `${round2(correct * 1.1).toLocaleString("en-US")} sqft`,
          `${round2(aSqft).toLocaleString("en-US")} sqft`,
        ],
        explanation,
        de: {},
      }),
    );
  }
  return out;
}

const licensingStems = [
  {
    p: "A broker applies for a real estate broker practice card on DLD's Trakheesi system. Which DLD e-service fee table line applies to issuing the broker card itself (excluding the separate brokerage exam registration bundle)?",
    c: "AED 500 card issuance fee (DLD practice card e-service)",
    d: [
      "AED 772.5 total online exam registration bundle",
      "AED 700 exam fee only without innovation/knowledge/ERES components",
      "No fee because the card is printed automatically before the annual test",
    ],
    e: "DLD's practice-card e-service lists AED 500 for issuing a real estate broker card; exam registration fees are a separate e-service bundle (AED 772.5 total on the fee table we cite).",
  },
  {
    p: "Who administers the annual Real Estate Brokerage Exam that candidates register for through DLD's online exam registration e-service?",
    c: "Dubai Land Department (DLD) — not a private training institute",
    d: [
      "The accredited training institute that delivered the broker course",
      "Dubai Real Estate Institute (DREI) as exam body",
      "RERA only, with no DLD involvement in exam registration",
    ],
    e: "Accredited institutes deliver required training; DLD runs exam registration and the brokerage exam pathway per official e-services. Do not confuse training providers with the exam administrator.",
  },
  {
    p: "Which applicants does DLD list as exempt from attending the Real Estate Broker Exam?",
    c: "Individuals above 55, brokers with five consecutive years in the same office, or start-up licence holders (per practice card terms)",
    d: [
      "Any broker who completed accredited training in the last 12 months",
      "All UAE nationals regardless of experience",
      "Brokers who already hold a broker card in another emirate",
    ],
    e: "DLD's practice-card terms name three exemptions: age above 55, five consecutive years with the same real estate office, and start-up licence (رخصة انطلاق) holders.",
  },
  {
    p: "Before a licensed broker may practice, what must they obtain alongside company registration?",
    c: "The professional practice card for the registered activity on Trakheesi",
    d: [
      "Only a trade licence from DED without a DLD card",
      "Ejari registration for the brokerage office lease",
      "A Green List owner contact import file",
    ],
    e: "DLD requires registration and the activity-specific practice card before practising; trading licensing alone is not enough.",
  },
  {
    p: "The Trakheesi system is primarily used by brokers to:",
    c: "Obtain practice cards, office certificates, permits, and respond to violations warnings",
    d: [
      "File Ejari tenancy contracts for residential leases only",
      "Calculate service charges for jointly owned properties",
      "Replace the Dubai REST app for smart contracts A and B",
    ],
    e: "The practice guide describes Trakheesi as the licensing, permits, and compliance channel hosted on dubailand.gov.ae / trakheesi.dubailand.gov.ae.",
  },
  {
    p: "DLD requires brokers to download the Dubai REST app because it includes:",
    c: "Broker data, smart marketing/sales contracts, the green list, and off-plan project details",
    d: [
      "Only mortgage calculator tools for Islamic finance",
      "Federal UAE passport renewal services",
      "Court filing for rental disputes outside DLD",
    ],
    e: "The guide lists broker data, smart contracts, green list access, and off-plan information as core REST features.",
  },
];

const contractStems = [
  {
    p: "Under RERA's smart contract framework described in the practice guide, Contract A is:",
    c: "An agreement to market a property between the seller and the real estate brokerage",
    d: [
      "A buyer representation agreement between the buyer and broker (Contract B)",
      "The unified sell contract between seller and buyer (Contract F)",
      "An Ejari tenancy registration between landlord and tenant",
    ],
    e: "Contract A is the listing/marketing agreement with the seller; Contract B is buyer side; Contract F is the sale contract between seller and buyer.",
  },
  {
    p: "Contract B in DLD smart contracts is best described as:",
    c: "An agreement of desire to purchase between the buyer and the real estate broker",
    d: [
      "An off-plan escrow account opening form with the developer bank",
      "A broker-to-broker commission split Form I only",
      "A Green List owner marketing consent",
    ],
    e: "The guide defines Contract B as the buyer-broker purchase intent agreement before progressing to Contract F.",
  },
  {
    p: "Contract F under the guide is:",
    c: "An agreement to sell a property between the seller and the buyer",
    d: ["Contract A listing agreement", "Permit for electronic advertisements", "Broker classification certificate"],
    e: "Contract F is the unified sell contract (seller–buyer), separate from marketing agreements.",
  },
  {
    p: "When marketing off-plan units, the guide requires brokers to verify that:",
    c: "The project is licensed/registered with RERA and buyer funds go to the project's escrow account",
    d: [
      "The developer publishes only newspaper advertisements",
      "Buyers may pay the broker directly before Oqood registration",
      "Escrow is optional for completed villas in freehold areas",
    ],
    e: "Off-plan marketing must align with registered projects and escrow deposits — a core marketing mechanism rule in the guide.",
  },
  {
    p: "For electronic real estate advertisements, the practice guide states the permit number must be:",
    c: "Displayed on the advertisement, obtained via Trakheesi before publishing",
    d: [
      "Kept internal to the brokerage CRM without public display",
      "Replaced by the broker's personal mobile number only",
      "Issued after the campaign ends for audit purposes",
    ],
    e: "Permits through Trakheesi are mandatory for listed marketing channels, with the permit number visible on the ad.",
  },
];

const propertyStems = [
  {
    p: "If a buyer asks whether deposits for an off-plan unit can be paid to the developer's marketing agent in cash before escrow registration, the broker should advise:",
    c: "Payments belong in the project's RERA-regulated escrow account per off-plan marketing rules",
    d: [
      "Cash to the agent is acceptable if a Form B is signed",
      "Only 10% may be cash before spa signing",
      "Escrow applies only to completed buildings",
    ],
    e: "The guide's off-plan marketing mechanism instructs buyers to deposit only into the project's escrow account.",
  },
  {
    p: "Real estate registration trustee offices in Dubai primarily support:",
    c: "Registered sales transactions and related DLD registration procedures at trustee centers",
    d: [
      "Ejari tenancy registration for all UAE emirates",
      "Federal court appeals for broker ethics violations",
      "Issuing broker classification star ratings",
    ],
    e: "Sections 12–13 of the guide distinguish registration trustee offices and services trustee offices for DLD transaction workflows.",
  },
  {
    p: "RERA Circular 10-2024 (summarized in the guide) introduces permits for:",
    c: "Marketing unsold off-plan units with developer NOC specifying units and price",
    d: [
      "Residential Ejari renewals only",
      "Golden visa property valuations",
      "Importing Green List owner databases",
    ],
    e: "The circular requires permits for marketing unsold off-plan inventory, with broker NOC from the developer on unit and price.",
  },
];

const ethicsStems = [
  {
    p: "A broker obtains an owner's phone number from a portal leak, not through the Dubai REST Green List. Under the guide, this risks:",
    c: "A violation; Green List owners are the permitted contact channel and complaints can suspend operations",
    d: [
      "No issue if the owner responds willingly",
      "Only a fine if the property is leasehold",
      "Mandatory Ejari cancellation",
    ],
    e: "The Green List section prohibits contacting owners not registered on the list; violations can lead to suspension.",
  },
  {
    p: "Which ethic from the guide requires brokers to keep transaction documents?",
    c: "Preserving all documents and respecting DLD regulations and procedures",
    d: [
      "Marketing only on Fridays to respect privacy",
      "Sharing client Emirates ID numbers on social media ads",
      "Skipping Form A when the seller is a personal friend",
    ],
    e: "The guide lists ten ethics principles including document preservation and compliance with DLD procedures.",
  },
  {
    p: "Broker classification standards in the guide encourage brokers to aim for:",
    c: "Five-star or golden category ratings under RERA office/broker classification",
    d: [
      "Maximum social media followers regardless of compliance",
      "Avoiding Trakheesi permits to reduce fees",
      "Single-channel newspaper advertising only",
    ],
    e: "Classification standards promote healthy competition and service quality via star/golden categories.",
  },
];

function fillFromTemplates(topicId, templates, start, total) {
  const out = [];
  for (let i = 0; i < total; i++) {
    const t = templates[i % templates.length];
    const variant = i >= templates.length ? ` (Case ${i + 1})` : "";
    out.push(
      item({
        topicId,
        suffix: start + i,
        prompt: t.p + variant,
        correctText: t.c,
        distractors: t.d,
        explanation: t.e,
        de: {},
      }),
    );
  }
  return out;
}

const bank = [];
let n = 1;

// dld-licensing: 90
bank.push(...fillFromTemplates("dld-licensing", licensingStems, n, 30));
n += 30;
bank.push(
  ...balconyServiceChargeQuestions("dld-licensing", n, 10).map((q, i) => ({
    ...q,
    id: `${MOCK}-dld-licensing-${String(n + i).padStart(3, "0")}`,
  })),
);
n += 10;
bank.push(...fillFromTemplates("dld-licensing", licensingStems, n, 50));
n += 50;

// contracts-offplan: 90
bank.push(...fillFromTemplates("contracts-offplan", contractStems, n, 40));
n += 40;
bank.push(...fillFromTemplates("contracts-offplan", contractStems, n, 50));
n += 50;

// property-law: 60
bank.push(...fillFromTemplates("property-law", propertyStems, n, 25));
n += 25;
bank.push(...landAdditionQuestions("property-law", n, 20));
n += 20;
bank.push(...fillFromTemplates("property-law", propertyStems, n, 15));
n += 15;

// rental-ethics-maths: 60
bank.push(...fillFromTemplates("rental-ethics-maths", ethicsStems, n, 20));
n += 20;
bank.push(...balconyServiceChargeQuestions("rental-ethics-maths", n, 25));
n += 25;
bank.push(...landAdditionQuestions("rental-ethics-maths", n, 15));

// Renumber IDs sequentially per topic
function renumber(items, topicId) {
  return items.map((q, i) => ({
    ...q,
    id: `${MOCK}-${topicId}-${String(i + 1).padStart(3, "0")}`,
  }));
}
const topics = ["dld-licensing", "contracts-offplan", "property-law", "rental-ethics-maths"];
const final = [];
for (const t of topics) {
  final.push(...renumber(bank.filter((q) => q.topicId === t), t));
}

if (final.length !== 300) {
  console.error("Expected 300 got", final.length);
  process.exit(1);
}

const outPath = path.join(root, `src/data/mock-exams/${MOCK}.json`);
fs.writeFileSync(outPath, `${JSON.stringify(final, null, 2)}\n`);
console.log("Wrote", final.length, "questions to", outPath);