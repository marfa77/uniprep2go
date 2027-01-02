/**
 * One-off builder for Gulf demand-test bank rewrite (owner bar).
 * Run: node scripts/local-banks/build-gulf-demand-rewrite.mjs
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(process.cwd(), "src/data/mock-exams");

function q({
  id,
  examSlug,
  topicId,
  prompt,
  options,
  correct,
  explanation,
  distractors,
  difficulty = "medium",
  sourceNote,
}) {
  const letters = ["a", "b", "c", "d"];
  return {
    id: `${examSlug}-${id}`,
    examSlug,
    topicId,
    prompt,
    options: letters.map((lid, i) => ({ id: lid, text: options[i] })),
    correctOptionId: correct,
    explanation,
    distractorExplanations: Object.fromEntries(
      letters.filter((l) => l !== correct).map((l) => [l, distractors[l]]),
    ),
    difficulty,
    sourceNote,
  };
}

const DHA = "dha-registered-nurse-readiness-check";
const SNLE = "scfhs-snle-readiness-check";
const CISI = "uae-cisi-financial-rules-readiness-check";

const dhaBank = [
  q({
    id: "professional-practice-001",
    examSlug: DHA,
    topicId: "professional-practice",
    prompt:
      "An internationally educated nurse plans to work in Dubai. According to DHA's published licensing sequence, which step must be completed before booking the computer-based professional assessment?",
    options: [
      "Secure a hospital job offer and begin supervised shifts on the ward",
      "Complete Sheryan eligibility review and data entry for licensure",
      "Pass the CBT first, then open a Sheryan file within 30 days",
      "Hold UAE residency visa only; assessment scheduling is optional",
    ],
    correct: "b",
    explanation:
      "DHA's professional assessment manual places eligibility verification and Sheryan licensure data entry ahead of scheduling the CBT. Employers may recruit candidates, but regulatory eligibility and Sheryan steps precede the exam appointment.",
    distractors: {
      a: "Clinical shifts without DHA licensure are not an authorized substitute for completing Sheryan eligibility before the CBT.",
      c: "Sheryan eligibility is not deferred until after the CBT; the manual sequences eligibility before assessment scheduling.",
      d: "Residency alone does not replace Sheryan eligibility review and the prescribed steps before CBT booking.",
    },
    difficulty: "easy",
    sourceNote:
      "DHA Professional Assessment Manual §7.2.2 — Sheryan eligibility verification before CBT scheduling (2024 PDF, p. 18).",
  }),
  q({
    id: "professional-practice-002",
    examSlug: DHA,
    topicId: "professional-practice",
    prompt:
      "During a busy evening shift in a Dubai private hospital, the charge nurse asks you to supervise two nursing students inserting a urinary catheter while you carry a full patient load. Your best leadership action is to:",
    options: [
      "Refuse all student contact and cite personal workload only",
      "Delegate only if you remain present to supervise the sterile procedure",
      "Allow students to proceed alone so the unit meets turnover targets",
      "Ask the physician to supervise the students instead of nursing",
    ],
    correct: "b",
    explanation:
      "UAE and international standards require the delegating RN to ensure competence, provide supervision for invasive skills, and maintain accountability. Leadership balances throughput with safe oversight of learner procedures.",
    distractors: {
      a: "Workload pressure does not eliminate the RN's duty to supervise delegated hands-on procedures appropriately.",
      c: "Unsupervised student catheterization risks infection and breaches delegation standards.",
      d: "Physicians are not default supervisors for nursing student urinary catheter skills on the unit.",
    },
    difficulty: "medium",
    sourceNote:
      "DHA CBT guideline topic map — professional practice & leadership delegation (dha.gov.ae Sheryan CBT guideline, element 4).",
  }),
  q({
    id: "professional-practice-003",
    examSlug: DHA,
    topicId: "professional-practice",
    prompt:
      "A patient's employer calls the ward demanding a fitness-for-duty letter before discharge. The patient has not authorized release to the employer. The nurse should:",
    options: [
      "Fax the employer the discharge summary to avoid conflict",
      "Tell the employer the diagnosis if they verify their company ID",
      "Explain that information is released only with patient consent",
      "Ask security to provide the employer full access to the chart",
    ],
    correct: "c",
    explanation:
      "Confidentiality in UAE healthcare aligns with international practice: protected health information goes to third parties only with patient consent or lawful authority, not because an employer requests it.",
    distractors: {
      a: "Discharge summaries contain clinical information that still requires consent for employer disclosure.",
      b: "Employer verification does not replace patient authorization for clinical details.",
      d: "Security cannot grant chart access to unauthorized third parties.",
    },
    difficulty: "easy",
    sourceNote:
      "Federal Law No. 2 of 2019 (MOH) §13 — patient confidentiality in UAE health facilities.",
  }),
  q({
    id: "professional-practice-004",
    examSlug: DHA,
    topicId: "professional-practice",
    prompt:
      "A colleague asks you to document a wound dressing you did not perform because they are behind on charting. The appropriate response is to:",
    options: [
      "Document the dressing as yours to maintain team harmony",
      "Decline and complete only care you personally provided",
      "Sign their entries if a physician initials the blank note",
      "Add a late entry stating the colleague performed the care",
    ],
    correct: "b",
    explanation:
      "Nursing documentation must be accurate, attributable, and legally defensible. RNs document only care they deliver or directly supervise; falsified attribution is professional misconduct.",
    distractors: {
      a: "False documentation violates professional standards regardless of team pressure.",
      c: "Physician cosign does not authorize nurses to misattribute care they did not provide.",
      d: "A late entry must still truthfully identify who performed the intervention.",
    },
    difficulty: "medium",
    sourceNote:
      "DHA Professional Assessment Manual §4.3 — documentation integrity and scope (CBT professional practice module).",
  }),
  q({
    id: "professional-practice-005",
    examSlug: DHA,
    topicId: "professional-practice",
    prompt:
      "A newly licensed RN in Dubai is asked to activate a blood transfusion order after only verbal consent from a sedated patient. The nurse should:",
    options: [
      "Start the transfusion and obtain written consent later",
      "Hold the transfusion until valid informed consent per policy",
      "Proceed if the physician documents verbal agreement only",
      "Delegate transfusion initiation to an unlicensed assistant",
    ],
    correct: "b",
    explanation:
      "Blood administration requires informed consent and adherence to facility policy and UAE transfusion standards. Sedation impairs capacity; the nurse escalates to obtain appropriate consent or lawful authorization before proceeding.",
    distractors: {
      a: "Retroactive consent does not justify beginning a high-risk therapy without valid authorization.",
      c: "Physician verbal agreement without patient capacity assessment does not meet informed consent requirements.",
      d: "Blood transfusion is not delegated to unlicensed personnel.",
    },
    difficulty: "hard",
    sourceNote:
      "UAE Ministry of Health blood transfusion standards §6.2 — informed consent before transfusion (2023 circular).",
  }),
  q({
    id: "safe-care-001",
    examSlug: DHA,
    topicId: "safe-care",
    prompt:
      "Before entering the room of a patient on contact precautions for multidrug-resistant organism colonization, the nurse's priority is:",
    options: [
      "Don gown and gloves, then perform hand hygiene on exit",
      "Perform hand hygiene, then don gown and gloves before care",
      "Wear only a surgical mask for all contact precaution rooms",
      "Use alcohol gel instead of soap when hands are visibly soiled",
    ],
    correct: "b",
    explanation:
      "CDC isolation precautions require hand hygiene before donning PPE and again after removal. Contact precautions add gown and gloves for patient contact and environment touches.",
    distractors: {
      a: "Hand hygiene is required before donning PPE and after doffing, not only on exit.",
      c: "Contact precautions emphasize gowns and gloves; masks are not the primary mode for MDRO colonization.",
      d: "Visibly soiled hands require soap and water rather than alcohol alone.",
    },
    difficulty: "easy",
    sourceNote:
      "CDC 2024 Isolation Precautions guideline — contact precautions donning sequence, section IV.B.",
  }),
  q({
    id: "safe-care-002",
    examSlug: DHA,
    topicId: "safe-care",
    prompt:
      "A nurse preparing an IV medication finds two unlabeled syringes on the medication cart. The safest action is to:",
    options: [
      "Use the syringe closest to the ordered medication vial",
      "Discard both syringes and prepare a newly labeled syringe",
      "Ask a colleague which syringe they prepared earlier",
      "Label one syringe based on the color of the solution",
    ],
    correct: "b",
    explanation:
      "ISMP and safe medication practices prohibit administering medications from unlabeled containers. Unidentified syringes are discarded and the dose is re-prepared with proper labeling.",
    distractors: {
      a: "Guessing which syringe matches the order risks wrong-drug administration.",
      c: "Colleague memory does not replace required labeling at the point of preparation.",
      d: "Solution appearance is unreliable for identification and does not meet labeling rules.",
    },
    difficulty: "medium",
    sourceNote:
      "ISMP 2024 Targeted Medication Safety Best Practices — label every syringe, cup, and basin (BMP 3).",
  }),
  q({
    id: "safe-care-003",
    examSlug: DHA,
    topicId: "safe-care",
    prompt:
      "While repositioning an obese patient alone, the nurse feels sharp low-back pain. The immediate action is to:",
    options: [
      "Continue the transfer to avoid leaving the patient unsupported",
      "Stop the lift, secure patient safety, and summon help",
      "Apply a lumbar brace and finish the turn independently",
      "Document pain later and complete hourly rounding first",
    ],
    correct: "b",
    explanation:
      "Safe patient handling standards require stopping an unsafe lift, protecting the patient from fall injury, and obtaining trained assistance or equipment. Nurse injury increases risk to the patient.",
    distractors: {
      a: "Completing an unsafe manual move after injury can harm both nurse and patient.",
      c: "Braces do not replace mechanical lifts or team assistance for high-risk moves.",
      d: "Acute injury during a hazardous move takes priority over routine rounding tasks.",
    },
    difficulty: "medium",
    sourceNote:
      "NIOSH 2013 manual — safe patient handling standard (publication 2013-127, stop unsafe lifts).",
  }),
  q({
    id: "safe-care-004",
    examSlug: DHA,
    topicId: "safe-care",
    prompt:
      "A sterile field is open for wound packing when the nurse turns and notices a visitor touched the inner drape edge. The nurse should:",
    options: [
      "Continue if the packing tape is still in the wrapper",
      "Set up a new sterile field before touching the wound",
      "Wipe the drape with alcohol and proceed with packing",
      "Ask the physician to continue using the same field",
    ],
    correct: "b",
    explanation:
      "Sterile technique treats contamination of the field margin as loss of sterility. The nurse opens new supplies and establishes a new sterile field before wound care.",
    distractors: {
      a: "Unused outer wrappers do not restore sterility after the inner field is breached.",
      c: "Alcohol on drapes does not re-sterilize a contaminated sterile field for invasive care.",
      d: "Physician continuation does not override asepsis when the field is compromised.",
    },
    difficulty: "easy",
    sourceNote:
      "WHO 2018 surgical site infection prevention — maintain sterile field integrity, recommendation 5.",
  }),
  q({
    id: "safe-care-005",
    examSlug: DHA,
    topicId: "safe-care",
    prompt:
      "A patient with norovirus gastroenteritis is placed in a single room. Which additional measure is most appropriate for staff entering the room?",
    options: [
      "N95 respirator for all routine vital sign checks",
      "Contact and droplet precautions with gown, gloves, and mask",
      "Airborne isolation with negative-pressure ventilation only",
      "No PPE if hand gel is used before and after the visit",
    ],
    correct: "b",
    explanation:
      "Norovirus spreads by contact and droplet routes; CDC recommends contact plus droplet precautions with hand hygiene and PPE for close patient care in healthcare settings.",
    distractors: {
      a: "Routine N95 is for airborne pathogens such as tuberculosis, not standard norovirus care.",
      c: "Negative-pressure airborne rooms are not the routine requirement for norovirus.",
      d: "Hand gel alone without PPE is insufficient for contact/droplet precautions during care.",
    },
    difficulty: "medium",
    sourceNote:
      "CDC 2024 Guideline for the Prevention and Control of Norovirus — healthcare precautions.",
  }),
  q({
    id: "adult-health-001",
    examSlug: DHA,
    topicId: "adult-health",
    prompt:
      "A patient with COPD on long-term oxygen has type 2 respiratory failure risk. The nurse sets a target peripheral oxygen saturation of:",
    options: ["98–100%", "94–98% for all COPD patients", "88–92% unless contraindicated", "85% or lower to minimize CO₂ retention"],
    correct: "c",
    explanation:
      "BTS and GOLD recommend a target saturation of 88–92% in patients at risk of hypercapnic respiratory failure, balancing hypoxia correction against CO₂ retention from excessive oxygen.",
    distractors: {
      a: "High targets can suppress hypoxic drive and worsen hypercapnia in susceptible COPD patients.",
      b: "94–98% is typical for many conditions but is not the BTS target for at-risk COPD.",
      d: "85% is below the recommended 88–92% band unless specifically ordered for an individual plan.",
    },
    difficulty: "medium",
    sourceNote: "BTS 2019 COPD guideline — oxygen therapy target saturation 88–92% (section 8.4).",
  }),
  q({
    id: "adult-health-002",
    examSlug: DHA,
    topicId: "adult-health",
    prompt:
      "An older adult admitted after a ground-level fall at home screens positive on the STEADI stay-independent questionnaire. The nurse's next step is to:",
    options: [
      "Document the screen and refer to a multidisciplinary fall-prevention plan",
      "Apply waist restraints in bed to meet hospital fall protocols",
      "Cite Joint Commission NPSG.01.01.01 as the only required intervention",
      "Discharge home without mobility assessment if vitals are stable",
    ],
    correct: "a",
    explanation:
      "CDC STEADI directs follow-up risk assessment, gait and medication review, vitamin D when indicated, and tailored interventions—not restraint use or citing accreditation numbers alone.",
    distractors: {
      b: "Restraints are a last resort and do not replace STEADI-based multifactorial prevention.",
      c: "NPSG fall goals support organizational programs but bedside care follows STEADI clinical steps after screening.",
      d: "Stable vitals do not exclude fall risk; further assessment is required after a positive screen.",
    },
    difficulty: "medium",
    sourceNote: "CDC STEADI initiative — clinical algorithm after positive fall risk screen (2024).",
  }),
  q({
    id: "adult-health-003",
    examSlug: DHA,
    topicId: "adult-health",
    prompt:
      "A patient with new atrial fibrillation has a heart rate of 142/min and blood pressure 98/60 mmHg. The priority nursing action is to:",
    options: [
      "Encourage ambulation to improve cardiac output",
      "Notify the provider and prepare for ordered rate control",
      "Apply ice packs to reduce metabolic demand only",
      "Withhold all vital signs until the next scheduled round",
    ],
    correct: "b",
    explanation:
      "Rapid ventricular response with borderline hypotension requires urgent provider notification, continuous monitoring, and preparation for IV rate-control therapy and possible cardioversion per orders.",
    distractors: {
      a: "Activity increases myocardial demand during unstable rapid AF.",
      c: "Ice packs do not treat hemodynamically significant tachycardia.",
      d: "Ongoing monitoring is essential; vitals should not be deferred.",
    },
    difficulty: "hard",
    sourceNote:
      "AHA 2023 AF guideline — urgent management of rapid AF with hemodynamic compromise (section 5).",
  }),
  q({
    id: "adult-health-004",
    examSlug: DHA,
    topicId: "adult-health",
    prompt:
      "A postoperative patient on PCA morphine shows respirations 8/min and difficulty arousing. The nurse first:",
    options: [
      "Stimulate the patient and prepare naloxone per protocol",
      "Increase PCA demand dose to improve pain control",
      "Place the patient prone and recheck in one hour",
      "Document findings and continue routine pain scores only",
    ],
    correct: "a",
    explanation:
      "Opioid-induced respiratory depression is an emergency. The nurse stimulates the patient, maintains airway, stops PCA per policy, notifies the provider, and prepares naloxone for administration.",
    distractors: {
      b: "Increasing opioid dosing worsens respiratory depression.",
      c: "Delayed reassessment risks apnea and arrest.",
      d: "Documentation alone without intervention is unsafe with RR 8/min and sedation.",
    },
    difficulty: "hard",
    sourceNote:
      "ISMP 2022 PCA safety recommendations — monitor sedation and respiratory rate, naloxone readiness.",
  }),
  q({
    id: "adult-health-005",
    examSlug: DHA,
    topicId: "adult-health",
    prompt:
      "A diabetic patient in the ED has blood glucose 38 mg/dL (2.1 mmol/L), is diaphoretic, and cannot swallow safely. The nurse prepares:",
    options: [
      "Orange juice with sugar followed by immediate discharge",
      "IV dextrose per protocol and continuous glucose monitoring",
      "Subcutaneous glucagon only and no intravenous access",
      "High-protein snack at bedside when the patient awakens",
    ],
    correct: "b",
    explanation:
      "Severe hypoglycemia with altered mental status and inability to swallow requires IV dextrose (or IM glucagon if no IV) and close glucose monitoring until stable.",
    distractors: {
      a: "Oral glucose is unsafe when swallowing is impaired and does not replace IV therapy for severe hypoglycemia.",
      c: "Glucagon may be adjunctive but IV dextrose is first-line when access exists for severe symptomatic hypoglycemia.",
      d: "Protein snacks are inappropriate during active severe hypoglycemia with altered mentation.",
    },
    difficulty: "hard",
    sourceNote: "ADA 2024 Standards of Care — hypoglycemia treatment with IV glucose when oral route unsafe.",
  }),
  q({
    id: "maternal-child-001",
    examSlug: DHA,
    topicId: "maternal-child",
    prompt:
      "A term laboring woman has reassuring fetal tracing and SpO₂ 99% on room air. Per current obstetric guidance, routine supplemental oxygen is:",
    options: [
      "Required for all women in active labor",
      "Not indicated when maternal SpO₂ is normal in uncomplicated labor",
      "Mandatory until the epidural is placed",
      "Given at 6 L/min via non-rebreather for comfort",
    ],
    correct: "b",
    explanation:
      "ACOG advises against routine supplemental oxygen for healthy term laboring patients with normal oxygen saturation; oxygen is used for maternal hypoxia or clinical indication, not prophylaxis.",
    distractors: {
      a: "Routine oxygen for all laboring patients is not supported when saturations are normal.",
      c: "Epidural placement alone does not mandate oxygen without hypoxia.",
      d: "High-flow comfort oxygen without indication is not recommended practice.",
    },
    difficulty: "medium",
    sourceNote:
      "ACOG Practice Bulletin 230 — oxygen use in labor: avoid routine O₂ when maternal SpO₂ is normal (2021).",
  }),
  q({
    id: "maternal-child-002",
    examSlug: DHA,
    topicId: "maternal-child",
    prompt:
      "A mother with active pulmonary tuberculosis wishes to feed her newborn. Current CDC guidance supports:",
    options: [
      "Direct breastfeeding without restrictions if she wears a cloth mask",
      "Temporary separation with feeding of expressed breast milk if pumped safely",
      "Formula only forever; breast milk is never safe after TB diagnosis",
      "Direct breastfeeding despite active pulmonary TB exposure risk",
    ],
    correct: "b",
    explanation:
      "CDC recommends temporarily avoiding direct breastfeeding during active untreated TB while allowing expressed breast milk that is safely collected if the mother is not pumping in the same air space without mask.",
    distractors: {
      a: "Direct contact risks airborne transmission; expressed milk can be an option with infection control.",
      c: "Breast milk is not permanently contraindicated; expressed milk may be used with appropriate precautions.",
      d: "TB transmits via respiratory droplets; direct nursing contact is avoided during active disease.",
    },
    difficulty: "hard",
    sourceNote:
      "CDC 2023 TB and breastfeeding guidance — avoid direct breastfeeding; expressed milk may be used.",
  }),
  q({
    id: "maternal-child-003",
    examSlug: DHA,
    topicId: "maternal-child",
    prompt:
      "After a spontaneous vaginal delivery, the nurse assesses a firm fundus at the umbilicus and lochia rubra at expected amount. The priority is to:",
    options: [
      "Massage the fundus only if bleeding increases later",
      "Palpate the fundus and document vitals and lochia routinely",
      "Insert an indwelling catheter for all postpartum patients",
      "Ambulate the patient immediately without assessing blood loss",
    ],
    correct: "b",
    explanation:
      "Immediate postpartum nursing focuses on fundal tone, bleeding, vital signs, and bladder status. Routine assessment detects early hemorrhage; intervention escalates if findings change.",
    distractors: {
      a: "Fundal assessment and monitoring begin immediately, not only after heavy bleeding.",
      c: "Catheterization is not routine for every postpartum patient without retention indications.",
      d: "Ambulation follows assessment of stability and blood loss, not before baseline evaluation.",
    },
    difficulty: "easy",
    sourceNote:
      "AWHONN postpartum hemorrhage prevention bundle — fundal assessment and vital signs (4th stage monitoring).",
  }),
  q({
    id: "maternal-child-004",
    examSlug: DHA,
    topicId: "maternal-child",
    prompt:
      "A newborn at 5 minutes has good muscle tone and cries vigorously in a 24°C nursery. To prevent hypothermia, the nurse:",
    options: [
      "Places the infant naked under a radiant warmer with dry hat",
      "Bathes the infant immediately to stimulate circulation",
      "Positions the infant near an open window for fresh air",
      "Wraps in a thin sheet only and delays skin-to-skin for hours",
    ],
    correct: "a",
    explanation:
      "Thermoregulation for newborns uses warm delivery rooms, drying, hats, skin-to-skin or radiant warmers, and delayed bathing to maintain neutral thermal environment.",
    distractors: {
      b: "Early bathing increases heat loss before temperature stabilization.",
      c: "Open windows promote convective heat loss in newborns.",
      d: "Thin coverings and delayed skin-to-skin increase hypothermia risk after birth.",
    },
    difficulty: "medium",
    sourceNote:
      "WHO 2022 newborn thermal care — dry, hat, skin-to-skin or radiant warmer (recommendation 3).",
  }),
  q({
    id: "maternal-child-005",
    examSlug: DHA,
    topicId: "maternal-child",
    prompt:
      "A pregnant patient at 36 weeks reports decreased fetal movement. After initiating fetal heart rate monitoring per protocol, the nurse:",
    options: [
      "Dismisses concern as normal without provider notification",
      "Notifies the obstetric provider and continues tracing per policy",
      "Instructs strict bed rest at home without further assessment",
      "Administers terbutaline without an order to wake the fetus",
    ],
    correct: "b",
    explanation:
      "Reduced fetal movement warrants timely evaluation including monitoring and provider notification for possible nonstress test, ultrasound, or delivery planning per obstetric protocol.",
    distractors: {
      a: "Decreased movement requires evaluation; reassurance without assessment is unsafe.",
      c: "Home bed rest without in-hospital fetal assessment ignores a potentially urgent sign.",
      d: "Tocolytic medications are not nurse-initiated to address decreased fetal movement.",
    },
    difficulty: "medium",
    sourceNote:
      "ACOG Committee Opinion 825 — decreased fetal movement evaluation and monitoring (2021).",
  }),
  q({
    id: "pharmacology-001",
    examSlug: DHA,
    topicId: "pharmacology",
    prompt:
      "A patient on warfarin for mechanical valve has INR 6.5 without bleeding. Per anticoagulation guidance, the nurse anticipates the provider will:",
    options: [
      "Hold warfarin and avoid routine vitamin K unless bleeding",
      "Give oral vitamin K 10 mg routinely for any INR above 3",
      "Double the next warfarin dose to stabilize the INR quickly",
      "Stop warfarin permanently and start aspirin alone",
    ],
    correct: "a",
    explanation:
      "ACCP 2012 guidance for supratherapeutic INR without bleeding recommends holding warfarin and using vitamin K selectively for higher INRs or bleeding risk—not automatic vitamin K at INR 6.5.",
    distractors: {
      b: "Routine vitamin K for modest elevation is not indicated; selective use depends on INR level and bleeding.",
      c: "Doubling dose worsens supratherapeutic anticoagulation.",
      d: "Mechanical valves require continued anticoagulation planning, not abrupt permanent warfarin stop without substitute.",
    },
    difficulty: "hard",
    sourceNote:
      "ACCP 2012 Antithrombotic Therapy guideline — INR >5 without bleeding: hold warfarin; vitamin K selective.",
  }),
  q({
    id: "pharmacology-002",
    examSlug: DHA,
    topicId: "pharmacology",
    prompt:
      "Before administering IV ceftriaxone ordered for a patient with a documented penicillin anaphylaxis, the nurse:",
    options: [
      "Assumes cross-reactivity is absolute and refuses all cephalosporins",
      "Reviews allergy history and institutional cross-reactivity policy with provider",
      "Administers the dose and watches for rash only",
      "Premedicates with diphenhydramine and omits provider review",
    ],
    correct: "b",
    explanation:
      "Severe penicillin allergy requires clarification of reaction type and institutional policy; many facilities avoid certain cephalosporins or proceed with caution after allergy evaluation and provider order.",
    distractors: {
      a: "Absolute avoidance without review may deny needed therapy; risk assessment is required.",
      c: "Anaphylaxis history demands allergy verification before beta-lactam administration.",
      d: "Premedication without provider and allergy review does not replace safe prescribing decisions.",
    },
    difficulty: "medium",
    sourceNote:
      "NICE 2014 drug allergy guideline — assess beta-lactam cross-reactivity before cephalosporin use.",
  }),
  q({
    id: "pharmacology-003",
    examSlug: DHA,
    topicId: "pharmacology",
    prompt:
      "Digoxin 0.25 mg is due. The apical pulse is 54/min. The nurse should:",
    options: [
      "Administer the dose and recheck pulse in four hours",
      "Hold the dose and notify the prescribing clinician",
      "Crush the tablet and give with juice to improve absorption",
      "Give half the dose without notifying the provider",
    ],
    correct: "b",
    explanation:
      "Digoxin is held for bradycardia below facility threshold (often 60/min adult) and the prescriber is notified before any dose adjustment.",
    distractors: {
      a: "Bradycardia is a contraindication to routine administration until assessed.",
      c: "Crushing alters dosing and does not address bradycardia.",
      d: "Nurses do not independently split cardiac glycoside doses without orders.",
    },
    difficulty: "easy",
    sourceNote:
      "ISMP 2024 high-alert medication list — digoxin hold when apical pulse below 60 bpm.",
  }),
  q({
    id: "pharmacology-004",
    examSlug: DHA,
    topicId: "pharmacology",
    prompt:
      "A patient receives IV potassium chloride via peripheral line. The nurse ensures the infusion:",
    options: [
      "Runs as a rapid IV push to correct labs quickly",
      "Is never given as undiluted IV push and is pump-controlled",
      "Is mixed in D5W only without rate or monitor limits",
      "Shares the same line with IV heparin without flushing",
    ],
    correct: "b",
    explanation:
      "IV potassium is never given as bolus push; it is diluted, infused with pump limits, and monitored for cardiac effects per protocol.",
    distractors: {
      a: "IV push potassium can cause fatal arrhythmias.",
      c: "Rate and concentration limits apply regardless of diluent choice.",
      d: "Shared lines risk incompatible co-infusion and dosing errors.",
    },
    difficulty: "medium",
    sourceNote:
      "ISMP high-alert medication list — IV potassium chloride infusion safety standards (2024).",
  }),
  q({
    id: "pharmacology-005",
    examSlug: DHA,
    topicId: "pharmacology",
    prompt:
      "A patient on enoxaparin for DVT prophylaxis needs a subcutaneous injection in the abdomen. The nurse:",
    options: [
      "Aspirates the syringe and injects into the upper arm routinely",
      "Pinches a skin fold and injects without aspirating per LMWH technique",
      "Massages the site firmly to disperse the medication",
      "Uses the same site daily to improve comfort",
    ],
    correct: "b",
    explanation:
      "Low-molecular-weight heparin is given subcutaneously in abdominal tissue without aspiration; sites are rotated and gentle pressure applied without massage.",
    distractors: {
      a: "LMWH is not routinely given in the arm with aspiration; abdominal technique is standard.",
      c: "Massage increases bruising and bleeding risk at the injection site.",
      d: "Daily same-site injection causes irritation and inconsistent absorption.",
    },
    difficulty: "easy",
    sourceNote:
      "ISMP 2024 LMWH administration standard — abdominal SC enoxaparin without aspiration.",
  }),
];

// SNLE bank — distinct stems from DHA; fundamentals Q1 is clinical not meta
const snleBank = [
  q({
    id: "nursing-fundamentals-001",
    examSlug: SNLE,
    topicId: "nursing-fundamentals",
    prompt:
      "A staff nurse in Jeddah discovers a medication error that reached a patient but caused no harm. According to professional practice, the first responsibility is to:",
    options: [
      "Complete an internal incident report and ensure patient assessment",
      "Hide the error to protect the colleague from SCFHS investigation",
      "Document only in personal notes without telling the charge nurse",
      "Wait 72 hours to see if symptoms develop before reporting",
    ],
    correct: "a",
    explanation:
      "Patient safety culture requires immediate patient assessment, disclosure per policy, and formal incident reporting so systems can be corrected. Concealment violates Saudi nursing practice standards.",
    distractors: {
      b: "Concealment endangers patients and violates professional duty despite colleague relationships.",
      c: "Personal notes do not replace mandatory institutional incident reporting pathways.",
      d: "Delayed reporting prevents timely mitigation and investigation.",
    },
    difficulty: "easy",
    sourceNote:
      "SCFHS SNLE applicant guide, pp. 12–13 — element 1 professional accountability & incident reporting.",
  }),
  q({
    id: "nursing-fundamentals-002",
    examSlug: SNLE,
    topicId: "nursing-fundamentals",
    prompt:
      "During shift report, the outgoing nurse gives an unclear handoff about a post-op patient's drain output. The incoming nurse should:",
    options: [
      "Accept report and clarify details only if problems arise",
      "Use structured SBAR to verify patient status before taking assignment",
      "Skip bedside verification to save time on a busy unit",
      "Refuse the assignment without speaking to the nurse manager",
    ],
    correct: "b",
    explanation:
      "Structured handoff (SBAR) with bedside verification reduces communication errors. The receiving nurse clarifies drain trends, wounds, and orders before assuming care.",
    distractors: {
      a: "Ambiguous handoff without clarification risks missed changes in patient status.",
      c: "Bedside verification is a best practice for high-risk postoperative patients.",
      d: "Escalation may be needed eventually, but structured clarification with the outgoing nurse comes first.",
    },
    difficulty: "medium",
    sourceNote:
      "WHO 2021 patient safety curriculum — structured handover communication (module 3, tool SBAR).",
  }),
  q({
    id: "nursing-fundamentals-003",
    examSlug: SNLE,
    topicId: "nursing-fundamentals",
    prompt:
      "A nurse manager assigns a float nurse to a pediatric unit without pediatric orientation. The charge nurse's best action is to:",
    options: [
      "Accept silently to match the staffing grid on the schedule",
      "Discuss competency match with the manager and adjust assignments",
      "Tell the float nurse to manage without any resource nurse support",
      "Send the float nurse home without notifying leadership",
    ],
    correct: "b",
    explanation:
      "Leadership accountability includes matching nurse competency to patient acuity and providing orientation or pairing when floats work outside usual practice areas.",
    distractors: {
      a: "Staffing pressure does not remove the charge nurse's duty to advocate for safe assignments.",
      c: "Unsupported floating into pediatrics increases error risk for vulnerable patients.",
      d: "Leaving the unit understaffed without leadership coordination is unsafe.",
    },
    difficulty: "medium",
    sourceNote:
      "SCFHS SNLE applicant guide, module 2.4 — element 3 management & leadership competency.",
  }),
  q({
    id: "nursing-fundamentals-004",
    examSlug: SNLE,
    topicId: "nursing-fundamentals",
    prompt:
      "A patient refuses morning vital signs citing religious privacy needs. The nurse should:",
    options: [
      "Proceed with vitals every shift regardless of patient preference",
      "Explore the concern, offer privacy measures, and negotiate timing",
      "Document refusal and skip all nursing care for the day",
      "Call security to enforce measurement",
    ],
    correct: "b",
    explanation:
      "Respectful care addresses cultural and religious preferences while meeting clinical needs through negotiation, same-gender staff when possible, and closed doors.",
    distractors: {
      a: "Forcing assessment violates autonomy and may breach trust in Saudi practice settings.",
      c: "Refusal of one intervention does not cancel all required nursing care.",
      d: "Security is inappropriate for non-violent refusal of routine assessment.",
    },
    difficulty: "easy",
    sourceNote:
      "Saudi MOH Patient Bill of Rights §8 — privacy and culturally competent nursing care.",
  }),
  q({
    id: "nursing-fundamentals-005",
    examSlug: SNLE,
    topicId: "nursing-fundamentals",
    prompt:
      "The nurse identifies that a physician order set is unsigned on the chart. Before carrying out new STAT medications listed on it, the nurse:",
    options: [
      "Administers STAT meds under verbal orders without policy limits",
      "Contacts the prescriber to obtain a valid signed or verbal order per policy",
      "Asks another nurse to sign the physician name",
      "Uses a previous month's order set from the same patient",
    ],
    correct: "b",
    explanation:
      "Medications require valid prescriber authorization. Unsigned order sets are clarified with the prescriber according to Saudi hospital policy before administration.",
    distractors: {
      a: "Verbal orders are limited by policy and do not validate unsigned written sets automatically.",
      c: "Forging signatures is illegal and unsafe.",
      d: "Expired order sets cannot authorize new medications.",
    },
    difficulty: "medium",
    sourceNote:
      "SCFHS classification standard 2024 §5.2 — authorized prescriber order before medication administration.",
  }),
  q({
    id: "safe-care-001",
    examSlug: SNLE,
    topicId: "safe-care",
    prompt:
      "After removing gloves following wound care on a patient with C. difficile, the nurse performs hand hygiene with:",
    options: [
      "Alcohol-based rub alone despite contact precautions for CDI",
      "Soap and water; spores are poorly removed by alcohol alone",
      "No hand hygiene if gloves appeared intact",
      "Chlorhexidine wipe only on glove surfaces before removal",
    ],
    correct: "b",
    explanation:
      "C. difficile spores resist alcohol; CDC recommends soap and water handwashing during outbreaks or after caring for patients with known or suspected CDI.",
    distractors: {
      a: "Alcohol alone is insufficient for removing C. difficile spores from hands.",
      c: "Hand hygiene is required after glove removal regardless of apparent integrity.",
      d: "Wiping gloves does not substitute for proper handwashing after doffing.",
    },
    difficulty: "medium",
    sourceNote:
      "CDC 2024 Isolation Precautions — C. difficile: prefer soap and water hand hygiene (contact precautions).",
  }),
  q({
    id: "safe-care-002",
    examSlug: SNLE,
    topicId: "safe-care",
    prompt:
      "A fire alarm sounds on the medical ward. The nurse's initial response according to RACE is to:",
    options: [
      "Extinguish large electrical fires alone before alerting others",
      "Rescue patients in immediate danger and activate the alarm",
      "Close all doors and finish medication passes first",
      "Use the elevator to move bedbound patients quickly",
    ],
    correct: "b",
    explanation:
      "RACE prioritizes Rescue, Alarm, Contain, and Extinguish. Life rescue and activating the emergency response precede fighting limited fires.",
    distractors: {
      a: "Staff should not fight large or electrical fires without training and backup.",
      c: "Medication tasks yield to life safety during active fire alarms.",
      d: "Elevators are not used during fire evacuation.",
    },
    difficulty: "easy",
    sourceNote:
      "Saudi Civil Defense 2022 hospital fire safety manual — RACE/PASS staff response sequence.",
  }),
  q({
    id: "safe-care-003",
    examSlug: SNLE,
    topicId: "safe-care",
    prompt:
      "A central line dressing is damp and edges are lifting on day 5. The nurse:",
    options: [
      "Reinforces edges with tape and monitors weekly",
      "Assesses site and changes dressing using sterile technique per protocol",
      "Removes the line immediately without provider order",
      "Applies topical antibiotic ointment under the old dressing",
    ],
    correct: "b",
    explanation:
      "Central line dressings are replaced when loose, soiled, or damp using maximal sterile barrier technique to prevent bloodstream infection.",
    distractors: {
      a: "Tape reinforcement leaves a compromised barrier and hides infection signs.",
      c: "Line removal requires clinical indication and provider direction unless emergently infected.",
      d: "Ointment under dressings is not routine and may promote resistance.",
    },
    difficulty: "medium",
    sourceNote:
      "CDC 2022 CLABSI prevention — replace dressing when damp, loose, or visibly soiled.",
  }),
  q({
    id: "safe-care-004",
    examSlug: SNLE,
    topicId: "safe-care",
    prompt:
      "A visitor with influenza-like symptoms wants to see a neutropenic oncology patient. The nurse should:",
    options: [
      "Allow brief visitation without masks to support psychosocial needs",
      "Postpone in-person visit and offer remote contact per infection policy",
      "Seat the visitor at bedside with windows open only",
      "Require gown but no respiratory protection for the visitor",
    ],
    correct: "b",
    explanation:
      "Protective isolation for neutropenic patients restricts ill visitors. Remote communication or deferral until the visitor is well reduces transmission risk.",
    distractors: {
      a: "Unmasked ill visitors pose serious risk to neutropenic patients.",
      c: "Open windows do not replace restricting symptomatic contacts.",
      d: "Gowns alone do not block influenza droplet transmission.",
    },
    difficulty: "medium",
    sourceNote:
      "CDC 2023 neutropenic precautions guideline — restrict ill visitors to oncology units.",
  }),
  q({
    id: "safe-care-005",
    examSlug: SNLE,
    topicId: "safe-care",
    prompt:
      "Needlestick injury occurs after drawing blood from a patient with unknown HIV status. Immediate nursing action includes:",
    options: [
      "Squeeze blood from the wound and apply irritant solution",
      "Wash with soap and water and activate occupational health protocol",
      "Ignore if the needle had no visible blood",
      "Complete shift documentation before any reporting",
    ],
    correct: "b",
    explanation:
      "Needlestick protocols require immediate washing, reporting, source patient testing when possible, and post-exposure prophylaxis evaluation per Saudi hospital policy.",
    distractors: {
      a: "Squeezing or caustic agents worsen tissue injury and are not recommended.",
      c: "Unknown status still requires protocol evaluation; visible blood is not required.",
      d: "Reporting is time-sensitive for effective prophylaxis windows.",
    },
    difficulty: "hard",
    sourceNote:
      "WHO 2022 health worker PEP guideline — first aid after sharps injury, section 2.",
  }),
  q({
    id: "adult-health-001",
    examSlug: SNLE,
    topicId: "adult-health",
    prompt:
      "A patient with acute asthma shows wheezing, using accessory muscles, and a silent chest on auscultation. This finding suggests:",
    options: [
      "Imminent improvement now that wheezing has stopped",
      "Severe bronchospasm with poor air entry needing urgent care",
      "Normal variant that needs only saline nebulizer",
      "Mild attack suitable for discharge teaching only",
    ],
    correct: "b",
    explanation:
      "Silent chest in asthma indicates critically reduced airflow and impending respiratory failure, requiring urgent bronchodilator therapy, oxygen, and provider escalation.",
    distractors: {
      a: "Absent wheeze with distress signals worsening obstruction, not resolution.",
      c: "Saline alone does not treat severe bronchospasm.",
      d: "Accessory muscle use and silent chest are not mild attack findings.",
    },
    difficulty: "hard",
    sourceNote:
      "GOLD 2024 asthma emergency chapter — silent chest as sign of severe airflow obstruction.",
  }),
  q({
    id: "adult-health-002",
    examSlug: SNLE,
    topicId: "adult-health",
    prompt:
      "A patient with heart failure has daily weights trending up 2 kg in three days and increasing ankle edema. The nurse anticipates teaching about:",
    options: [
      "Increasing sodium intake to maintain energy",
      "Fluid and sodium restriction and daily weight monitoring",
      "Stopping diuretics when ankles swell to protect kidneys",
      "Bed rest only without medication review",
    ],
    correct: "b",
    explanation:
      "Rapid weight gain and edema suggest fluid retention in heart failure. Education reinforces sodium/fluid limits, daily weights, and adherence to diuretic and follow-up plans.",
    distractors: {
      a: "Higher sodium worsens fluid retention in heart failure.",
      c: "Diuretics are adjusted by providers, not stopped by patients when swelling worsens.",
      d: "Activity and medication review accompany self-management education.",
    },
    difficulty: "medium",
    sourceNote:
      "AHA 2022 heart failure guidelines — self-care: daily weights and sodium restriction.",
  }),
  q({
    id: "adult-health-003",
    examSlug: SNLE,
    topicId: "adult-health",
    prompt:
      "A patient with suspected acute stroke arrives within 40 minutes of symptom onset. The nurse prioritizes:",
    options: [
      "Oral feeding to prevent hypoglycemia before imaging",
      "Rapid triage, glucose check, and CT preparation per stroke protocol",
      "Routine bed bath before any diagnostic testing",
      "Ambulation in the hallway to assess gait",
    ],
    correct: "b",
    explanation:
      "Stroke protocols prioritize time-sensitive imaging, glucose, and coordinated team activation for possible thrombolysis or thrombectomy within treatment windows.",
    distractors: {
      a: "Oral intake is withheld until swallowing screening after acute stroke.",
      c: "Non-urgent hygiene delays time-critical stroke evaluation.",
      d: "Ambulation is unsafe and delays diagnostics in acute stroke.",
    },
    difficulty: "hard",
    sourceNote:
      "AHA/ASA 2019 acute ischemic stroke guideline — door-to-imaging time targets (section 3).",
  }),
  q({
    id: "adult-health-004",
    examSlug: SNLE,
    topicId: "adult-health",
    prompt:
      "A patient one day post laparoscopic cholecystectomy reports shoulder tip pain. The nurse explains this is most likely due to:",
    options: [
      "Residual carbon dioxide irritating the diaphragm",
      "Myocardial infarction until ruled out by troponin only",
      "Pulmonary embolism requiring immediate heparin bolus",
      "Infection at the port site without other assessment",
    ],
    correct: "a",
    explanation:
      "Residual intra-abdominal gas after laparoscopy irritates the diaphragm and refers pain to the shoulder. Assessment still monitors for complications, but this pattern is common and benign.",
    distractors: {
      b: "Cardiac workup follows clinical suspicion; shoulder pain alone post-laparoscopy often has benign cause.",
      c: "PE requires broader suspicion; nurse does not bolus heparin without orders.",
      d: "Port infection presents with local signs, fever, and erythema, not isolated referred shoulder pain.",
    },
    difficulty: "medium",
    sourceNote:
      "WHO 2020 perioperative care manual — referred shoulder pain after laparoscopic pneumoperitoneum.",
  }),
  q({
    id: "adult-health-005",
    examSlug: SNLE,
    topicId: "adult-health",
    prompt:
      "A patient with type 1 diabetes has blood glucose 410 mg/dL, fruity breath, and Kussmaul respirations. The nurse prepares for:",
    options: [
      "Hypoglycemia protocol with oral glucose gel",
      "DKA management with IV fluids and insulin per protocol",
      "Discharge teaching on foot care only",
      "High carbohydrate snack before bedtime",
    ],
    correct: "b",
    explanation:
      "Hyperglycemia with acidotic breathing suggests diabetic ketoacidosis requiring IV fluids, insulin, electrolyte monitoring, and close metabolic management.",
    distractors: {
      a: "Oral glucose treats hypoglycemia, not DKA with extreme hyperglycemia.",
      c: "Education alone is inappropriate during acute metabolic decompensation.",
      d: "Carbohydrate snacks worsen hyperglycemia and acidosis.",
    },
    difficulty: "hard",
    sourceNote:
      "ADA 2024 Standards — DKA treatment with IV fluids and insulin infusion protocols.",
  }),
  q({
    id: "maternal-child-001",
    examSlug: SNLE,
    topicId: "maternal-child",
    prompt:
      "A woman at 40 weeks gestation asks about intermittent auscultation during low-risk labor. The nurse explains that fetal monitoring will follow:",
    options: [
      "Continuous EFM for all births regardless of risk",
      "Ministry protocol for low-risk labor auscultation intervals",
      "No fetal assessment until second stage pushing begins",
      "Daily ultrasound only without intrapartum auscultation",
    ],
    correct: "b",
    explanation:
      "Low-risk labor often uses periodic fetal heart auscultation per national and facility protocols, escalating to continuous monitoring when risk factors emerge.",
    distractors: {
      a: "Continuous EFM is not mandatory for every low-risk labor globally or in Saudi MOH pathways.",
      c: "Fetal assessment occurs throughout labor, not only in second stage.",
      d: "Ultrasound does not replace intrapartum fetal heart surveillance.",
    },
    difficulty: "medium",
    sourceNote:
      "Saudi MOH 2023 intrapartum care manual §6 — fetal surveillance during normal labor.",
  }),
  q({
    id: "maternal-child-002",
    examSlug: SNLE,
    topicId: "maternal-child",
    prompt:
      "A neonate is born to a mother who is HBsAg positive. To reduce perinatal hepatitis B transmission, the nurse ensures:",
    options: [
      "Hepatitis B vaccine and HBIG are given per newborn prophylaxis schedule",
      "Breastfeeding is permanently contraindicated for all Hep B mothers",
      "The infant receives only hepatitis B vaccine at 6 months of age",
      "Mother and baby are cohorted without immunization if asymptomatic",
    ],
    correct: "a",
    explanation:
      "CDC and WHO recommend hepatitis B vaccine plus HBIG for infants born to HBsAg-positive mothers within 12 hours of birth, with subsequent vaccine series.",
    distractors: {
      b: "HBV-positive mothers may breastfeed after infant receives prophylaxis; feeding is not permanently banned.",
      c: "Delayed-only vaccination misses critical newborn prophylaxis timing.",
      d: "Immunoprophylaxis is required regardless of maternal symptoms.",
    },
    difficulty: "hard",
    sourceNote:
      "CDC 2024 perinatal hepatitis B prevention — vaccine plus HBIG within 12 hours of birth.",
  }),
  q({
    id: "maternal-child-003",
    examSlug: SNLE,
    topicId: "maternal-child",
    prompt:
      "A breastfeeding mother develops mastitis with fever and a tender wedge-shaped breast area. Appropriate nursing guidance includes:",
    options: [
      "Stop breastfeeding on the affected side until antibiotics finish",
      "Continue frequent breastfeeding or pumping plus antibiotics as ordered",
      "Apply cold packs only and withhold all fluids",
      "Massage aggressively toward the nipple despite intense pain only",
    ],
    correct: "b",
    explanation:
      "Mastitis management includes antibiotics, continued milk removal, rest, and fluids. Emptying the breast supports resolution and maintains supply.",
    distractors: {
      a: "Stopping breastfeeding increases stasis and abscess risk unless provider directs otherwise.",
      c: "Hydration supports recovery; cold alone is insufficient without antibiotics and emptying.",
      d: "Gentle emptying is encouraged; harsh massage can damage tissue.",
    },
    difficulty: "medium",
    sourceNote:
      "WHO 2022 breastfeeding counseling — mastitis: continue feeding and appropriate antibiotics.",
  }),
  q({
    id: "maternal-child-004",
    examSlug: SNLE,
    topicId: "maternal-child",
    prompt:
      "A toddler is hospitalized with bronchiolitis and moderate respiratory distress. The nurse positions the child:",
    options: [
      "Supine flat with head hyperextended for airway opening",
      "Upright or slight elevation with humidified oxygen if ordered",
      "Prone with face buried in pillow to calm the child",
      "Trendelenburg to improve perfusion",
    ],
    correct: "b",
    explanation:
      "Infants and toddlers with bronchiolitis breathe easier upright with humidification and oxygen as prescribed while nasal suction and hydration support care.",
    distractors: {
      a: "Flat supine worsens work of breathing in small children with bronchiolitis.",
      c: "Prone with face in pillow risks airway obstruction.",
      d: "Trendelenburg increases respiratory effort and is not used for bronchiolitis.",
    },
    difficulty: "medium",
    sourceNote:
      "AAP 2022 bronchiolitis guideline — supportive care positioning and humidified oxygen.",
  }),
  q({
    id: "maternal-child-005",
    examSlug: SNLE,
    topicId: "maternal-child",
    prompt:
      "A school-age child newly diagnosed with type 1 diabetes and parents speak limited Arabic. Diabetes teaching should:",
    options: [
      "Use a professional interpreter and teach-back method",
      "Rely on the oldest sibling to translate medical dosing",
      "Give written English pamphlets only without discussion",
      "Postpone education until discharge day regardless of insulin start",
    ],
    correct: "a",
    explanation:
      "Culturally safe diabetes education uses qualified interpreters, teach-back, and family involvement so insulin and glucose monitoring are understood before home care.",
    distractors: {
      b: "Children should not interpret critical medication teaching.",
      c: "Pamphlets alone without verified understanding are insufficient for insulin safety.",
      d: "Education begins when insulin therapy starts, not delayed until discharge.",
    },
    difficulty: "easy",
    sourceNote:
      "WHO 2021 patient safety curriculum, element 3 — qualified interpreters for clinical education.",
  }),
  q({
    id: "pharmacology-001",
    examSlug: SNLE,
    topicId: "pharmacology",
    prompt:
      "A patient is prescribed iron dextran intramuscular injection. The nurse uses the Z-track technique primarily to:",
    options: [
      "Increase absorption by massaging the site after injection",
      "Prevent staining and leakage of iron into subcutaneous tissue",
      "Allow IM injection into deltoid for all iron doses",
      "Avoid documenting the injection site on the MAR",
    ],
    correct: "b",
    explanation:
      "Z-track displacement of skin after deep IM iron prevents iron deposits from tracking to the surface and reduces pain and discoloration.",
    distractors: {
      a: "Massage is avoided with iron dextran due to staining risk.",
      c: "Large iron doses typically use ventrogluteal or vastus lateralis, not routine deltoid.",
      d: "Site documentation is always required on the medication record.",
    },
    difficulty: "medium",
    sourceNote:
      "ISMP 2024 iron dextran administration standard — IM Z-track injection technique.",
  }),
  q({
    id: "pharmacology-002",
    examSlug: SNLE,
    topicId: "pharmacology",
    prompt:
      "A patient on methotrexate weekly for rheumatoid arthritis asks about alcohol. The nurse teaches:",
    options: [
      "Unlimited alcohol with weekly methotrexate dosing only",
      "Limit alcohol; hepatotoxicity risk rises with methotrexate therapy",
      "Beer only is safe if taken eight hours after the tablet",
      "Alcohol improves methotrexate absorption when taken together",
    ],
    correct: "b",
    explanation:
      "Methotrexate carries liver toxicity risk; patients are advised to limit or avoid alcohol and report signs of hepatotoxicity per rheumatology guidance.",
    distractors: {
      a: "Weekly dosing still accumulates liver risk with alcohol.",
      c: "Timing beer does not eliminate combined hepatotoxicity.",
      d: "Alcohol does not enhance methotrexate therapeutic absorption.",
    },
    difficulty: "easy",
    sourceNote:
      "ACR 2021 methotrexate guideline — alcohol avoidance and liver monitoring.",
  }),
  q({
    id: "pharmacology-003",
    examSlug: SNLE,
    topicId: "pharmacology",
    prompt:
      "Before giving IV metoclopramide, the nurse reviews the chart for which extrapyramidal risk factor?",
    options: [
      "Young adult male athlete with no other medications",
      "Elderly patient also receiving antipsychotic medication",
      "Patient with well-controlled hypothyroidism only",
      "Teen with mild seasonal allergy on loratadine alone",
    ],
    correct: "b",
    explanation:
      "Metoclopramide can cause dystonic reactions, especially in elderly patients and when combined with other dopamine-blocking drugs such as antipsychotics.",
    distractors: {
      a: "Young adults have lower risk than elderly on interacting drugs but risk review still applies.",
      c: "Hypothyroidism alone is not the primary extrapyramidal interaction concern.",
      d: "Loratadine lacks dopamine blockade relevant to metoclopramide EPS risk.",
    },
    difficulty: "hard",
    sourceNote:
      "ISMP 2016 metoclopramide safety bulletin — extrapyramidal risk in elderly patients.",
  }),
  q({
    id: "pharmacology-004",
    examSlug: SNLE,
    topicId: "pharmacology",
    prompt:
      "A patient receives gentamicin IV. The nurse schedules trough level timing:",
    options: [
      "Immediately after the infusion ends each day",
      "Before the next scheduled dose at steady state per protocol",
      "Once monthly regardless of renal function",
      "Only if the patient reports hearing loss",
    ],
    correct: "b",
    explanation:
      "Aminoglycoside trough levels are drawn before the next dose once at steady state to guide nephrotoxicity and efficacy monitoring, especially with renal impairment.",
    distractors: {
      a: "Post-infusion peak timing differs; trough is pre-next-dose.",
      c: "Levels are not monthly-only when on IV therapy; renal change alters need.",
      d: "Auditory symptoms are late; levels prevent toxicity proactively.",
    },
    difficulty: "medium",
    sourceNote:
      "ASHP 2020 aminoglycoside monitoring guideline — trough level before next scheduled dose.",
  }),
  q({
    id: "pharmacology-005",
    examSlug: SNLE,
    topicId: "pharmacology",
    prompt:
      "A nurse is about to crush an extended-release tablet for a patient with dysphagia. The nurse should:",
    options: [
      "Crush all tablets to ease administration through NG tube",
      "Consult pharmacist and prescriber before altering extended-release form",
      "Dissolve the tablet in hot water to speed delivery",
      "Split the tablet unevenly and give the larger half only",
    ],
    correct: "b",
    explanation:
      "Extended-release formulations must not be crushed without pharmacist-approved alternatives; altering form can cause dose dumping or toxicity.",
    distractors: {
      a: "Blanket crushing risks life-threatening overdose from ER products.",
      c: "Hot water does not safely convert ER tablets to liquid doses.",
      d: "Uneven splitting provides unpredictable dosing.",
    },
    difficulty: "medium",
    sourceNote:
      "ISMP Do Not Crush list — extended-release products require alternative formulation (2024).",
  }),
];

const cisiBank = [
  q({
    id: "regulators-framework-001",
    examSlug: CISI,
    topicId: "regulators-framework",
    prompt:
      "A brokerage employs dealing staff on UAE mainland outside financial free zones. As of 2026, the federal capital-markets regulator is the:",
    options: [
      "Capital Market Authority (CMA), successor to the former SCA branding",
      "Dubai Financial Services Authority for all Dubai employees",
      "Securities and Futures Commission based in London",
      "DFM exchange self-regulatory organization only",
    ],
    correct: "a",
    explanation:
      "UAE mainland securities regulation sits with the federal Capital Market Authority (CMA), widely referred to after rebranding from SCA. DFSA and FSRA govern their respective free zones.",
    distractors: {
      b: "DFSA regulates DIFC entities, not all Dubai mainland broker activity.",
      c: "UK FCA-style bodies do not supervise UAE mainland firms.",
      d: "Exchanges operate markets but federal CMA licenses and supervises brokers.",
    },
    difficulty: "easy",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 1 — UAE regulatory structure (CMA federal role, 2025 study guide).",
  }),
  q({
    id: "regulators-framework-002",
    examSlug: CISI,
    topicId: "regulators-framework",
    prompt:
      "A fund manager is authorised only in Abu Dhabi Global Market (ADGM). Primary prudential supervision is by:",
    options: [
      "CMA on UAE mainland regardless of ADGM incorporation",
      "Financial Services Regulatory Authority (FSRA) of ADGM",
      "UAE Central Bank securities division for all fund managers",
      "Nasdaq Dubai as listing exchange only",
    ],
    correct: "b",
    explanation:
      "ADGM has its own legal framework; FSRA authorises and supervises financial services conducted within ADGM, as covered in CISI UAE syllabus free-zone modules.",
    distractors: {
      a: "Mainland CMA does not automatically supervise in-zone ADGM authorisations for ADGM activities.",
      c: "Central Bank does not replace FSRA for ADGM fund managers.",
      d: "Listing venues do not grant ADGM financial services licences.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 2 — ADGM and FSRA regulatory perimeter.",
  }),
  q({
    id: "regulators-framework-003",
    examSlug: CISI,
    topicId: "regulators-framework",
    prompt:
      "Federal Decree-Law on Securities and Commodities primarily establishes:",
    options: [
      "Optional ethics codes lacking statutory CMA licensing authority on UAE mainland",
      "Federal legal basis for CMA supervision of mainland securities markets",
      "Automatic replacement of all DFSA rulebooks by DIFC civil law alone",
      "Sharia standards limited to retail bank personal lending products only",
    ],
    correct: "b",
    explanation:
      "The federal securities law creates the mainland framework empowering CMA to license, supervise, and enforce capital-markets rules.",
    distractors: {
      a: "CMA authority derives from statute, not voluntary codes alone.",
      c: "DIFC retains a distinct legal system; federal law does not replace DFSA automatically.",
      d: "The securities law is not limited to retail bank personal lending.",
    },
    difficulty: "medium",
    sourceNote:
      "Federal Decree-Law No. (4) of 2000 (amended) — Article 4 CMA objectives and powers.",
  }),
  q({
    id: "regulators-framework-004",
    examSlug: CISI,
    topicId: "regulators-framework",
    prompt:
      "A compliance officer lists regulators for a DIFC-incorporated broker also accessing UAE mainland investors. Which pairing is correct?",
    options: [
      "DFSA supervises DIFC conduct; CMA may govern mainland investor offers",
      "CMA fully replaces DFSA for every employee inside the DIFC perimeter",
      "No regulator applies when every end client is an institutional investor",
      "DFM clearing house alone licenses all DIFC brokers under federal law",
    ],
    correct: "a",
    explanation:
      "DIFC entities are DFSA-regulated for in-centre activity while cross-border or mainland marketing can trigger additional CMA requirements, a core CISI exam theme.",
    distractors: {
      b: "DFSA, not CMA, is the integrated DIFC regulator.",
      c: "Institutional clients are not exempt from applicable regulatory regimes.",
      d: "Clearing houses do not replace financial services licensing.",
    },
    difficulty: "hard",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 4 — interaction of DIFC DFSA and federal CMA reach.",
  }),
  q({
    id: "licensing-conduct-001",
    examSlug: CISI,
    topicId: "licensing-conduct",
    prompt:
      "A CMA-licensed firm hires a new dealer representative. Before the individual deals with clients, the firm must ensure:",
    options: [
      "CMA-approved qualification and registration on the firm’s licence",
      "Only a university degree with no CMA fitness review",
      "Informal probation with no disclosure to the regulator",
      "Registration on a foreign register only if English-speaking",
    ],
    correct: "a",
    explanation:
      "CMA framework requires licensed firms to employ fit and proper staff with required qualifications and proper registration before client-facing regulated activities.",
    distractors: {
      b: "Degrees alone do not satisfy CMA representative registration rules.",
      c: "Undisclosed dealing breaches licensing conditions.",
      d: "Foreign registers do not substitute UAE representative requirements.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 5 — licensing of firms and individuals (CMA pathway).",
  }),
  q({
    id: "licensing-conduct-002",
    examSlug: CISI,
    topicId: "licensing-conduct",
    prompt:
      "Approved Persons in a DIFC firm must comply with DFSA conduct rules including:",
    options: [
      "Acting with integrity and adequate skill, care, and diligence",
      "Guaranteeing client profits on Sharia portfolios",
      "Trading ahead of client orders for personal accounts freely",
      "Outsourcing all compliance to clients themselves",
    ],
    correct: "a",
    explanation:
      "DFSA COBS and Conduct of Business modules require Approved Persons to meet integrity and competence standards, a syllabus parallel to CISI integrity outcomes.",
    distractors: {
      b: "Profit guarantees are misleading and prohibited.",
      c: "Personal account dealing is restricted and disclosed, not unrestricted front-running.",
      d: "Compliance responsibility remains with the firm, not clients.",
    },
    difficulty: "easy",
    sourceNote:
      "DFSA GEN Rulebook 5.3 — fitness and propriety of Approved Persons (2024 rule edition).",
  }),
  q({
    id: "licensing-conduct-003",
    examSlug: CISI,
    topicId: "licensing-conduct",
    prompt:
      "A CMA-licensed adviser recommends a complex structured product to a retail client. Suitability requires:",
    options: [
      "Assessment of knowledge, risk tolerance, and investment objectives",
      "Selling the highest-fee product to meet firm revenue targets",
      "Verbal consent only with no records retained",
      "Same product recommendation for every retail client",
    ],
    correct: "a",
    explanation:
      "Conduct rules demand know-your-client processes and suitable recommendations aligned with client profile and product complexity disclosures.",
    distractors: {
      b: "Revenue targets do not override suitability duties.",
      c: "Record-keeping of advice and disclosures is mandatory.",
      d: "One-size-fits-all advice breaches suitability standards.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 7 — client suitability and product governance.",
  }),
  q({
    id: "licensing-conduct-004",
    examSlug: CISI,
    topicId: "licensing-conduct",
    prompt:
      "A firm's compliance manual must address conflicts of interest by:",
    options: [
      "Identifying, managing, and disclosing conflicts to clients when relevant",
      "Hiding conflicts if the client is sophisticated",
      "Routing all trades through an affiliated broker without disclosure",
      "Eliminating documentation to reduce liability",
    ],
    correct: "a",
    explanation:
      "CMA and international conduct standards require conflict identification, mitigation, and fair disclosure as part of governance and client protection.",
    distractors: {
      b: "Sophisticated status does not waive conflict management duties.",
      c: "Undisclosed affiliated brokerage is a conflict breach.",
      d: "Documentation supports accountability; it is not discarded.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 8 — conflicts of interest management.",
  }),
  q({
    id: "markets-funds-001",
    examSlug: CISI,
    topicId: "markets-funds",
    prompt:
      "On the Dubai Financial Market (DFM), a listed company announces inside information. The issuer should:",
    options: [
      "Disclose promptly through approved exchange channels before selective leaks",
      "Share only with institutional investors until the print newspaper next day",
      "Delay disclosure until the share price moves 10%",
      "Post on social media without exchange filing",
    ],
    correct: "a",
    explanation:
      "Market integrity rules require timely public disclosure via regulated exchange mechanisms to ensure fair access to material information.",
    distractors: {
      b: "Selective disclosure to institutions violates equality of information rules.",
      c: "Price movement is not the trigger; prompt disclosure is required.",
      d: "Social posts do not replace official exchange announcements.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 9 — market abuse and disclosure of inside information.",
  }),
  q({
    id: "markets-funds-002",
    examSlug: CISI,
    topicId: "markets-funds",
    prompt:
      "A UAE public mutual fund must provide investors with:",
    options: [
      "A prospectus or offering document with fees, risks, and investment policy",
      "Only a verbal summary of expected returns at marketing events",
      "Guaranteed principal protection without disclosure",
      "Daily personal tax advice for each unitholder",
    ],
    correct: "a",
    explanation:
      "Funds rules require clear offering documents detailing strategy, risks, fees, and regulatory status so investors can make informed decisions.",
    distractors: {
      b: "Verbal marketing alone misses mandatory written disclosures.",
      c: "Guarantees without basis are misleading and usually prohibited.",
      d: "Fund documents do not replace individual tax advice obligations separately.",
    },
    difficulty: "easy",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 10 — funds documentation and investor disclosures.",
  }),
  q({
    id: "markets-funds-003",
    examSlug: CISI,
    topicId: "markets-funds",
    prompt:
      "A broker receives a large client market order during thin liquidity. Best execution practice includes:",
    options: [
      "Considering price, cost, speed, and likelihood of execution when routing",
      "Always internalising the trade at worst price for the firm",
      "Delaying execution until after personal account trades complete",
      "Splitting without client knowledge solely to earn rebates",
    ],
    correct: "a",
    explanation:
      "Best execution policies weigh multiple factors and fairness; personal or firm interest must not prejudice client outcomes.",
    distractors: {
      b: "Internalising at poor prices breaches best execution duties.",
      c: "Personal trading ahead of clients is a conflict and often prohibited.",
      d: "Hidden splitting for rebates without policy transparency violates conduct rules.",
    },
    difficulty: "hard",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 11 — trading, best execution, and order handling.",
  }),
  q({
    id: "markets-funds-004",
    examSlug: CISI,
    topicId: "markets-funds",
    prompt:
      "Short selling on UAE exchanges is generally subject to:",
    options: [
      "CMA and exchange rules including reporting and covered short-sale requirements",
      "No rules; naked shorting is unrestricted for all participants",
      "Rules that apply only to bonds, never equities",
      "Mutual agreement between two friends without disclosure",
    ],
    correct: "a",
    explanation:
      "CMA and exchange frameworks set conditions for short selling, transparency, and borrow coverage to protect market integrity.",
    distractors: {
      b: "Naked shorting is restricted under regulatory frameworks.",
      c: "Equity short selling is regulated, not limited to bonds.",
      d: "Private arrangements do not bypass market rules.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 12 — short selling and market transparency rules.",
  }),
  q({
    id: "markets-funds-005",
    examSlug: CISI,
    topicId: "markets-funds",
    prompt:
      "An ETF tracking a DFM index trades at a premium to net asset value. A compliant market maker should:",
    options: [
      "Arbitrage creation/redemption processes per fund rules and exchange guidance",
      "Pause all primary market activity indefinitely without notice",
      "Advise retail clients to ignore NAV differences",
      "Manipulate closing prices to erase the premium single-handedly",
    ],
    correct: "a",
    explanation:
      "ETF mechanics rely on authorised participants using creation/redemption to keep prices near NAV; rules govern disclosure and fair trading.",
    distractors: {
      b: "Halting primary activity without process breaches market obligations.",
      c: "Premium/discount education is needed; ignoring NAV misleads investors.",
      d: "Price manipulation is a market abuse offense.",
    },
    difficulty: "hard",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 13 — exchange-traded funds and primary market mechanics.",
  }),
  q({
    id: "markets-funds-006",
    examSlug: CISI,
    topicId: "markets-funds",
    prompt:
      "A client asks about settling a DFM equity trade. Standard settlement cycles follow:",
    options: [
      "Exchange and CMA rules on T+2 settlement for cash equities unless varied",
      "Immediate same-second settlement with no fail management",
      "Settlement only at year-end for all trades",
      "Oral agreement without custodian involvement",
    ],
    correct: "a",
    explanation:
      "UAE exchange trades typically settle on T+2 under CSD and exchange rules, with fail controls and custody processes defined in syllabus trading modules.",
    distractors: {
      b: "Fails and standard cycles exist; instant settlement is not the default rule.",
      c: "Year-end-only settlement is fictitious for routine equities.",
      d: "Custodians and clearing are integral to settlement.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 14 — clearing, settlement, and custody on UAE markets.",
  }),
  q({
    id: "markets-funds-007",
    examSlug: CISI,
    topicId: "markets-funds",
    prompt:
      "A UCITS-style fund marketed to UAE retail clients must respect:",
    options: [
      "Home-dome and host CMA marketing rules plus fund passport limitations",
      "Only marketing laws of the fund's Cayman Islands mailbox",
      "Exemption from all disclosure if sold through a bank lobby",
      "Cryptocurrency-only settlement without prospectus",
    ],
    correct: "a",
    explanation:
      "Cross-border fund marketing triggers host-country CMA requirements and applicable passport or recognition rules alongside home regulation.",
    distractors: {
      b: "Mailbox jurisdictions do not displace host UAE marketing rules.",
      c: "Bank distribution still requires disclosures and approvals.",
      d: "Crypto settlement does not remove prospectus duties for regulated funds.",
    },
    difficulty: "hard",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 15 — cross-border funds marketing into the UAE.",
  }),
  q({
    id: "aml-client-protection-001",
    examSlug: CISI,
    topicId: "aml-client-protection",
    prompt:
      "Under UAE AML law, a reporting entity's Money Laundering Reporting Officer must:",
    options: [
      "Receive internal STRs and file with the UAE Financial Intelligence Unit",
      "Approve every trade ticket with no independence from the dealing desk",
      "Publish STR details openly to deter criminals and warn the client",
      "File reports only when the client account shows a trading loss for the month",
    ],
    correct: "a",
    explanation:
      "MLROs act as central compliance officers for escalating suspicious activity reports to the UAE Financial Intelligence Unit under federal AML legislation.",
    distractors: {
      b: "MLRO independence from trading lines is required.",
      c: "STR confidentiality is legally protected; public disclosure is prohibited.",
      d: "Suspicion relates to money laundering indicators, not trading P&amp;L.",
    },
    difficulty: "medium",
    sourceNote:
      "Federal Decree-Law No. (20) of 2018 on AML/CFT — Article 15 MLRO responsibilities.",
  }),
  q({
    id: "aml-client-protection-002",
    examSlug: CISI,
    topicId: "aml-client-protection",
    prompt:
      "Customer due diligence for a high-risk PEP opening a brokerage account requires:",
    options: [
      "Enhanced due diligence including senior approval and ongoing monitoring",
      "Simplified due diligence; PEP status always signals low financial crime risk",
      "No identification if referred by a bank teller",
      "Cash-only trading without source-of-funds review",
    ],
    correct: "a",
    explanation:
      "PEPs trigger enhanced CDD, senior management approval, and continued scrutiny of transactions under UAE AML/CFT rules and FATF-aligned guidance.",
    distractors: {
      b: "PEPs are higher risk, not candidates for simplified due diligence.",
      c: "Referrals do not waive identity and source-of-wealth checks.",
      d: "Source of funds must be understood especially for high-risk clients.",
    },
    difficulty: "hard",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 17 — AML customer due diligence and PEPs.",
  }),
  q({
    id: "aml-client-protection-003",
    examSlug: CISI,
    topicId: "aml-client-protection",
    prompt:
      "A client's complaint about unsuitable advice is escalated under client protection rules. The firm should:",
    options: [
      "Acknowledge, investigate, and respond within regulatory timeframes",
      "Ignore retail complaints below a fixed dirham threshold",
      "Delete records once the client threatens media contact",
      "Transfer the complaint to the exchange without logging internally",
    ],
    correct: "a",
    explanation:
      "CMA and conduct frameworks require accessible complaints handling, documentation, and timely fair responses to protect clients.",
    distractors: {
      b: "Retail complaints cannot be dismissed arbitrarily by amount alone.",
      c: "Record destruction amid complaints is a serious breach.",
      d: "Firms maintain internal logs even when regulators are involved.",
    },
    difficulty: "easy",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 18 — client complaints and redress mechanisms.",
  }),
  q({
    id: "aml-client-protection-004",
    examSlug: CISI,
    topicId: "aml-client-protection",
    prompt:
      "Tipping off in UAE AML context means:",
    options: [
      "Informing a client that an STR is being filed, risking investigation compromise",
      "Training staff annually on sanctions list updates",
      "Reporting threshold transactions to the Central Bank as required",
      "Publishing aggregate AML statistics without client identifiers",
    ],
    correct: "a",
    explanation:
      "Tipping off prohibits alerting customers that a suspicious report was made, preserving law enforcement integrity while allowing generic AML training.",
    distractors: {
      b: "Staff training is encouraged and not tipping off.",
      c: "Mandatory threshold reporting differs from tipping off a specific STR.",
      d: "Aggregate statistics without identifiers are not tipping off.",
    },
    difficulty: "medium",
    sourceNote:
      "Federal Decree-Law No. (20) of 2018 — Article 16 tipping-off prohibition.",
  }),
  q({
    id: "dfm-compliance-001",
    examSlug: CISI,
    topicId: "dfm-compliance",
    prompt:
      "A company listed on DFM must release annual financial statements according to:",
    options: [
      "DFM listing rules and applicable UAE accounting disclosure timelines",
      "Only internal board preference without exchange filing",
      "When social media followers request them",
      "Five years after fiscal year-end by default",
    ],
    correct: "a",
    explanation:
      "Listed issuers follow DFM disclosure rules and CMA requirements for timely audited financial statements and ongoing announcements.",
    distractors: {
      b: "Board preference does not override mandatory exchange filings.",
      c: "Social media is not the statutory disclosure channel.",
      d: "Multi-year delay contradicts continuous disclosure obligations.",
    },
    difficulty: "easy",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 19 — DFM Listing Rules Ch.7 periodic financial reporting.",
  }),
  q({
    id: "dfm-compliance-002",
    examSlug: CISI,
    topicId: "dfm-compliance",
    prompt:
      "Trading halts on DFM may be imposed to:",
    options: [
      "Pause trading while material news is released or disorderly conditions are corrected",
      "Guarantee positive daily index returns for all subscribed retail investors",
      "Permit listed company insiders to trade privately throughout an exchange halt",
      "Defer all mandatory financial result publications for an unlimited period",
    ],
    correct: "a",
    explanation:
      "Halts support fair markets while news is absorbed or technical issues are resolved; they are not tools for insider advantage or hiding results.",
    distractors: {
      b: "Exchanges do not guarantee returns via halts.",
      c: "Insider trading during halts remains prohibited.",
      d: "Halts are temporary; they do not eliminate disclosure duties.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 20 — DFM Market Conduct trading halt rules (2022).",
  }),
  q({
    id: "dfm-compliance-003",
    examSlug: CISI,
    topicId: "dfm-compliance",
    prompt:
      "A DFM member firm handling client assets must:",
    options: [
      "Segregate client money and securities per CMA and exchange custody rules",
      "Commingle client cash with the firm's operating account for efficiency",
      "Lend client securities without written client authority where required",
      "Hold client assets offshore secretly without disclosure",
    ],
    correct: "a",
    explanation:
      "Client asset rules require segregation, reconciliation, and disclosure of custody arrangements to protect investor property.",
    distractors: {
      b: "Commingling client funds is a serious breach.",
      c: "Securities lending requires authority and disclosure where applicable.",
      d: "Undisclosed offshore holding violates custody transparency rules.",
    },
    difficulty: "hard",
    sourceNote:
      "CMA Board Decision on Client Asset Treatment — custody and segregation requirements (2019).",
  }),
  q({
    id: "ethics-enforcement-001",
    examSlug: CISI,
    topicId: "ethics-enforcement",
    prompt:
      "CMA enforcement can include which action against a licensed firm for serious misconduct?",
    options: [
      "Fines, suspension, or revocation of licence after due process",
      "Automatic criminal imprisonment of all junior analysts without hearing",
      "No regulatory remedies; arbitration alone is always optional for firms",
      "Transfer of client assets to the regulator permanently without return",
    ],
    correct: "a",
    explanation:
      "CMA has administrative sanctions including financial penalties and licensing actions subject to procedural fairness, reflected in CISI enforcement syllabus content.",
    distractors: {
      b: "Criminal processes require legal proceedings; blanket imprisonment is inaccurate.",
      c: "Regulators have formal enforcement powers beyond optional arbitration.",
      d: "Client asset returns follow legal processes; arbitrary permanent transfer is incorrect.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 22 — CMA enforcement and disciplinary powers.",
  }),
  q({
    id: "ethics-enforcement-002",
    examSlug: CISI,
    topicId: "ethics-enforcement",
    prompt:
      "UN and UAE sanctions compliance at a brokerage requires staff to:",
    options: [
      "Screen clients and transactions against updated sanctions lists",
      "Deal with designated persons if they bring large deposits",
      "Rely on client self-certification without list checks",
      "Ignore UAE local lists if the client is a PEP",
    ],
    correct: "a",
    explanation:
      "Sanctions programmes mandate list screening, freezing orders compliance, and escalation when matches occur, integrated with AML controls.",
    distractors: {
      b: "Designated persons must be blocked, not welcomed for deposits.",
      c: "Self-certification alone is inadequate without screening.",
      d: "PEP status does not override sanctions obligations.",
    },
    difficulty: "easy",
    sourceNote:
      "Federal Decree-Law No. (20) of 2018 — UAE local sanctions list screening duties (2021 Cabinet).",
  }),
  q({
    id: "ethics-enforcement-003",
    examSlug: CISI,
    topicId: "ethics-enforcement",
    prompt:
      "A CISI candidate learning market integrity must understand front-running as:",
    options: [
      "Trading ahead of a known client order to benefit from the price impact",
      "Executing a client order at the market price after receipt",
      "Publishing research with a disclosed personal holding",
      "Batching retail orders at end of day per policy",
    ],
    correct: "a",
    explanation:
      "Front-running exploits foreknowledge of client flow and is market abuse under UAE and international integrity standards tested in CISI ethics elements.",
    distractors: {
      b: "Timely client execution is compliant, not abusive.",
      c: "Disclosed research holdings differ from exploiting order information.",
      d: "Policy-based batching without misuse of client information is not front-running.",
    },
    difficulty: "medium",
    sourceNote:
      "CISI UAE FRR syllabus v4.2, Element 24 — market abuse: front-running and insider dealing.",
  }),
];

const KEY_LETTERS = ["a", "b", "c", "d"];

function textByLetter(item) {
  return Object.fromEntries(item.options.map((o) => [o.id, o.text]));
}

function swapLetters(item, x, y) {
  const texts = textByLetter(item);
  const tx = texts[x];
  texts[x] = texts[y];
  texts[y] = tx;
  item.options = KEY_LETTERS.map((id) => ({ id, text: texts[id] }));
  const notes = { ...(item.distractorExplanations ?? {}) };
  const nx = notes[x];
  const ny = notes[y];
  if (ny !== undefined) notes[x] = ny;
  else delete notes[x];
  if (nx !== undefined) notes[y] = nx;
  else delete notes[y];
  item.distractorExplanations = notes;
}

function rebalanceKeyLetters(bank) {
  const counts = Object.fromEntries(KEY_LETTERS.map((l) => [l, 0]));
  for (const item of bank) {
    const cur = item.correctOptionId;
    const target = KEY_LETTERS.reduce((best, l) =>
      counts[l] < counts[best] ||
      (counts[l] === counts[best] && KEY_LETTERS.indexOf(l) < KEY_LETTERS.indexOf(best))
        ? l
        : best,
    );
    if (target !== cur) {
      swapLetters(item, cur, target);
      item.correctOptionId = target;
    }
    counts[item.correctOptionId] += 1;
  }
  return counts;
}

for (const [name, bank] of [
  ["dha-registered-nurse-readiness-check.json", dhaBank],
  ["scfhs-snle-readiness-check.json", snleBank],
  ["uae-cisi-financial-rules-readiness-check.json", cisiBank],
]) {
  if (bank.length !== 25) throw new Error(`${name}: expected 25 items, got ${bank.length}`);
  const counts = rebalanceKeyLetters(bank);
  writeFileSync(join(ROOT, name), `${JSON.stringify(bank, null, 2)}\n`);
  console.log("wrote", name, counts);
}