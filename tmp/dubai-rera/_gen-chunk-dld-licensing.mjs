#!/usr/bin/env node
import fs from "node:fs";

const SRC =
  "Original UniPrep2Go local bank (Dubai RERA broker pathway).";
const EXAM = "dubai-rera-broker-readiness-check";
const TOPIC = "dld-licensing";

/** @type {string[]} */
const correctCycle = [
  ...Array(19).fill("a"),
  ...Array(19).fill("b"),
  ...Array(19).fill("c"),
  ...Array(18).fill("d"),
];

const defs = [
  {
    prompt:
      "A candidate completes broker training at a DLD-accredited institute and wants to sit the profession assessment. Which Dubai government body actually conducts the Real Estate Brokerage Exam?",
    options: [
      { id: "a", text: "Dubai Land Department (DLD)" },
      { id: "b", text: "Dubai Real Estate Institute (DREI) as exam authority" },
      { id: "c", text: "Dubai Courts' civil division" },
      { id: "d", text: "Federal Ministry of Economy licensing desk" },
    ],
    correct: "a",
    explanation:
      "DLD runs the Real Estate Brokerage Exam. Accredited institutes deliver required training, but they do not administer the official exam on behalf of the regulator.",
    distractors: {
      b: "DREI and other accredited centers provide training; claiming DREI runs the exam misstates who holds the regulatory exam function.",
      c: "Courts resolve disputes; they do not license brokers or operate the annual brokerage exam.",
      d: "UAE federal economy roles do not replace DLD's Dubai-specific brokerage exam and card process.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "An office manager tells a new hire that finishing DREI coursework automatically counts as passing the broker profession test. What is the accurate distinction?",
    options: [
      { id: "a", text: "Institute completion and DLD exam pass are separate steps in the pathway" },
      { id: "b", text: "Any accredited certificate replaces the annual test entirely" },
      { id: "c", text: "Only DREI staff may grade the official exam" },
      { id: "d", text: "Training institutes issue the practice card after class" },
    ],
    correct: "a",
    explanation:
      "Training through a DLD-accredited institute is required preparation, but passing DLD's Real Estate Brokerage Exam remains a distinct regulatory requirement before practice.",
    distractors: {
      b: "Accredited training does not substitute for passing DLD's brokerage exam unless a published exemption applies.",
      c: "DREI does not administer the official exam; DLD does.",
      d: "The real estate activity practice card is issued through DLD's Trakheesi e-service after exam and other requirements.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "When booking online exam registration on dubailand.gov.ae, the fee table shows AED 700 plus several smaller lines. What total should the candidate expect before confirming payment?",
    options: [
      { id: "a", text: "AED 700 flat with no add-ons" },
      { id: "b", text: "AED 772.5 including innovation, knowledge, ERES, and VAT" },
      { id: "c", text: "AED 500 matching the broker card only" },
      { id: "d", text: "AED 1,000 as a single bundled licence payment" },
    ],
    correct: "b",
    explanation:
      "Verified e-service structure: AED 700 exam fee plus AED 10 innovation, AED 10 knowledge, AED 50 ERES/exam licence fee, and AED 2.5 VAT, totalling AED 772.5—confirm on the live table at booking.",
    distractors: {
      a: "The published breakdown includes innovation, knowledge, ERES, and VAT beyond the AED 700 exam line.",
      c: "AED 500 is the broker practice card issue fee on a different e-service, not the full exam registration total.",
      d: "No single AED 1,000 bundle is the verified exam registration total on the DLD fee table cited.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A broker asks which component of the AED 772.5 exam registration is specifically labelled as the ERES or exam licence fee on DLD's fee table.",
    options: [
      { id: "a", text: "AED 2.5" },
      { id: "b", text: "AED 10 innovation fee" },
      { id: "c", text: "AED 50 plus VAT on that line" },
      { id: "d", text: "AED 700 core exam charge" },
    ],
    correct: "c",
    explanation:
      "The ERES/exam licence portion is AED 50 on the registration fee structure, with VAT applied as shown on the live e-service total reaching AED 772.5.",
    distractors: {
      a: "AED 2.5 is the VAT component in the verified total, not the ERES licence line itself.",
      b: "The innovation fee is AED 10 and is a separate line from the ERES exam licence fee.",
      d: "AED 700 is the main exam fee, not the ERES/exam licence fee.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "After passing the annual test, a broker applies for the real estate activity practice card on DLD's issuing e-service. What issue fee appears on that page's fee table?",
    options: [
      { id: "a", text: "AED 772.5" },
      { id: "b", text: "AED 500" },
      { id: "c", text: "AED 700 with no card surcharge" },
      { id: "d", text: "AED 100 administrative stamp only" },
    ],
    correct: "b",
    explanation:
      "The request for issuing a real estate activity practice card lists a broker card issue fee of AED 500 on DLD's official e-service fee table.",
    distractors: {
      a: "AED 772.5 is the verified online exam registration total, not the practice card issue fee.",
      c: "AED 700 relates to exam components on the card page context, but the stated card issue fee is AED 500.",
      d: "The official page specifies AED 500 for card issue, not a nominal AED 100 stamp.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Which channel must brokers use to register and obtain the practice card before conducting regulated brokerage activity in Dubai?",
    options: [
      { id: "a", text: "Informal office ID from the developer only" },
      { id: "b", text: "DLD website through Trakheesi" },
      { id: "c", text: "Private WhatsApp approval from RERA" },
      { id: "d", text: "Ejari tenant registration portal" },
    ],
    correct: "b",
    explanation:
      "Official terms require registering and obtaining the practice card through DLD channels, prominently the DLD website (Trakheesi), before practicing the mediation/broker profession.",
    distractors: {
      a: "Developer or office IDs do not replace the DLD-issued practice card.",
      c: "RERA regulation is exercised through DLD systems; informal messaging is not a licensing channel.",
      d: "Ejari governs tenancy registration, not broker practice card issuance.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A 58-year-old applicant asks whether they must sit the Real Estate Broker Exam like a first-time broker. What do DLD practice card terms allow?",
    options: [
      { id: "a", text: "Exemption for individuals above 55" },
      { id: "b", text: "Exemption only if holding a foreign licence" },
      { id: "c", text: "No exemptions; everyone retests yearly" },
      { id: "d", text: "Exemption after any six months in sales" },
    ],
    correct: "a",
    explanation:
      "Published exemptions from the Real Estate Broker Exam include individuals above 55, alongside other defined categories on the practice card e-service terms.",
    distractors: {
      b: "Foreign licence recognition is not listed among the three named exam exemptions on the verified page terms.",
      c: "The page explicitly lists exemptions; it does not require every applicant without exception.",
      d: "Six months of sales experience is not one of the stated exemption grounds.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A broker has worked five consecutive years in the same real estate office and applies for card renewal. Under published terms, how may this affect the brokerage exam requirement?",
    options: [
      { id: "a", text: "Exempt if the five years are consecutive in the same office" },
      { id: "b", text: "Exempt only after ten years across any offices" },
      { id: "c", text: "Must retake regardless of tenure" },
      { id: "d", text: "Exempt only for company owners, not agents" },
    ],
    correct: "a",
    explanation:
      "One published exemption covers brokers with five consecutive years in the same real estate office, as stated on the practice card e-service terms.",
    distractors: {
      b: "The verified rule references five consecutive years in the same office, not ten years across different offices.",
      c: "The terms expressly allow this tenure-based exemption where conditions are met.",
      d: "The exemption is framed for qualifying brokers in the same office, not limited solely to owners.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "An entrepreneur holds a start-up licence (رخصة انطلاق) and seeks a broker practice card. How do official terms treat the Real Estate Broker Exam?",
    options: [
      { id: "a", text: "Start-up licence holders are a listed exemption category" },
      { id: "b", text: "Start-up licence doubles the exam fee instead" },
      { id: "c", text: "Start-up licence holders may never obtain a card" },
      { id: "d", text: "Start-up licence replaces Trakheesi registration" },
    ],
    correct: "a",
    explanation:
      "Practice card page terms list start-up licence holders among exemptions from the Real Estate Broker Exam, alongside age and same-office tenure rules.",
    distractors: {
      b: "Fee doubling for start-up licence holders is not stated in the verified exemption terms.",
      c: "The category is an exam exemption, not a bar to obtaining a practice card.",
      d: "Trakheesi/DLD registration remains the channel; start-up status does not replace card registration.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "HR asks what document from Dubai Police is commonly required in the broker practice card application per DLD terms.",
    options: [
      { id: "a", text: "Traffic fine clearance only" },
      { id: "b", text: "Good conduct certificate" },
      { id: "c", text: "Residence visa copy without police input" },
      { id: "d", text: "Employer NOC from another emirate only" },
    ],
    correct: "b",
    explanation:
      "DLD practice card terms include a Dubai Police good conduct certificate among requirements tied to issuing the real estate activity practice card.",
    distractors: {
      a: "Traffic clearance alone is not the specified good conduct requirement in the verified card terms.",
      c: "Visa copies may support identity, but the terms specifically name a good conduct certificate.",
      d: "An employer NOC from another emirate is not the stated Dubai Police good conduct requirement.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A newly licensed broker wants to show listings on portals immediately after training ends but before any DLD steps. What must happen first under official terms?",
    options: [
      { id: "a", text: "Pass the annual test and obtain the registered practice card" },
      { id: "b", text: "Post listings freely for 90 days without a card" },
      { id: "c", text: "Register only with the property owner verbally" },
      { id: "d", text: "Complete training and skip exam if sponsored" },
    ],
    correct: "a",
    explanation:
      "Terms tie lawful practice to passing the annual test and registering to obtain the practice card before exercising the mediation/broker profession.",
    distractors: {
      b: "No grace period for unlicensed practice appears in the verified card terms.",
      c: "Owner permission does not satisfy DLD registration and card requirements.",
      d: "Sponsorship does not remove the exam and card requirements except where a published exemption applies.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "In Dubai's institutional structure, how is RERA positioned relative to the Dubai Land Department for brokerage regulation?",
    options: [
      { id: "a", text: "Independent federal regulator separate from DLD" },
      { id: "b", text: "Real-estate regulatory arm operating under DLD" },
      { id: "c", text: "Private trade association with no government role" },
      { id: "d", text: "Branch of Dubai Municipality building department" },
    ],
    correct: "b",
    explanation:
      "RERA functions as the real-estate regulatory arm under the Dubai Land Department; licensing and brokerage oversight are DLD/RERA responsibilities.",
    distractors: {
      a: "RERA is not framed as a separate federal body outside DLD in Dubai's structure.",
      c: "RERA is a government regulatory function, not a private association.",
      d: "Municipality building codes are distinct from DLD/RERA brokerage licensing.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A candidate confuses Trakheesi with Ejari. Which statement best describes Trakheesi in the broker pathway?",
    options: [
      { id: "a", text: "Tenancy contract registration system for all UAE" },
      { id: "b", text: "DLD online platform channel tied to licensing and practice cards" },
      { id: "c", text: "Off-plan escrow bank account product" },
      { id: "d", text: "Court filing system for eviction cases" },
    ],
    correct: "b",
    explanation:
      "Brokers obtain and manage licensing-related services through DLD's website (Trakheesi), including practice card processes described on official e-services.",
    distractors: {
      a: "Ejari is associated with tenancy registration, not the primary broker card channel named Trakheesi.",
      c: "Escrow accounts relate to off-plan law frameworks, not the Trakheesi licensing portal role.",
      d: "Eviction filings use legal channels, not Trakheesi as described for broker registration.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "An agent mentions their Broker Registration Number (BRN) in a listing compliance review. What is the BRN's practical role in the DLD ecosystem?",
    options: [
      { id: "a", text: "Identifier tying an individual broker to regulated registration records" },
      { id: "b", text: "Random marketing code with no regulatory meaning" },
      { id: "c", text: "International MLS password" },
      { id: "d", text: "Ejari contract hash for tenants" },
    ],
    correct: "a",
    explanation:
      "BRN identifies the registered broker within DLD/RERA oversight, supporting traceability of who is authorised to practice alongside the practice card framework.",
    distractors: {
      b: "BRN is a regulatory identifier used in Dubai brokerage compliance, not a decorative code.",
      c: "MLS access credentials are unrelated to the BRN's governmental registration purpose.",
      d: "Ejari contracts use tenancy registration references, not the broker's BRN as a tenant hash.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A brokerage advertises its Office Registration Number (ORN). Why do listing audits expect a valid ORN alongside agent BRNs?",
    options: [
      { id: "a", text: "ORN registers the operating real estate office with the regulator" },
      { id: "b", text: "ORN proves the building's construction permit" },
      { id: "c", text: "ORN replaces each agent's individual exam" },
      { id: "d", text: "ORN is only for holiday-home short-term permits" },
    ],
    correct: "a",
    explanation:
      "ORN identifies the licensed real estate office in the DLD/RERA framework, complementing individual broker registration and practice card requirements.",
    distractors: {
      b: "Construction permits are municipal/developer matters, not the office brokerage ORN.",
      c: "Office registration does not exempt individual brokers from personal exam and card rules.",
      d: "Short-term rental permits are a different regulatory track from core brokerage ORN.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Compliance asks whether the annual test is a one-time hurdle for career brokers. What do practice card terms emphasise?",
    options: [
      { id: "a", text: "Passing the annual test is required to practice the profession" },
      { id: "b", text: "Test once at age 21 then never again" },
      { id: "c", text: "Only interns sit any test" },
      { id: "d", text: "Test applies to developers only, not brokers" },
    ],
    correct: "a",
    explanation:
      "Applicants must have passed the annual test to practice the mediation/broker profession, reflecting ongoing qualification linked to the practice card terms.",
    distractors: {
      b: "The framework is described as an annual test requirement, not a single lifetime event at a fixed age.",
      c: "The requirement applies to practicing brokers, not solely interns.",
      d: "The brokerage exam targets the mediation/broker profession, not developer licensing alone.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Finance reconciles exam spend for three new hires registering the same week on DLD exam e-service. Assuming the live fee table matches verified breakdown, what per-person exam registration total?",
    options: [
      { id: "a", text: "AED 772.5 each" },
      { id: "b", text: "AED 500 each" },
      { id: "c", text: "AED 700 VAT-inclusive flat" },
      { id: "d", text: "AED 20 combined knowledge and innovation only" },
    ],
    correct: "a",
    explanation:
      "Each online exam registration follows the AED 700 exam plus ancillary fees and VAT structure totalling AED 772.5 per booking on the verified fee table.",
    distractors: {
      b: "AED 500 is the practice card issue fee, charged on a separate e-service from exam registration.",
      c: "AED 700 is only the core exam line; the verified total includes additional fees and VAT.",
      d: "AED 20 covers only part of the ancillary lines, not the full registration total.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "On the practice card e-service, exam-related fees mirror registration with AED 700 plus knowledge and innovation. How is ERES charged on that page?",
    options: [
      { id: "a", text: "ERES fee AED 50 plus VAT as shown" },
      { id: "b", text: "No ERES line on card services" },
      { id: "c", text: "ERES folded into AED 500 card fee only" },
      { id: "d", text: "ERES billed yearly at AED 772.5" },
    ],
    correct: "a",
    explanation:
      "The practice card page lists exam component fees including ERES at AED 50 with VAT treatment consistent with the exam registration structure.",
    distractors: {
      b: "Verified facts record an ERES line on the card page, not its absence.",
      c: "AED 500 is the card issue fee; ERES is described separately in the exam fee component.",
      d: "AED 772.5 is the exam registration total context, not an annual ERES subscription figure.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "A broker changing firms after four years in Office A asks about the five-year same-office exam exemption. What is true?",
    options: [
      { id: "a", text: "Four years does not yet meet the five consecutive years threshold" },
      { id: "b", text: "Any four years across two offices qualifies" },
      { id: "c", text: "Exemption triggers automatically on resignation" },
      { id: "d", text: "Exemption requires five years in any UAE emirate office" },
    ],
    correct: "a",
    explanation:
      "The exemption specifies five consecutive years in the same real estate office; four years falls short unless another exemption category applies.",
    distractors: {
      b: "Split tenure across offices does not satisfy the same-office consecutive requirement.",
      c: "Exemptions are defined categories in terms, not automatic on resignation.",
      d: "The stated rule is tied to the same Dubai real estate office, not any emirate aggregated time.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Training marketing claims 'DREI certificate equals DLD broker licence.' What correction aligns with verified institutional facts?",
    options: [
      { id: "a", text: "Accredited training prepares candidates; DLD exam and card complete licensing" },
      { id: "b", text: "DREI issues ORN numbers directly" },
      { id: "c", text: "DREI sets RERA penalty fines" },
      { id: "d", text: "DREI replaces Dubai Police good conduct checks" },
    ],
    correct: "a",
    explanation:
      "Institutes accredited by DLD deliver required training, but DLD's exam pass and practice card via Trakheesi remain the regulatory licensing steps.",
    distractors: {
      b: "ORN registration flows through DLD oversight, not institute-issued ORNs.",
      c: "Penalty enforcement sits with regulators, not training providers as fine-setting authorities.",
      d: "Good conduct remains a Dubai Police certificate requirement in card terms.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A broker registers a listing without displaying a practice card number. Which enforcement theme fits DLD/RERA expectations?",
    options: [
      { id: "a", text: "Practice should follow registering and obtaining the official card" },
      { id: "b", text: "Cards are optional for experienced agents" },
      { id: "c", text: "Only developers need visible registration" },
      { id: "d", text: "Social media ads are exempt from all registration" },
    ],
    correct: "a",
    explanation:
      "Official terms require obtaining the practice card before practicing; public-facing activity should reflect that registered status under DLD/RERA oversight.",
    distractors: {
      b: "Experience does not waive card requirements except published exemptions.",
      c: "Brokers mediating transactions need individual registration, not only developers.",
      d: "Advertising channels still fall under brokerage conduct rules tied to licensing.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Which pair correctly maps a fee to its e-service context under verified facts?",
    options: [
      { id: "a", text: "AED 500 on practice card issuing; AED 772.5 on exam registration" },
      { id: "b", text: "Both AED 500 on exam and card" },
      { id: "c", text: "AED 772.5 only for card; exam is free" },
      { id: "d", text: "AED 700 is card issue; AED 50 is exam total" },
    ],
    correct: "a",
    explanation:
      "Verified tables distinguish exam registration totalling AED 772.5 from the broker practice card issue fee of AED 500 on DLD e-services.",
    distractors: {
      b: "Exam registration total is higher than AED 500 when ancillary fees and VAT are included.",
      c: "Exam registration is paid and itemised; the card carries its own AED 500 issue fee.",
      d: "AED 700 is an exam component, not the card issue fee; AED 50 is not the full exam total.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A 54-year-old broker expects an age exemption next year. What planning note is accurate today?",
    options: [
      { id: "a", text: "Exemption applies above 55, so they remain subject until crossing that age" },
      { id: "b", text: "Exemption applies at 50" },
      { id: "c", text: "Age exemption requires 30 years of service" },
      { id: "d", text: "Age exemption eliminates the good conduct certificate" },
    ],
    correct: "a",
    explanation:
      "Listed exam exemption is for individuals above 55; a 54-year-old must still meet exam requirements until eligible under that category if terms unchanged.",
    distractors: {
      b: "The verified threshold is above 55, not 50.",
      c: "Service years are addressed in a separate same-office exemption, not as an age rule at 30 years.",
      d: "Good conduct remains a card requirement independent of exam exemptions.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Operations maps the broker pathway sequence for onboarding slides. Which order respects verified steps?",
    options: [
      { id: "a", text: "Training at accredited institute → pass DLD brokerage exam → apply for practice card on Trakheesi" },
      { id: "b", text: "Practice card first → train later → exam optional" },
      { id: "c", text: "Exam before any accredited training always illegal" },
      { id: "d", text: "ORN personal number before office exists" },
    ],
    correct: "a",
    explanation:
      "Candidates typically complete DLD-accredited training, pass DLD's Real Estate Brokerage Exam, then obtain the practice card through DLD's Trakheesi e-service.",
    distractors: {
      b: "Terms require passing the annual test before practicing; card-first practice contradicts that sequence.",
      c: "Training is delivered through accredited institutes as part of preparation; exam timing should follow program guidance.",
      d: "ORN pertains to office registration, not a personal number issued before a licensed office exists.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A start-up licence holder also qualifies on age above 55. How should counsel treat the exemptions in official terms?",
    options: [
      { id: "a", text: "Multiple listed categories exist; applicant must meet terms for any applicable exemption" },
      { id: "b", text: "Only one exemption may exist in law" },
      { id: "c", text: "Exemptions stack to waive all fees and police checks" },
      { id: "d", text: "Age exemption removes ORN requirement for the office" },
    ],
    correct: "a",
    explanation:
      "Terms separately list age, same-office tenure, and start-up licence exemptions from the brokerage exam; eligibility depends on satisfying stated criteria.",
    distractors: {
      b: "The page lists several distinct exemption grounds, not a single exclusive category.",
      c: "Exam exemptions do not automatically waive unrelated requirements like good conduct or card fees.",
      d: "ORN office registration remains outside the personal exam exemption scope.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "VAT on exam registration is shown as AED 2.5 in the verified breakdown. What base amounts does that VAT typically relate to on the fee table?",
    options: [
      { id: "a", text: "VAT applies within the published line items composing the total" },
      { id: "b", text: "VAT is always 20% of AED 700 only" },
      { id: "c", text: "VAT is zero for all DLD e-services by policy" },
      { id: "d", text: "VAT is paid only at the practice card stage" },
    ],
    correct: "a",
    explanation:
      "The verified total AED 772.5 includes AED 2.5 VAT alongside enumerated exam, innovation, knowledge, and ERES fees—confirm calculation on the live fee table.",
    distractors: {
      b: "The documented VAT amount is AED 2.5 in the verified structure, not a flat 20% of AED 700.",
      c: "The breakdown explicitly includes VAT, contradicting a zero-VAT assumption.",
      d: "VAT appears in the exam registration total, not exclusively at card issuance.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "An agent says RERA and DLD are unrelated entities competing for brokers. What statement is institutionally correct?",
    options: [
      { id: "a", text: "They function together with RERA under DLD for real estate regulation" },
      { id: "b", text: "Brokers choose either RERA or DLD registration" },
      { id: "c", text: "RERA licenses banks; DLD licenses only villas" },
      { id: "d", text: "DLD is a private franchise brand" },
    ],
    correct: "a",
    explanation:
      "RERA operates as the real-estate regulatory arm under Dubai Land Department; brokerage licensing and exams are part of that unified governmental framework.",
    distractors: {
      b: "Brokers do not elect between separate competing regulators for the same Dubai pathway.",
      c: "Banking oversight is unrelated; DLD/RERA scope covers real estate brokerage regulation broadly.",
      d: "DLD is a government department, not a private franchise.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "For syllabus preparation, DLD's exam registration page links which primary practice document type?",
    options: [
      { id: "a", text: "Real Estate Brokerage Practice Guide" },
      { id: "b", text: "International FSBO marketing manual only" },
      { id: "c", text: "Abu Dhabi broker circular exclusively" },
      { id: "d", text: "Unofficial social media checklist" },
    ],
    correct: "a",
    explanation:
      "Verified facts note DLD links a Real Estate Brokerage Practice Guide from the exam registration page as a primary topic checklist for candidates.",
    distractors: {
      b: "FSBO marketing manuals are not the official DLD-linked practice guide for the brokerage exam.",
      c: "Abu Dhabi circulars do not replace the Dubai DLD-linked brokerage practice guide pointer.",
      d: "Social media checklists lack the official status of the DLD-linked guide.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A candidate budgets innovation and knowledge fees separately from the core exam charge. How much are those two lines in the verified registration breakdown?",
    options: [
      { id: "a", text: "AED 10 innovation and AED 10 knowledge" },
      { id: "b", text: "AED 50 each" },
      { id: "c", text: "AED 2.5 each" },
      { id: "d", text: "AED 700 each" },
    ],
    correct: "a",
    explanation:
      "The e-service fee structure lists AED 10 innovation fee and AED 10 knowledge fee in addition to the AED 700 exam and ERES components.",
    distractors: {
      b: "AED 50 aligns with the ERES/exam licence fee line, not innovation/knowledge each.",
      c: "AED 2.5 is the VAT figure in the total, not the per-line innovation/knowledge amounts.",
      d: "AED 700 is the main exam fee once, not duplicated for innovation and knowledge.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "After failing to obtain a practice card, a person still closes deals using a colleague's BRN. What risk matches DLD terms philosophy?",
    options: [
      { id: "a", text: "Practice requires one's own registration and card, not borrowing another BRN" },
      { id: "b", text: "Borrowing BRN is encouraged for teams" },
      { id: "c", text: "Only the office ORN must be valid; BRN is cosmetic" },
      { id: "d", text: "Temporary sharing is allowed during Ramadan only" },
    ],
    correct: "a",
    explanation:
      "Regulatory design ties lawful brokerage to individual registration, passing the annual test, and holding one's practice card rather than using another broker's identifier.",
    distractors: {
      b: "Team structures do not permit substituting another broker's registration for personal practice.",
      c: "Both office ORN and individual broker registration matter for compliant activity.",
      d: "No seasonal exception for sharing BRNs appears in official licensing terms.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Which activity is LEAST appropriate to describe as part of DLD's Real Estate Brokerage Exam administration?",
    options: [
      { id: "a", text: "Scheduling broker candidates through dubailand.gov.ae e-services" },
      { id: "b", text: "Collecting published exam registration fees online" },
      { id: "c", text: "Accredited institute issuing the official exam pass certificate instead of DLD" },
      { id: "d", text: "Linking syllabus materials such as the practice guide from the registration page" },
    ],
    correct: "c",
    explanation:
      "DLD administers the brokerage exam and related e-services; accredited institutes train candidates but do not replace DLD as exam authority issuing official pass outcomes.",
    distractors: {
      a: "Exam registration e-service on dubailand.gov.ae is part of DLD's exam administration.",
      b: "Fee collection on the official registration flow is a DLD e-service function.",
      d: "Providing official syllabus pointers from the registration page is consistent with DLD's role.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A brokerage compliance memo must list all three published exemptions from the Real Estate Broker Exam. Which set is complete?",
    options: [
      { id: "a", text: "Above 55; five consecutive years same office; start-up licence holders" },
      { id: "b", text: "MBA holders; tourists; museum guides" },
      { id: "c", text: "First-time landlords; marina staff; gardeners" },
      { id: "d", text: "Anyone with Ejari account; anyone with UAE driving licence" },
    ],
    correct: "a",
    explanation:
      "Practice card terms name individuals above 55, brokers with five consecutive years in the same office, and start-up licence holders as exam exemptions.",
    distractors: {
      b: "Academic or tourism categories are not among the three verified exemption grounds.",
      c: "Landlord or unrelated job roles are not listed exam exemptions on the page terms.",
      d: "Ejari tenancy registration or a driving licence does not appear as an exam exemption category.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "UniPrep materials remind candidates that mock exams are unofficial. What official name should study guides use for the regulator-run assessment?",
    options: [
      { id: "a", text: "DLD Real Estate Brokerage Exam" },
      { id: "b", text: "DREI Final Broker Diploma Exam" },
      { id: "c", text: "RERA private placement test" },
      { id: "d", text: "Trakheesi barcode scan test" },
    ],
    correct: "a",
    explanation:
      "The official assessment is the DLD Real Estate Brokerage Exam for the broker/mediation profession annual test, distinct from institute-branded diploma titles.",
    distractors: {
      b: "DREI branding misstates exam authority; DLD runs the official brokerage exam.",
      c: "RERA regulates under DLD but the exam name centres on DLD's brokerage exam, not a vague private test.",
      d: "Trakheesi supports licensing services; it is not the exam's official name.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A broker moved from Office X to Office Y after exactly five years at X. Does the same-office exemption still apply at Y on day one?",
    options: [
      { id: "a", text: "No—the exemption requires five consecutive years in the same office, ending that streak on transfer" },
      { id: "b", text: "Yes—years follow the broker automatically" },
      { id: "c", text: "Yes—if ORN changes, exemption doubles" },
      { id: "d", text: "Yes—exemption is lifetime after any five years total" },
    ],
    correct: "a",
    explanation:
      "The exemption is anchored to five consecutive years in the same real estate office; changing offices breaks the consecutive same-office condition unless another exemption applies.",
    distractors: {
      b: "Tenure does not portable-exempt automatically upon transfer without meeting terms at the new office.",
      c: "ORN changes do not double exemptions; criteria are personal and office-specific.",
      d: "Five years total across different offices is insufficient under the same-office wording.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "Card applicants ask whether passing the exam alone lets them practice tomorrow without Trakheesi steps. Best answer?",
    options: [
      { id: "a", text: "They must register and obtain the practice card through DLD channels" },
      { id: "b", text: "Exam pass automatically emails a virtual card with no application" },
      { id: "c", text: "ORN alone replaces personal cards for six months" },
      { id: "d", text: "Good conduct is optional if exam score is high" },
    ],
    correct: "a",
    explanation:
      "Terms require registering and obtaining the real estate activity practice card via DLD (Trakheesi) after meeting prerequisites including the annual test.",
    distractors: {
      b: "No automatic card issuance without the formal e-service application is described in verified terms.",
      c: "Office ORN does not substitute for an individual broker obtaining a practice card.",
      d: "Good conduct certificate remains a stated requirement alongside exam pass.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Listing compliance references 'real estate activity practice card.' What is its core purpose in Dubai brokerage?",
    options: [
      { id: "a", text: "Authorises an individual to practice the mediation/broker profession after requirements are met" },
      { id: "b", text: "Proves title deed ownership for the agent's home" },
      { id: "c", text: "Registers tenant utilities with DEWA" },
      { id: "d", text: "Replaces Ejari for every lease" },
    ],
    correct: "a",
    explanation:
      "The practice card evidences that the holder met requirements—including passing the annual test—and registered to practice brokerage under DLD oversight.",
    distractors: {
      b: "Title deeds prove property ownership, not professional brokerage authorisation.",
      c: "Utility registration is unrelated to the broker practice card's professional licensing role.",
      d: "Ejari remains the tenancy registration framework; the practice card does not replace it.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "When explaining fees to a sponsor company, which statement about AED 772.5 is accurate?",
    options: [
      { id: "a", text: "It is the verified total for online exam registration on the fee table" },
      { id: "b", text: "It is the annual office ORN renewal flat fee" },
      { id: "c", text: "It is the broker card issue fee" },
      { id: "d", text: "It is the Dubai Police good conduct fee" },
    ],
    correct: "a",
    explanation:
      "AED 772.5 aggregates exam, innovation, knowledge, ERES, and VAT lines on the DLD exam registration e-service per verified breakdown.",
    distractors: {
      b: "ORN renewal fees are not described as AED 772.5 in the verified exam registration facts.",
      c: "Broker card issue fee is AED 500 on the separate practice card e-service.",
      d: "Police good conduct fees are set by Dubai Police processes, not this DLD exam total.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A broker under 55 with three years at one office and no start-up licence asks about sitting the exam this year. What applies?",
    options: [
      { id: "a", text: "They generally must meet exam requirements; listed exemptions do not yet fit" },
      { id: "b", text: "Three years triggers the same-office exemption" },
      { id: "c", text: "Under 55 is itself an exemption" },
      { id: "d", text: "Start-up licence is assumed for all new brokers" },
    ],
    correct: "a",
    explanation:
      "Without being above 55, five consecutive years in the same office, or a start-up licence, the published exemptions do not apply; the annual test requirement remains.",
    distractors: {
      b: "The tenure threshold is five consecutive years, not three.",
      c: "Age exemptions apply above 55, not for being younger.",
      d: "Start-up licence is a specific category, not automatic for every new broker.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Digital marketing must avoid implying UniPrep is official. Which disclaimer theme matches verified positioning?",
    options: [
      { id: "a", text: "Unofficial practice not affiliated with DLD, RERA, or accredited training institutes" },
      { id: "b", text: "Endorsed by DLD as the sole exam provider" },
      { id: "c", text: "Replaces the need for any DLD exam" },
      { id: "d", text: "Issues ORN and BRN upon subscription" },
    ],
    correct: "a",
    explanation:
      "Verified positioning states UniPrep offers unofficial practice and is not affiliated with DLD, RERA, or accredited training institutes.",
    distractors: {
      b: "DLD does not endorse UniPrep as official exam provider in the verified positioning.",
      c: "Practice mocks do not replace DLD's Real Estate Brokerage Exam requirement.",
      d: "Only DLD/RERA processes issue registration identifiers and cards, not UniPrep subscriptions.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "An institute advertises as 'the only place to take the RERA exam.' What accurate rewrite should compliance use?",
    options: [
      { id: "a", text: "'DLD-accredited training provider; the DLD Real Estate Brokerage Exam is booked via DLD e-services'" },
      { id: "b", text: "'Exclusive exam centre replacing DLD'" },
      { id: "c", text: "'Exam graded only by institute faculty'" },
      { id: "d", text: "'Trakheesi owned by the institute'" },
    ],
    correct: "a",
    explanation:
      "Training may be delivered at accredited institutes, but candidates register for DLD's Real Estate Brokerage Exam through official DLD online services.",
    distractors: {
      b: "Institutes do not replace DLD as the exam authority.",
      c: "Official exam outcomes are tied to DLD's process, not private faculty grading alone.",
      d: "Trakheesi is the DLD licensing channel, not institute property.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Finance notices AED 10 twice on an exam invoice alongside AED 700. What labels correspond to those AED 10 lines?",
    options: [
      { id: "a", text: "Innovation fee and knowledge fee" },
      { id: "b", text: "Duplicate exam fees" },
      { id: "c", text: "BRN and ORN issuance" },
      { id: "d", text: "Good conduct and VAT" },
    ],
    correct: "a",
    explanation:
      "The verified registration breakdown separately lists AED 10 innovation fee and AED 10 knowledge fee in addition to the core exam amount.",
    distractors: {
      b: "The exam core is AED 700 once; the AED 10 lines are distinct ancillary fees.",
      c: "BRN/ORN registration is not described as these AED 10 exam registration lines.",
      d: "VAT is AED 2.5 in the verified total; good conduct is a separate police certificate cost.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A broker claims Trakheesi only validates advertisements, not people. What correction uses verified channel facts?",
    options: [
      { id: "a", text: "Trakheesi is the DLD website channel for licensing including practice cards" },
      { id: "b", text: "Trakheesi is only for gold commodity trading" },
      { id: "c", text: "Trakheesi replaced RERA entirely in 1999" },
      { id: "d", text: "Trakheesi issues UAE passports" },
    ],
    correct: "a",
    explanation:
      "Brokers register and obtain practice cards through DLD's website (Trakheesi), tying the platform to people-level licensing—not ads alone.",
    distractors: {
      b: "Commodity trading is unrelated to Dubai real estate Trakheesi licensing services.",
      c: "RERA continues as regulatory arm under DLD; Trakheesi did not eliminate RERA.",
      d: "Passport issuance is federal immigration, not Trakheesi.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "For annual qualification, what must an applicant already have achieved before the practice card e-service accepts them under terms?",
    options: [
      { id: "a", text: "Passed the annual test unless a published exam exemption applies" },
      { id: "b", text: "Completed 1,000 cold calls" },
      { id: "c", text: "Owned two Dubai properties" },
      { id: "d", text: "Held a finance CFA charter" },
    ],
    correct: "a",
    explanation:
      "Practice card terms require having passed the annual test to practice the mediation/broker profession, subject to listed exemptions from that exam.",
    distractors: {
      b: "Sales activity metrics are not the formal prerequisite named in card terms.",
      c: "Personal property ownership is not stated as a card prerequisite.",
      d: "CFA or other finance credentials are unrelated to the Dubai brokerage exam requirement.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "An office ORN is valid but an agent has no personal practice card. Can the agent lawfully mediate under verified philosophy?",
    options: [
      { id: "a", text: "No—individual practice card and registration are required alongside office licensing" },
      { id: "b", text: "Yes—ORN covers every employee automatically" },
      { id: "c", text: "Yes—for listings under AED 1 million only" },
      { id: "d", text: "Yes—if the agent sits at the front desk" },
    ],
    correct: "a",
    explanation:
      "DLD terms emphasise each practitioner obtaining registration and the practice card after passing the annual test, not relying solely on office ORN.",
    distractors: {
      b: "Office registration does not auto-license all staff without individual cards.",
      c: "Transaction value thresholds do not waive personal card requirements in verified terms.",
      d: "Physical desk location does not substitute for individual licensing.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Which URL theme is correct for booking the official brokerage exam per verified facts?",
    options: [
      { id: "a", text: "dubailand.gov.ae exam registration e-service (tr-id=28877)" },
      { id: "b", text: "Third-party PDF-only blog download" },
      { id: "c", text: "Private institute portal without DLD booking" },
      { id: "d", text: "Ejari.ae exam scheduler" },
    ],
    correct: "a",
    explanation:
      "Verified facts cite DLD's exam registration e-service on dubailand.gov.ae with the published tr-id parameter for official online registration.",
    distractors: {
      b: "Blogs are not the authoritative registration channel for the DLD exam.",
      c: "Institutes may inform candidates but official booking flows through DLD e-services.",
      d: "Ejari handles tenancy registration, not brokerage exam scheduling.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Which URL theme matches applying for the broker practice card per verified facts?",
    options: [
      { id: "a", text: "dubailand.gov.ae request for issuing a real estate activity practice card e-service" },
      { id: "b", text: "Dubai Police traffic fines portal only" },
      { id: "c", text: "Developer sales kiosk walk-in without e-service" },
      { id: "d", text: "Random app store 'broker game' install" },
    ],
    correct: "a",
    explanation:
      "Verified facts point to DLD's dedicated e-service for requesting issuance of the real estate activity practice card on dubailand.gov.ae.",
    distractors: {
      b: "Police portals may supply good conduct certificates but do not issue practice cards alone.",
      c: "Developer kiosks are not the official Trakheesi card issuance channel described.",
      d: "Games or unofficial apps do not replace DLD e-services for practice cards.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A candidate asks if the practice guide linked from exam registration might include maths topics. What verified syllabus pointer supports your answer?",
    options: [
      { id: "a", text: "Guide topics can include real estate maths such as service charges and unit conversions" },
      { id: "b", text: "Guide excludes all numbers by policy" },
      { id: "c", text: "Guide is only about luxury yacht berths" },
      { id: "d", text: "Guide replaces all UAE federal laws" },
    ],
    correct: "a",
    explanation:
      "Verified facts note the practice guide checklist includes real estate maths (e.g., service charges, sqm/sqft conversion) alongside laws and regulations topics.",
    distractors: {
      b: "Maths topics are explicitly mentioned among guide themes, not excluded.",
      c: "Marina berths are not the focus of the DLD brokerage practice guide pointer.",
      d: "The guide supports Dubai brokerage preparation; it does not replace entire federal legal codes.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "HR records show a broker rejoined the same Office Z after a two-year gap abroad. How does that affect the five-year same-office exemption clock?",
    options: [
      { id: "a", text: "Consecutive tenure resets; prior years may not count without uninterrupted service" },
      { id: "b", text: "Gap years count double toward five" },
      { id: "c", text: "Any historical association with Z always totals to five" },
      { id: "d", text: "Abroad gap auto-triggers start-up exemption" },
    ],
    correct: "a",
    explanation:
      "The exemption requires five consecutive years in the same office; interruptions break consecutiveness unless terms specify otherwise.",
    distractors: {
      b: "Gaps do not accrue doubled credit toward the five-year threshold.",
      c: "Non-consecutive historical time does not satisfy the consecutive same-office rule.",
      d: "Travel abroad does not equate to holding a start-up licence exemption category.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "A prospect confuses the broker card fee with re-sitting the exam. If they need only the physical practice card issuance, which fee applies on the card e-service?",
    options: [
      { id: "a", text: "AED 500 issue fee on the practice card page" },
      { id: "b", text: "AED 772.5 again regardless" },
      { id: "c", text: "No fee ever for cards" },
      { id: "d", text: "AED 700 innovation bundle only" },
    ],
    correct: "a",
    explanation:
      "Issuing the real estate activity practice card carries a stated AED 500 fee on DLD's practice card e-service, separate from exam registration totals.",
    distractors: {
      b: "AED 772.5 pertains to exam registration components, not necessarily duplicated for card issue alone.",
      c: "The page includes a fee table with AED 500 issue fee, contradicting a zero-fee claim.",
      d: "AED 700 lines relate to exam cost context, while card issue is AED 500.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Training director asks employees to cite who accredits their curriculum for the broker pathway. Best answer?",
    options: [
      { id: "a", text: "Programs run through DLD-accredited institutes per regulatory framework" },
      { id: "b", text: "Any YouTube channel may accredit itself" },
      { id: "c", text: "Accreditation comes only from foreign MLS boards" },
      { id: "d", text: "Developers individually accredit all broker classes" },
    ],
    correct: "a",
    explanation:
      "Required real estate training is delivered through institutes accredited in the DLD framework, separate from DLD administering the official exam.",
    distractors: {
      b: "Self-accredited online content does not replace DLD-accredited institute requirement.",
      c: "Foreign MLS accreditation does not substitute for DLD's accredited training pathway.",
      d: "Developer sponsorship does not alone accredit broker training curricula.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Compliance training asks: can good conduct be waived for brokers with five years same office? ",
    options: [
      { id: "a", text: "Exam may be exempt; good conduct certificate remains a separate card requirement" },
      { id: "b", text: "Tenure exemption removes all police certificates forever" },
      { id: "c", text: "Good conduct only applies to tenants" },
      { id: "d", text: "Good conduct replaces the practice card" },
    ],
    correct: "a",
    explanation:
      "Same-office tenure appears among exam exemptions, while Dubai Police good conduct remains listed for practice card issuance alongside other terms.",
    distractors: {
      b: "Exam exemption categories do not automatically waive unrelated good conduct requirements.",
      c: "Good conduct for brokers is specified in card terms, not limited to tenants.",
      d: "Good conduct is an input to licensing, not a substitute card document.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "An agent describes BRN as the office licence. What distinction should a supervisor teach?",
    options: [
      { id: "a", text: "BRN identifies the individual broker; ORN identifies the office entity" },
      { id: "b", text: "BRN and ORN are always identical numbers" },
      { id: "c", text: "ORN is printed on tenant Ejari only" },
      { id: "d", text: "BRN applies to buildings, not people" },
    ],
    correct: "a",
    explanation:
      "Regulatory identifiers separate individual broker registration (BRN) from office registration (ORN), both under DLD/RERA oversight.",
    distractors: {
      b: "BRN and ORN serve different entity levels and are not the same number by definition.",
      c: "Ejari references tenancy contracts; ORN is a brokerage office registration concept.",
      d: "BRN ties to individual brokers, not building permits.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "When a start-up licence holder seeks exam exemption, what should they still plan for in the licensing pathway?",
    options: [
      { id: "a", text: "Other card requirements such as good conduct and obtaining the practice card via Trakheesi" },
      { id: "b", text: "Nothing; exemption removes all DLD interactions" },
      { id: "c", text: "Only federal visa interview" },
      { id: "d", text: "Mandatory relocation outside Dubai" },
    ],
    correct: "a",
    explanation:
      "Start-up licence holders may be exempt from the brokerage exam, but practice still requires meeting remaining card terms including registration through DLD channels.",
    distractors: {
      b: "Exemption targets the exam, not the entire licensing and card process.",
      c: "Immigration interviews are unrelated to the remaining DLD card steps.",
      d: "Relocation is not a licensing requirement tied to start-up exemption facts.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Exam registration fee messaging must not invent official pass marks. What may materials safely cite from verified exam facts?",
    options: [
      { id: "a", text: "Fee breakdown totalling AED 772.5 and DLD as exam administrator" },
      { id: "b", text: "Official pass percentage of 92%" },
      { id: "c", text: "Fixed 120-question two-hour format" },
      { id: "d", text: "Guaranteed same-day card printing SLA from DLD" },
    ],
    correct: "a",
    explanation:
      "Verified exam facts cover naming, DLD administration, and published fees—not pass marks, counts, or duration absent official confirmation.",
    distractors: {
      b: "Pass percentages are explicitly not claimed in verified facts due to conflicting third-party sources.",
      c: "Question count and duration are not stated in verified facts for the official exam.",
      d: "Card processing timelines are not guaranteed in the verified document.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A broker practicing without passing the annual test risks regulatory action. Which prerequisite is being skipped?",
    options: [
      { id: "a", text: "Passing the Real Estate Brokerage Exam unless a listed exemption applies" },
      { id: "b", text: "Obtaining a marina berth licence" },
      { id: "c", text: "Registering children's school seats" },
      { id: "d", text: "Buying office furniture above AED 5,000" },
    ],
    correct: "a",
    explanation:
      "Lawful practice ties to passing DLD's annual test for the mediation/broker profession before obtaining the practice card, except published exemptions.",
    distractors: {
      b: "Marina licences are unrelated to brokerage exam requirements.",
      c: "School registration is not a DLD brokerage licensing step.",
      d: "Office furnishing purchases are operational, not regulatory licensing prerequisites.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Two brokers debate whether innovation fee funds private institutes. What does verified structure actually show?",
    options: [
      { id: "a", text: "AED 10 innovation fee is a listed line on DLD exam registration, not an institute tuition payment" },
      { id: "b", text: "Innovation fee is paid directly to DREI as salary" },
      { id: "c", text: "Innovation fee waives training entirely" },
      { id: "d", text: "Innovation fee is optional if you bring your laptop" },
    ],
    correct: "a",
    explanation:
      "Innovation fee appears as part of the official DLD e-service exam registration fee table alongside knowledge, exam, and ERES components.",
    distractors: {
      b: "Institute payments are separate commercial arrangements, not the DLD innovation line item.",
      c: "Paying registration fees does not remove accredited training obligations.",
      d: "Hardware choices do not eliminate published government fee lines.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "A listing portal audit wants proof of DLD registration. Which artifact best satisfies individual broker proof?",
    options: [
      { id: "a", text: "Valid real estate activity practice card obtained via Trakheesi" },
      { id: "b", text: "Handwritten business card with cartoon logo" },
      { id: "c", text: "Screenshot of unrelated vacation photos" },
      { id: "d", text: "Grocery loyalty card barcode" },
    ],
    correct: "a",
    explanation:
      "Official terms centre practice on registering and obtaining the DLD-issued practice card, typically through Trakheesi e-services after meeting prerequisites.",
    distractors: {
      b: "Informal stationery does not evidence regulatory licensing.",
      c: "Personal photos carry no licensing information.",
      d: "Retail loyalty programs are unrelated to brokerage authorisation.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Candidate asks whether knowledge fee pays for the Real Estate Brokerage Practice Guide PDF. What careful answer fits verified facts?",
    options: [
      { id: "a", text: "Knowledge fee is an enumerated registration line; the guide is linked from the exam page separately" },
      { id: "b", text: "Guide purchase always costs AED 500 at institute only" },
      { id: "c", text: "Guide is forbidden to read before exam" },
      { id: "d", text: "Guide replaces the entire exam" },
    ],
    correct: "a",
    explanation:
      "AED 10 knowledge fee is part of the registration breakdown while DLD also links the practice guide from the exam registration page as syllabus guidance.",
    distractors: {
      b: "Verified facts do not price the guide at AED 500 or restrict it to institutes.",
      c: "The guide is promoted as preparation material, not forbidden reading.",
      d: "The guide supports study; it does not eliminate sitting the DLD exam.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "Office compliance lists steps for a new hire broker in Dubai. Which item is NOT aligned with verified licensing facts?",
    options: [
      { id: "a", text: "Obtain practice card through DLD after passing annual test" },
      { id: "b", text: "Complete training at a DLD-accredited institute" },
      { id: "c", text: "Register for DLD Real Estate Brokerage Exam via official e-service" },
      { id: "d", text: "Skip all DLD steps if DREI certificate is framed on the wall" },
    ],
    correct: "d",
    explanation:
      "Institute certificates evidence training completion but do not replace DLD exam, good conduct, and practice card steps unless a published exemption applies.",
    distractors: {
      a: "Practice card through DLD is a verified core step.",
      b: "Accredited institute training is part of the pathway.",
      c: "Official exam registration on DLD e-service is correct onboarding.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Renewal season: a broker above 55 asks if they must still register the practice card if exam exempt. What remains true?",
    options: [
      { id: "a", text: "Registration and obtaining the card through DLD channels is still required to practice" },
      { id: "b", text: "Age exemption removes all registration forever" },
      { id: "c", text: "Age exemption converts BRN into ORN automatically" },
      { id: "d", text: "Age exemption allows practicing without any DLD record" },
    ],
    correct: "a",
    explanation:
      "Exam exemption categories do not eliminate the need to register and hold the practice card under DLD terms before conducting brokerage activity.",
    distractors: {
      b: "Exemptions address the exam, not abolishing practice card registration.",
      c: "BRN and ORN remain distinct identifiers; age does not merge them automatically.",
      d: "Practising without DLD registration contradicts official card terms.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A CFO asks whether VAT on exam registration is included in the AED 772.5 quote. What should finance reply using verified numbers?",
    options: [
      { id: "a", text: "Yes—the total includes AED 2.5 VAT within the published breakdown" },
      { id: "b", text: "No—VAT is always billed separately at 20% on top" },
      { id: "c", text: "VAT never applies to government exams" },
      { id: "d", text: "VAT is exactly AED 50" },
    ],
    correct: "a",
    explanation:
      "Verified fee structure lists AED 2.5 VAT as part of the components summing to AED 772.5 total for online exam registration.",
    distractors: {
      b: "The documented total already incorporates AED 2.5 VAT rather than a separate 20% add-on.",
      c: "The breakdown explicitly includes a VAT line.",
      d: "AED 50 corresponds to ERES fee context, not the VAT amount.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Mediator role language in DLD terms refers to the broker profession. What exam name matches that profession?",
    options: [
      { id: "a", text: "Real Estate Brokerage Exam administered by DLD" },
      { id: "b", text: "Civil engineering PE exam" },
      { id: "c", text: "Healthcare malpractice bar exam" },
      { id: "d", text: "Aviation dispatcher licence test" },
    ],
    correct: "a",
    explanation:
      "DLD's Real Estate Brokerage Exam is the annual test tied to practicing the mediation/broker profession before obtaining the practice card.",
    distractors: {
      b: "Engineering licensure is unrelated to Dubai brokerage regulation.",
      c: "Medical exams do not gate real estate brokerage practice cards.",
      d: "Aviation tests are outside DLD/RERA brokerage scope.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "An applicant with a start-up licence still needs Dubai Police good conduct. Why might a colleague incorrectly think otherwise?",
    options: [
      { id: "a", text: "They confuse exam exemption with waiving all card prerequisites" },
      { id: "b", text: "Good conduct is only for vehicles" },
      { id: "c", text: "Start-up licence is issued by Dubai Police" },
      { id: "d", text: "Good conduct applies only after ten years of practice" },
    ],
    correct: "a",
    explanation:
      "Start-up licence holders may skip the brokerage exam per terms, but good conduct and card registration remain separate stated requirements.",
    distractors: {
      b: "Card terms specify good conduct for brokers, not only motorists.",
      c: "Start-up licence categories are distinct from police criminal clearance processes.",
      d: "Good conduct is not deferred ten years in verified card terms.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Which statement about ERES fee in exam registration is most precise?",
    options: [
      { id: "a", text: "AED 50 ERES/exam licence fee plus VAT treatment in the total structure" },
      { id: "b", text: "ERES is a European banking stress test" },
      { id: "c", text: "ERES replaces Trakheesi entirely" },
      { id: "d", text: "ERES fee is AED 700" },
    ],
    correct: "a",
    explanation:
      "Verified breakdown includes AED 50 ERES/exam licence fee as its own line contributing to the AED 772.5 registration total with VAT shown.",
    distractors: {
      b: "ERES here is a fee label on DLD services, not the EU banking acronym in this context.",
      c: "Trakheesi remains the licensing channel; ERES is a fee component, not a platform replacement.",
      d: "AED 700 is the core exam fee, not the ERES line.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "Training completed, exam passed, good conduct obtained—what final gating item enables lawful brokerage per terms?",
    options: [
      { id: "a", text: "Issued real estate activity practice card from DLD e-service" },
      { id: "b", text: "Personal Instagram verification badge" },
      { id: "c", text: "Office coffee machine installation" },
      { id: "d", text: "Volunteer beach cleanup certificate alone" },
    ],
    correct: "a",
    explanation:
      "Terms require registering and obtaining the practice card after prerequisites; it is the formal authorisation to practice mediation/brokerage.",
    distractors: {
      b: "Social media badges are unrelated to DLD licensing.",
      c: "Office equipment is operational, not a licensing gate.",
      d: "Community service certificates do not replace the practice card.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "A broker cites 'RERA exam' in email signatures. What naming should marketing standardise on for accuracy?",
    options: [
      { id: "a", text: "DLD Real Estate Brokerage Exam (RERA regulates under DLD)" },
      { id: "b", text: "DREI owns the RERA exam exclusively" },
      { id: "c", text: "There is no government exam" },
      { id: "d", text: "Ejari proctored RERA exam" },
    ],
    correct: "a",
    explanation:
      "Colloquial 'RERA exam' references should clarify DLD administers the Real Estate Brokerage Exam within the DLD/RERA regulatory structure.",
    distractors: {
      b: "DREI does not own official exam administration.",
      c: "A government exam exists and is run by DLD per verified facts.",
      d: "Ejari is tenancy-related, not an exam proctor for brokers.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "If an office rotates brokers between two branches under one ORN, does that alone satisfy 'same office' for the five-year exemption?",
    options: [
      { id: "a", text: "Depends whether terms treat branches as the same registered office entity—consecutive tenure must be in the same office" },
      { id: "b", text: "Any branch hop always counts as same office automatically" },
      { id: "c", text: "ORN rotation resets exemption to day one for everyone" },
      { id: "d", text: "Exemption uses ORN years, not broker tenure" },
    ],
    correct: "a",
    explanation:
      "The exemption text emphasises five consecutive years in the same real estate office; branch transfers may break 'same office' unless officially the same registered entity.",
    distractors: {
      b: "Automatic qualification on any branch move overstates the narrow same-office language.",
      c: "ORN continuity does not universally reset personal exemption clocks without regard to office identity.",
      d: "The rule references broker tenure in the same office, not ORN age alone.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "For exam cost transparency, which items sum toward AED 772.5 besides AED 700 exam core?",
    options: [
      { id: "a", text: "Innovation AED 10, knowledge AED 10, ERES AED 50, VAT AED 2.5" },
      { id: "b", text: "Only AED 72.5 penalty fine" },
      { id: "c", text: "Broker card AED 500 inside the same payment" },
      { id: "d", text: "Dubai Police fee AED 772.5" },
    ],
    correct: "a",
    explanation:
      "Verified registration adds AED 10 innovation, AED 10 knowledge, AED 50 ERES/exam licence fee, and AED 2.5 VAT to the AED 700 exam base.",
    distractors: {
      b: "The ancillary sum is itemised fee lines, not a vague penalty.",
      c: "Practice card AED 500 is on a different e-service from exam registration total.",
      d: "Police good conduct fees are separate from this DLD exam registration breakdown.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "A licensee asks why Trakheesi and practice card are mentioned together in compliance briefings.",
    options: [
      { id: "a", text: "DLD website Trakheesi is the channel to register and obtain the practice card" },
      { id: "b", text: "Trakheesi is only for vehicle registration" },
      { id: "c", text: "Practice cards are mailed only by private couriers outside DLD" },
      { id: "d", text: "Trakheesi abolished practice cards in favour of oral promises" },
    ],
    correct: "a",
    explanation:
      "Verified terms pair practice with registering through DLD's website (Trakheesi) to obtain the real estate activity practice card.",
    distractors: {
      b: "Vehicle registration systems are unrelated to Dubai real estate Trakheesi licensing.",
      c: "Official issuance flows through DLD e-services, not unofficial courier-only schemes.",
      d: "Practice cards remain required; Trakheesi facilitates their registration.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "New hire asks if they can skip Dubai Police good conduct because their home country provided a police letter.",
    options: [
      { id: "a", text: "Card terms specify Dubai Police good conduct certificate among requirements" },
      { id: "b", text: "Any foreign letter automatically replaces Dubai Police certificate" },
      { id: "c", text: "Good conduct is waived for all expatriates" },
      { id: "d", text: "Good conduct is only for UAE nationals" },
    ],
    correct: "a",
    explanation:
      "Practice card terms name a Dubai Police good conduct certificate; candidates should follow the stated Dubai-specific requirement on the e-service.",
    distractors: {
      b: "Foreign letters may supplement other processes but verified terms cite Dubai Police good conduct.",
      c: "No blanket expatriate waiver appears in verified card terms.",
      d: "The requirement is framed generally for applicants, not nationals only.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "An institute graduate books exam on DLD and pays AED 772.5. What should they do next after passing to work deals legally?",
    options: [
      { id: "a", text: "Apply for the practice card on the issuing e-service with prerequisites including good conduct" },
      { id: "b", text: "Begin practicing immediately with only the exam receipt" },
      { id: "c", text: "Wait for DREI to mail an ORN personal card" },
      { id: "d", text: "Register only the property on Oqood" },
    ],
    correct: "a",
    explanation:
      "Passing the exam is necessary but practice requires obtaining the practice card through DLD's e-service after meeting terms such as good conduct.",
    distractors: {
      b: "Receipt alone does not satisfy registration and card issuance requirements.",
      c: "ORN is office-level; DREI does not mail DLD practice cards.",
      d: "Oqood relates to property registration transactions, not broker occupational licensing.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Which pair correctly describes who delivers training versus who runs the exam?",
    options: [
      { id: "a", text: "DLD-accredited institutes train; DLD runs the Real Estate Brokerage Exam" },
      { id: "b", text: "DREI runs both training and official exam scoring exclusively" },
      { id: "c", text: "DLD trains in classrooms; institutes run exams" },
      { id: "d", text: "No training is required for any broker" },
    ],
    correct: "a",
    explanation:
      "Verified facts separate accredited institute training delivery from DLD's administration of the official brokerage exam and licensing e-services.",
    distractors: {
      b: "DREI may train but does not replace DLD as exam administrator.",
      c: "Institutes deliver training; DLD does not delegate official exam authority to them.",
      d: "Required training through accredited institutes is part of the pathway.",
    },
    difficulty: "easy",
  },
  {
    prompt:
      "Audit finds a broker advertising ORN but hiding BRN. Why is withholding BRN problematic?",
    options: [
      { id: "a", text: "Clients cannot verify the individual broker's registered status tied to BRN and practice card" },
      { id: "b", text: "BRN must never be disclosed by law" },
      { id: "c", text: "ORN secretly replaces BRN on all contracts" },
      { id: "d", text: "BRN is only for commercial warehouses" },
    ],
    correct: "a",
    explanation:
      "Transparency aligns with DLD/RERA individual broker registration; BRN helps confirm the agent is authorised alongside the practice card framework.",
    distractors: {
      b: "Regulatory practice expects identifiable broker registration, not secrecy of BRN.",
      c: "ORN does not replace individual BRN on mediated brokerage by agents.",
      d: "BRN applies to brokers, not warehouse logistics codes.",
    },
    difficulty: "medium",
  },
  {
    prompt:
      "A broker says annual test means calendar-year quiz on January 1 only. What nuanced reading fits 'annual test' in card terms?",
    options: [
      { id: "a", text: "Profession qualification includes passing the prescribed brokerage exam requirement on the regulatory cycle stated by DLD" },
      { id: "b", text: "Only one fixed holiday date is valid" },
      { id: "c", text: "Annual means every ten years" },
      { id: "d", text: "Annual test refers to tenant rent increases only" },
    ],
    correct: "a",
    explanation:
      "Terms require passing the annual test to practice; candidates should follow DLD exam and renewal guidance rather than inventing a single calendar day.",
    distractors: {
      b: "No January 1-only rule appears in verified facts.",
      c: "Annual denotes recurring qualification, not a decade interval.",
      d: "Rent increases fall under tenancy law topics, not the licensing annual test label itself.",
    },
    difficulty: "hard",
  },
  {
    prompt:
      "Product team labels the mock 'Dubai Real Estate Broker Exam (DLD / RERA)'. What must collateral stress about official affiliation?",
    options: [
      { id: "a", text: "UniPrep practice is unofficial and not affiliated with DLD, RERA, or accredited institutes" },
      { id: "b", text: "UniPrep is the exclusive DLD exam contractor" },
      { id: "c", text: "Scores auto-sync into Trakheesi as official passes" },
      { id: "d", text: "Buying the deck replaces AED 500 card fee" },
    ],
    correct: "a",
    explanation:
      "Verified positioning requires clear unofficial status and no claimed affiliation with DLD, RERA, or accredited training providers.",
    distractors: {
      b: "DLD does not name UniPrep as official exam contractor.",
      c: "Mock scores do not feed official Trakheesi licensing records.",
      d: "Deck purchase does not replace government card fees.",
    },
    difficulty: "easy",
  },
];

if (defs.length !== 75) {
  console.error("expected 75 defs, got", defs.length);
  process.exit(1);
}

const items = defs.map((d, i) => {
  const n = String(i + 1).padStart(3, "0");
  const id = `${EXAM}-${TOPIC}-${n}`;
  const correctOptionId = correctCycle[i];
  // remap correct to assigned letter by swapping explanation focus
  const correct = d.correct;
  if (correct !== correctOptionId) {
    // rotate options so original correct lands on correctOptionId
    const order = ["a", "b", "c", "d"];
    const from = order.indexOf(correct);
    const to = order.indexOf(correctOptionId);
    const shift = (to - from + 4) % 4;
    const opts = [...d.options];
    const rotated = order.map((_, idx) => opts[(idx - shift + 4) % 4]);
    rotated.forEach((o, idx) => (o.id = order[idx]));
    const de = {};
    for (const k of order) {
      const srcKey = order[(order.indexOf(k) - shift + 4) % 4];
      de[k] = k === correctOptionId ? d.explanation : d.distractors[srcKey];
      if (k !== correctOptionId && de[k].length < 20) de[k] += " (not applicable here)";
    }
    return {
      id,
      examSlug: EXAM,
      topicId: TOPIC,
      prompt: d.prompt,
      options: rotated,
      correctOptionId,
      explanation: d.explanation,
      distractorExplanations: de,
      difficulty: d.difficulty,
      sourceNote: SRC,
    };
  }
  const de = { ...d.distractors };
  de[correct] = d.explanation;
  return {
    id,
    examSlug: EXAM,
    topicId: TOPIC,
    prompt: d.prompt,
    options: d.options,
    correctOptionId: correct,
    explanation: d.explanation,
    distractorExplanations: de,
    difficulty: d.difficulty,
    sourceNote: SRC,
  };
});

fs.writeFileSync(
  new URL("./chunk-dld-licensing.json", import.meta.url),
  JSON.stringify(items, null, 2) + "\n"
);
console.log("wrote", items.length);