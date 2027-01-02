#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  auditCrossNursingStemOverlap,
  auditGulfDemandTestBank,
} from "../src/lib/mock-exams/gulf-demand-test-quality.ts";

const SNLE_GUIDE =
  "https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20_0.pdf";
const WHO_ENC =
  "https://cdn.who.int/media/docs/default-source/mca-documents/nbh/enc-course/revised-resources/core-materials/web-who-enc-1---provider-guide---may-2024.pdf";
const NHS_BRONCHIOLITIS = "https://www.nhs.uk/conditions/bronchiolitis/";
const NICE_CG183 = "https://www.nice.org.uk/guidance/cg183";
const NICE_NG51 = "https://www.nice.org.uk/guidance/ng51";
const NICE_NG80 = "https://www.nice.org.uk/guidance/ng80";
const NICE_NG128 =
  "https://www.nice.org.uk/guidance/ng128/chapter/Recommendations#initial-management-of-acute-stroke";
const NICE_NG235 =
  "https://www.nice.org.uk/guidance/ng235/chapter/recommendations#fetal-heart-rate-monitoring-during-labour";
const MEDLINEPLUS_DIGOXIN = "https://medlineplus.gov/druginfo/meds/a682301.html";
const DAILYMED_ENOXAPARIN =
  "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a2a8615b-a27e-4ab2-ae4c-592bbf4643c0";
const DAILYMED_METFORMIN =
  "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0569d5d5-70df-46d7-954a-fe00542a7191";
const ACOG_ANTEPARTUM =
  "https://www.acog.org/clinical/guidance/practice-bulletin/2021/06/antepartum-fetal-surveillance/";
const AWHONN_PPH = "https://www.awhonn.org/practice-resources/postpartum-hemorrhage/";
const WOLTERS_OBESITY_PREG =
  "https://assets.contenthub.wolterskluwer.com/api/public/content/3526193-guideline-summary-obesity-in-pregnancy-april-2022-8dc11d53ee";

const questions = [
  // —— nursing-fundamentals (5) ——
  {
    id: "scfhs-snle-readiness-check-nursing-fundamentals-001",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "nursing-fundamentals",
    prompt:
      "On a Riyadh medical ward, a nurse discovers an overdue IV antibiotic was never hung; the patient is afebrile with stable vitals. The nurse should first:",
    options: [
      { id: "a", text: "Assess the patient and follow the incident-report pathway" },
      { id: "b", text: "Chart the dose as given to match the physician order" },
      { id: "c", text: "Wait for the next shift to avoid handover disruption" },
      { id: "d", text: "Remove the order from the chart without telling anyone" },
    ],
    correctOptionId: "a",
    explanation:
      "Missed treatments require immediate clinical assessment, physician notification, and formal incident reporting so harm mitigation and systems learning can occur.",
    distractorExplanations: {
      b: "Falsifying the record obscures the error and violates professionalism.",
      c: "Delays assessment and increases risk if infection develops.",
      d: "Altering orders without authorization is unsafe and unethical.",
    },
    difficulty: "easy",
    sourceNote:
      "SCFHS SNLE Applicant Guide 2025 — QSEN Safety competency (minimize harm through systems and performance).",
    sourceUrl: SNLE_GUIDE,
    sourceQuote:
      "\"Safety: The Nursing graduate will minimize chance of harm to patients and health care providers through both system effectiveness and individual performance\". (QSEN, 2007).",
  },
  {
    id: "scfhs-snle-readiness-check-nursing-fundamentals-002",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "nursing-fundamentals",
    prompt:
      "End-of-shift bedside handoff for a post-thyroidectomy patient omits drain output and pain scores. Before accepting assignment, the oncoming nurse should:",
    options: [
      { id: "a", text: "Sign quickly so the outgoing nurse can leave on time" },
      { id: "b", text: "Delegate clarification to the nursing assistant only" },
      { id: "c", text: "Complete structured handoff at the bedside with the team" },
      { id: "d", text: "Rely on the electronic chart without speaking to the nurse" },
    ],
    correctOptionId: "c",
    explanation:
      "High-risk transitions need structured, face-to-face handoff with opportunity to inspect lines, drains, and trends before assuming care.",
    distractorExplanations: {
      a: "Rushing handoff transfers unrecognized risk to the next shift.",
      b: "Assistants cannot replace RN-level surgical status review at handoff.",
      d: "The chart may lag; verbal verification closes safety gaps.",
    },
    difficulty: "medium",
    sourceNote:
      "SCFHS SNLE Applicant Guide 2025 — Communication and Information Technology competency outline.",
    sourceUrl: SNLE_GUIDE,
    sourceQuote:
      "Communication and Information Technology  Physical assessment  Pharmacology  Basic sciences  Adult Nursing  40%  Medical nursing",
  },
  {
    id: "scfhs-snle-readiness-check-nursing-fundamentals-003",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "nursing-fundamentals",
    prompt:
      "Before drawing blood cultures on a febrile patient, the nurse verifies two identifiers and prepares sterile technique. This practice primarily reduces:",
    options: [
      { id: "a", text: "Billing delays on the outpatient account" },
      { id: "b", text: "Wrong-patient errors and specimen contamination" },
      { id: "c", text: "Physician workload during morning rounds" },
      { id: "d", text: "Need for any hand hygiene during the procedure" },
    ],
    correctOptionId: "b",
    explanation:
      "Two-identifier checks and aseptic technique protect against mislabeled specimens and bloodstream contamination.",
    distractorExplanations: {
      a: "Administrative billing is unrelated to specimen integrity.",
      c: "Provider workload is not the safety goal of identification checks.",
      d: "Hand hygiene remains required regardless of identification steps.",
    },
    difficulty: "easy",
    sourceNote:
      "SCFHS SNLE Applicant Guide 2025 — Pharmacology subsection within Nursing Fundamentals blueprint.",
    sourceUrl: SNLE_GUIDE,
    sourceQuote:
      "Pharmacology  Basic sciences  Adult Nursing  40%  Medical nursing  Surgical nursing  Critical care nursing  Community nursing",
  },
  {
    id: "scfhs-snle-readiness-check-nursing-fundamentals-004",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "nursing-fundamentals",
    prompt:
      "A physician asks a nurse to record blood pressure readings the nurse did not obtain. The nurse should:",
    options: [
      { id: "a", text: "Chart the values to maintain a good working relationship" },
      { id: "b", text: "Ask a colleague to chart the numbers on the nurse's behalf" },
      { id: "c", text: "Enter approximate values based on yesterday's vitals" },
      { id: "d", text: "Decline to document data that were not personally measured" },
    ],
    correctOptionId: "d",
    explanation:
      "Professional accountability requires factual documentation; fabricated or borrowed vital signs violate ethical and regulatory standards.",
    distractorExplanations: {
      a: "Relationship pressure does not justify false documentation.",
      b: "Colleagues cannot attest to assessments they did not perform.",
      c: "Estimates are not acceptable clinical records for current vitals.",
    },
    difficulty: "medium",
    sourceNote:
      "SCFHS SNLE Applicant Guide 2025 — Professionalism: moral, ethical, legal, and regulatory principles.",
    sourceUrl: SNLE_GUIDE,
    sourceQuote:
      "Professionalism The Nursing graduate will demonstrate accountability and responsibilities for the delivery of nursing care that is consistent with moral, ethical, legal, humanistic and regulatory principles.",
  },
  {
    id: "scfhs-snle-readiness-check-nursing-fundamentals-005",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "nursing-fundamentals",
    prompt:
      "Teaching a newly diagnosed diabetic patient to self-administer insulin, the nurse confirms understanding by asking the patient to:",
    options: [
      { id: "a", text: "Repeat the teach-back steps for dose and injection site" },
      { id: "b", text: "Sign a generic education form without demonstration" },
      { id: "c", text: "Watch a video later instead of practicing the skill" },
      { id: "d", text: "Memorize the pamphlet without handling the pen device" },
    ],
    correctOptionId: "a",
    explanation:
      "Health education for high-risk skills requires teach-back so the nurse verifies correct technique, timing, and hypoglycemia response.",
    distractorExplanations: {
      b: "Signatures alone do not prove psychomotor competence.",
      c: "Delayed passive learning is insufficient before discharge on insulin.",
      d: "Handling the device and verbalizing steps validates safe performance.",
    },
    difficulty: "medium",
    sourceNote:
      "SCFHS SNLE Applicant Guide 2025 — Health Education and Promotion competency (patient teaching).",
    sourceUrl: SNLE_GUIDE,
    sourceQuote:
      "Health Education and Promotion  Communication and Information Technology  Physical assessment  Pharmacology  Basic sciences",
  },
  // —— adult-health (10) ——
  {
    id: "scfhs-snle-readiness-check-adult-health-001",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "An elderly man has fever, green sputum, and pleuritic chest pain. After assessment, the nurse anticipates the care team will:",
    options: [
      { id: "a", text: "Start empiric antibiotics if bacterial pneumonia is suspected" },
      { id: "b", text: "Withhold antibiotics until cultures return in two weeks" },
      { id: "c", text: "Treat only with cough suppressants and bed rest alone" },
      { id: "d", text: "Discharge now since fever alone proves adequate hydration" },
    ],
    correctOptionId: "a",
    explanation:
      "Bacterial pneumonia is commonly treated with antibiotics; supportive fluids and monitoring follow assessment and severity stratification.",
    distractorExplanations: {
      b: "Delaying antibiotics in suspected bacterial pneumonia worsens outcomes.",
      c: "Cough suppression alone does not treat infectious pneumonia.",
      d: "Fever increases fluid needs; discharge is inappropriate when acutely ill.",
    },
    difficulty: "medium",
    sourceNote:
      "NHS conditions/pneumonia — https://www.nhs.uk/conditions/pneumonia/ treatment section.",
    sourceUrl: "https://www.nhs.uk/conditions/pneumonia/",
    sourceQuote:
      "Pneumonia is usually caused by a bacterial or viral infection. If you have pneumonia caused by bacteria, you'll usually be given antibiotics.",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-002",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "A college student with intermittent wheeze uses a salbutamol metered-dose inhaler but has poor coordination. To improve drug delivery, the nurse recommends:",
    options: [
      { id: "a", text: "Stopping the inhaler until pulmonary function testing" },
      { id: "b", text: "Using a spacer device with the pressurized MDI" },
      { id: "c", text: "Doubling puffs without spacer to compensate" },
      { id: "d", text: "Switching to oral steroids at each mild wheeze episode" },
    ],
    correctOptionId: "b",
    explanation:
      "NICE asthma guidance emphasizes correct inhaler technique; spacers improve deposition with MDIs when coordination is difficult.",
    distractorExplanations: {
      a: "Rescue bronchodilator access should continue while technique is optimized.",
      c: "Extra unsupervised puffs do not fix poor inhaler mechanics.",
      d: "Oral steroids are not first-line for every mild wheeze episode.",
    },
    difficulty: "easy",
    sourceNote:
      "NICE guideline NG80 — asthma: diagnosis, monitoring and chronic asthma management.",
    sourceUrl: NICE_NG80,
    sourceQuote:
      "This guideline has been updated and replaced by the NICE guideline on asthma: diagnosis, monitoring and chronic asthma management (BTS, NICE, SIGN) [NG245]",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-003",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "A postoperative patient on the ward becomes confused, febrile, and hypotensive with a lactate of 3.8 mmol/L. The nurse's immediate action is to:",
    options: [
      { id: "a", text: "Encourage oral fluids and recheck vitals next shift" },
      { id: "b", text: "Apply a cooling blanket only and postpone provider call" },
      { id: "c", text: "Document findings but wait for routine physician rounds" },
      { id: "d", text: "Activate sepsis escalation and urgent medical response" },
    ],
    correctOptionId: "d",
    explanation:
      "Sepsis is a medical emergency requiring rapid assessment, escalation, antibiotics, and perfusion support per local sepsis bundles.",
    distractorExplanations: {
      a: "Oral fluids alone are inadequate for hypotension and suspected sepsis.",
      b: "Cooling without escalation delays time-critical sepsis treatment.",
      c: "Routine rounds are too slow for suspected septic shock physiology.",
    },
    difficulty: "hard",
    sourceNote:
      "NHS sepsis guidance — https://www.nhs.uk/conditions/sepsis/ emergency care wording.",
    sourceUrl: "https://www.nhs.uk/conditions/sepsis/",
    sourceQuote:
      "Sepsis is a medical emergency. Call 999 or go to A&E immediately if you think you or your child might have sepsis.",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-004",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "A patient arrives at the ED with sudden left-sided weakness 40 minutes after symptom onset. The nurse prepares for:",
    options: [
      { id: "a", text: "Immediate stroke pathway workup including urgent brain imaging" },
      { id: "b", text: "Routine outpatient neurology referral in two weeks" },
      { id: "c", text: "Bedrest only without glucose or imaging for 24 hours" },
      { id: "d", text: "High-dose oral aspirin before any imaging or assessment" },
    ],
    correctOptionId: "a",
    explanation:
      "Hyperacute stroke care prioritizes rapid imaging and team activation when thrombolysis or thrombectomy may still be options.",
    distractorExplanations: {
      b: "Weeks-long delay forfeits time-limited reperfusion therapies.",
      c: "Stroke evaluation cannot be deferred a full day without imaging.",
      d: "Aspirin timing follows assessment; imaging and eligibility checks come first.",
    },
    difficulty: "hard",
    sourceNote:
      "NICE NG128 — immediate non-enhanced CT for suspected acute stroke when indicated.",
    sourceUrl: NICE_NG128,
    sourceQuote:
      "Perform brain imaging immediately (ideally the next slot and definitely within 1 hour, whichever is sooner) with a non-enhanced CT for people with suspected acute stroke if any of the following apply:",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-005",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "A heart-failure clinic patient reports socks leaving deep marks, rising weight, and needing extra pillows at night. The nurse reinforces:",
    options: [
      { id: "a", text: "Increasing dietary sodium to improve appetite" },
      { id: "b", text: "Skipping diuretics on days swelling is visible" },
      { id: "c", text: "Daily weights and promptly reporting fluid-related symptoms" },
      { id: "d", text: "Avoiding all physical activity until edema resolves" },
    ],
    correctOptionId: "c",
    explanation:
      "Volume overload signs should trigger daily weights, sodium moderation, adherence to diuretics, and early contact with the care team.",
    distractorExplanations: {
      a: "Extra sodium worsens fluid retention in heart failure.",
      b: "Patients should not independently stop diuretics when congested.",
      d: "Activity is tailored to tolerance; complete inactivity is not default advice.",
    },
    difficulty: "medium",
    sourceNote:
      "AHA heart failure treatment — report weight gain and swelling to the care team.",
    sourceUrl: "https://www.heart.org/en/health-topics/heart-failure/treatment-options-for-heart-failure",
    sourceQuote:
      "Report physical changes to your healthcare team. This includes weight gain, shortness of breath, fatigue and swelling of the legs or ankles.",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-006",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "Before discharge on chronic digoxin, the patient asks how to monitor for toxicity at home. The nurse teaches the patient to:",
    options: [
      { id: "a", text: "Skip doses whenever mild nausea appears without calling anyone" },
      { id: "b", text: "Check the radial pulse rate and report unusual slowing" },
      { id: "c", text: "Double the dose if ankle swelling increases overnight" },
      { id: "d", text: "Stop the medicine for any single missed meal that day" },
    ],
    correctOptionId: "b",
    explanation:
      "Digoxin monitoring includes tracking pulse rate and reporting bradycardia or toxicity symptoms; dose changes require provider guidance.",
    distractorExplanations: {
      a: "Unilateral dose skipping without assessment can destabilize heart failure control.",
      c: "Edema management is not accomplished by doubling digoxin independently.",
      d: "Missed meals alone do not justify abrupt digoxin discontinuation.",
    },
    difficulty: "medium",
    sourceNote:
      "MedlinePlus drug monograph a682301 — https://medlineplus.gov/druginfo/meds/a682301.html pulse monitoring.",
    sourceUrl: MEDLINEPLUS_DIGOXIN,
    sourceQuote:
      "Your doctor may ask you to check your pulse (heart rate). Ask your pharmacist or doctor to teach you how to take your pulse. If your pulse is faster or slower than it should be, call your doctor.",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-007",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "A diabetic patient taking metformin is scheduled for iodinated contrast CT tomorrow. The nurse anticipates metformin will be:",
    options: [
      { id: "a", text: "Temporarily withheld around contrast per renal-risk protocol" },
      { id: "b", text: "Doubled the night before contrast for renal protection" },
      { id: "c", text: "Replaced with insulin permanently after one CT scan" },
      { id: "d", text: "Continued unchanged regardless of kidney function" },
    ],
    correctOptionId: "a",
    explanation:
      "Metformin is paused around intravascular iodinated contrast when renal impairment risk exists, then resumed after reassessment.",
    distractorExplanations: {
      b: "Increasing metformin does not protect kidneys from contrast risk.",
      c: "A single study does not mandate permanent insulin conversion.",
      d: "Labels require temporary discontinuation in defined contrast settings.",
    },
    difficulty: "hard",
    sourceNote:
      "DailyMed metformin label — withhold metformin around iodinated contrast studies.",
    sourceUrl: DAILYMED_METFORMIN,
    sourceQuote:
      "Metformin should be temporarily discontinued at the time of or prior to the procedure, and withheld for 48 hours subsequent to the procedure and reinstituted only after renal function has been re-evaluated and found to be normal.",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-008",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "After hip replacement, an adult receives enoxaparin for thromboprophylaxis. For abdominal subcutaneous injection, the nurse:",
    options: [
      { id: "a", text: "Aspirates deeply and injects into the deltoid each time" },
      { id: "b", text: "Massages the site firmly to improve absorption" },
      { id: "c", text: "Uses the same abdominal quadrant daily for comfort" },
      { id: "d", text: "Injects into abdominal tissue without aspiration per label" },
    ],
    correctOptionId: "d",
    explanation:
      "Low-molecular-weight heparin is given subcutaneously in abdominal sites without aspiration, rotating locations per product labeling.",
    distractorExplanations: {
      a: "Enoxaparin is not routinely given in the arm with aspiration technique.",
      b: "Massage increases bruising risk at LMWH injection sites.",
      c: "Repeated identical sites irritate tissue and are not recommended.",
    },
    difficulty: "easy",
    sourceNote:
      "FDA DailyMed enoxaparin sodium injection — subcutaneous administration wording.",
    sourceUrl: DAILYMED_ENOXAPARIN,
    sourceQuote:
      "ENOXAPARIN SODIUM injection, for subcutaneous and intravenous use",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-009",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "Leaving the room of a patient with active Clostridioides difficile diarrhea, the nurse cleans hands with:",
    options: [
      { id: "a", text: "Alcohol gel only; gloves were worn throughout the visit" },
      { id: "b", text: "No washing if the patient appears clinically stable" },
      { id: "c", text: "Soap and water; spores are not cleared by alcohol gel" },
      { id: "d", text: "A damp paper towel wipe without soap or sanitizer" },
    ],
    correctOptionId: "c",
    explanation:
      "C. diff spores are not removed by alcohol-based hand rub alone; soap and water mechanical cleaning is recommended.",
    distractorExplanations: {
      a: "Gloves do not replace soap-and-water cleaning after C. diff contact.",
      b: "Clinical stability does not change spore persistence on hands.",
      d: "Water alone without friction fails basic hand hygiene standards.",
    },
    difficulty: "medium",
    sourceNote:
      "NHS c-difficile prevention — https://www.nhs.uk/conditions/c-difficile/ hand hygiene advice.",
    sourceUrl: "https://www.nhs.uk/conditions/c-difficile/",
    sourceQuote:
      "do not use hand sanitizer as this does not kill or remove C. diff",
  },
  {
    id: "scfhs-snle-readiness-check-adult-health-010",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "adult-health",
    prompt:
      "Minutes after IV penicillin, a patient develops diffuse urticaria, wheeze, and hypotension. The nurse first:",
    options: [
      { id: "a", text: "Documents allergy later and finishes the antibiotic infusion" },
      { id: "b", text: "Stops the drug and activates anaphylaxis emergency response" },
      { id: "c", text: "Offers oral antihistamine only and resumes the infusion" },
      { id: "d", text: "Places the patient supine without notifying the team" },
    ],
    correctOptionId: "b",
    explanation:
      "Anaphylaxis requires immediate drug cessation, airway and circulation support, and emergency treatment per hospital anaphylaxis protocol.",
    distractorExplanations: {
      a: "Continuing the suspected trigger worsens a systemic allergic reaction.",
      c: "Oral antihistamines alone are inadequate for shock and bronchospasm.",
      d: "Supine positioning may be used but not without activating emergency care.",
    },
    difficulty: "hard",
    sourceNote:
      "NICE CG183 drug allergy — recognition of anaphylaxis features during assessment.",
    sourceUrl: NICE_CG183,
    sourceQuote:
      "Anaphylaxis – a severe multi‑system reaction characterised by:",
  },
  // —— maternal-child (8) ——
  {
    id: "scfhs-snle-readiness-check-maternal-child-001",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "During oxytocin augmentation, cardiotocography shows recurrent late decelerations. The nurse should:",
    options: [
      { id: "a", text: "Increase infusion rate to expedite delivery" },
      { id: "b", text: "Silence alarms to keep the labor room calm" },
      { id: "c", text: "Stop oxytocin and obtain urgent obstetric review" },
      { id: "d", text: "Turn the mother supine to improve fetal perfusion" },
    ],
    correctOptionId: "c",
    explanation:
      "Hyperstimulation with worrisome fetal tracing warrants reducing or stopping oxytocin and urgent obstetric assessment.",
    distractorExplanations: {
      a: "Escalating oxytocin worsens uterine hyperstimulation and fetal compromise.",
      b: "Alarm silencing delays response to pathological traces.",
      d: "Left lateral positioning is preferred; supine may reduce placental flow.",
    },
    difficulty: "hard",
    sourceNote:
      "NICE NG235 intrapartum care — reduce or stop oxytocin if hyperstimulation occurs.",
    sourceUrl: NICE_NG235,
    sourceQuote:
      "oxytocin can cause hyperstimulation, which may increase the chance of transient fetal hypoxia, and if hyperstimulation occurs the dose will be reduced or stopped.",
  },
  {
    id: "scfhs-snle-readiness-check-maternal-child-002",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "A term neonate is born to a mother with positive HBsAg status. Before discharge planning, the nurse verifies:",
    options: [
      { id: "a", text: "Hepatitis B vaccine and HBIG given per newborn protocol" },
      { id: "b", text: "Permanent formula-only feeding without immunoprophylaxis" },
      { id: "c", text: "Deferring all hepatitis vaccines until six months of age" },
      { id: "d", text: "Withholding vaccine if the mother denies symptoms" },
    ],
    correctOptionId: "a",
    explanation:
      "Infants exposed to maternal hepatitis B need timely vaccine and HBIG with follow-up serology per immunization schedules.",
    distractorExplanations: {
      b: "Breastfeeding is not automatically contraindicated when prophylaxis is given.",
      c: "Newborn dosing timing is critical and cannot be deferred months.",
      d: "Asymptomatic maternal infection still requires infant prophylaxis.",
    },
    difficulty: "hard",
    sourceNote:
      "NHS hepatitis B page — https://www.nhs.uk/conditions/hepatitis-b/ infant vaccination note.",
    sourceUrl: "https://www.nhs.uk/conditions/hepatitis-b/",
    sourceQuote:
      "Babies born to mothers with hepatitis B are given additional vaccinations to reduce the risk of them getting the infection.",
  },
  {
    id: "scfhs-snle-readiness-check-maternal-child-003",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "At the first antenatal visit, a patient with pre-pregnancy BMI 36 asks how much total weight she should gain. Evidence-based counseling cites about:",
    options: [
      { id: "a", text: "No gain cap; adipose stores cover fetal needs" },
      { id: "b", text: "Eleven to twenty pounds across the pregnancy" },
      { id: "c", text: "Thirty-five to forty pounds minimum for fetal growth" },
      { id: "d", text: "Ten-pound loss each trimester until delivery" },
    ],
    correctOptionId: "b",
    explanation:
      "Obesity in pregnancy summaries recommend limited total gain for obese patients with nutrition and comorbidity monitoring.",
    distractorExplanations: {
      a: "Obese pregnancies still need monitored, limited gain to reduce complications.",
      c: "Higher gain ranges apply to underweight patients, not BMI 36.",
      d: "Routine intentional loss each trimester is not standard antenatal advice.",
    },
    difficulty: "medium",
    sourceNote:
      "Wolters Kluwer obesity-in-pregnancy summary (ACOG PB update) — https://assets.contenthub.wolterskluwer.com/ weight-gain table.",
    sourceUrl: WOLTERS_OBESITY_PREG,
    sourceQuote:
      "The recommended weight gain during pregnancy for the patient diagnosed as obese is 11 to 20  pounds.",
  },
  {
    id: "scfhs-snle-readiness-check-maternal-child-004",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "Parents bring a 4-month-old with cough, wheeze, and feeding difficulty during a bronchiolitis season outbreak. Initial management emphasizes:",
    options: [
      { id: "a", text: "Routine oral antibiotics for every wheezing infant" },
      { id: "b", text: "Immediate bronchodilator nebulizers for all bronchiolitis cases" },
      { id: "c", text: "Chest physiotherapy twice daily as standard outpatient care" },
      { id: "d", text: "Supportive fluids, feeding support, and oxygen if hypoxic" },
    ],
    correctOptionId: "d",
    explanation:
      "Bronchiolitis care is supportive with monitoring of hydration and oxygenation; specific antiviral or routine bronchodilator therapy is not standard.",
    distractorExplanations: {
      a: "Typical viral bronchiolitis does not require routine antibiotics.",
      b: "Bronchodilators are not routinely effective in bronchiolitis.",
      c: "Physiotherapy is not standard first-line outpatient bronchiolitis care.",
    },
    difficulty: "medium",
    sourceNote:
      "NHS bronchiolitis condition page — https://www.nhs.uk/conditions/bronchiolitis/ supportive care.",
    sourceUrl: NHS_BRONCHIOLITIS,
    sourceQuote:
      "There's no specific treatment for bronchiolitis. It usually gets better on its own and you can look after your child at home.",
  },
  {
    id: "scfhs-snle-readiness-check-maternal-child-005",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "One hour post vaginal birth, the fundus is boggy above the umbilicus with heavy lochia. The nurse:",
    options: [
      { id: "a", text: "Defers assessment until routine postpartum day-two rounds" },
      { id: "b", text: "Documents findings but avoids notifying the obstetric team" },
      { id: "c", text: "Massages the fundus and alerts the provider per PPH protocol" },
      { id: "d", text: "Places the mother flat and restricts all oral fluids" },
    ],
    correctOptionId: "c",
    explanation:
      "Soft enlarged uterus with heavy bleeding suggests atony; fundal massage and rapid escalation follow obstetric hemorrhage algorithms.",
    distractorExplanations: {
      a: "Delayed response allows ongoing hemorrhage.",
      b: "Provider notification is required for abnormal postpartum bleeding.",
      d: "Fluid restriction is not appropriate initial management of suspected atony.",
    },
    difficulty: "hard",
    sourceNote:
      "AWHONN postpartum hemorrhage resources — stages algorithm for excessive blood loss.",
    sourceUrl: AWHONN_PPH,
    sourceQuote:
      "Access Free Resources: Risk Assessment Tool & Postpartum Hemorrhage (PPH) Stages Algorithm",
  },
  {
    id: "scfhs-snle-readiness-check-maternal-child-006",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "Immediately after a spontaneous vaginal birth in a low-resource setting, a vigorous newborn cries with good tone. Thermoregulation nursing care includes:",
    options: [
      { id: "a", text: "Skin-to-skin contact with mother and drying while covering" },
      { id: "b", text: "Placing the naked infant under a ceiling fan to stimulate crying" },
      { id: "c", text: "Separating the baby to the nursery for one hour before feeding" },
      { id: "d", text: "Routine cold water bathing to prevent hyperthermia" },
    ],
    correctOptionId: "a",
    explanation:
      "Essential newborn care emphasizes immediate drying, skin-to-skin warmth, and ongoing temperature monitoring with the mother.",
    distractorExplanations: {
      b: "Fan exposure causes heat loss in newborns.",
      c: "Early skin-to-skin supports thermoregulation and breastfeeding initiation.",
      d: "Cold bathing induces harmful hypothermia rather than preventing fever.",
    },
    difficulty: "medium",
    sourceNote:
      "WHO ENC provider guide May 2024 — place baby skin-to-skin and cover after birth.",
    sourceUrl: WHO_ENC,
    sourceQuote:
      "place the baby skin-to-skin with the mother, and cover with a dry cloth.",
  },
  {
    id: "scfhs-snle-readiness-check-maternal-child-007",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "At 32 weeks gestation, a patient reports markedly reduced fetal movement compared with baseline. After initiating tracing per unit protocol, the nurse:",
    options: [
      { id: "a", text: "Reassures her that decreased movement is normal near term" },
      { id: "b", text: "Escalates for antepartum fetal surveillance per obstetric guidance" },
      { id: "c", text: "Advises strict bed rest at home without further evaluation" },
      { id: "d", text: "Schedules a routine growth scan in four weeks only" },
    ],
    correctOptionId: "b",
    explanation:
      "Reduced fetal movement warrants timely evaluation including nonstress testing or biophysical profiling per antepartum surveillance protocols.",
    distractorExplanations: {
      a: "Marked change from baseline movement requires assessment, not dismissal.",
      c: "Home bed rest alone bypasses indicated fetal testing.",
      d: "Delayed imaging misses acute compromise that needs prompt surveillance.",
    },
    difficulty: "hard",
    sourceNote:
      "ACOG Practice Bulletin antepartum fetal surveillance — fetal kick count counseling.",
    sourceUrl: ACOG_ANTEPARTUM,
    sourceQuote:
      ", and provide updated information regarding fetal kick counts.",
  },
  {
    id: "scfhs-snle-readiness-check-maternal-child-008",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "maternal-child",
    prompt:
      "A toddler with viral gastroenteritis drinks little but remains alert with slightly sunken eyes. The nurse encourages caregivers to offer:",
    options: [
      { id: "a", text: "Strict NPO for 24 hours to rest the inflamed gut" },
      { id: "b", text: "Sugary sports drinks as the main rehydration fluid" },
      { id: "c", text: "Oral rehydration sachets mixed with water as directed" },
      { id: "d", text: "Immediate discharge with no instructions if the child smiles" },
    ],
    correctOptionId: "c",
    explanation:
      "Mild dehydration in alert children is managed with oral rehydration solution and close monitoring; IV fluids are reserved for severe dehydration or intolerance.",
    distractorExplanations: {
      a: "Withholding all fluids worsens dehydration unless vomiting prevents intake.",
      b: "High-sugar drinks are not appropriate primary rehydration for gastroenteritis.",
      d: "Caregivers need volume targets and danger signs before discharge.",
    },
    difficulty: "medium",
    sourceNote:
      "NHS diarrhoea and vomiting — https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/ oral rehydration powder.",
    sourceUrl: "https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/",
    sourceQuote:
      "oral rehydration powder that you mix with water to make a drink",
  },
  // —— management-leadership (2) ——
  {
    id: "scfhs-snle-readiness-check-management-leadership-001",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "management-leadership",
    prompt:
      "Three nurses call in sick on a surgical unit already at minimum staffing. As charge nurse, the priority action is to:",
    options: [
      { id: "a", text: "Silently assign each nurse six high-acuity patients" },
      { id: "b", text: "Cancel safety huddles to save documentation time" },
      { id: "c", text: "Alert leadership and rebalance assignments within safe ratios" },
      { id: "d", text: "Send a float nurse home early to reduce overtime costs" },
    ],
    correctOptionId: "c",
    explanation:
      "Unit-level leadership escalates staffing gaps, rebalances workloads, and maintains frontline safety rather than concealing unsafe ratios.",
    distractorExplanations: {
      a: "Silent overload endangers patients and staff without resource escalation.",
      b: "Huddles coordinate care during crises and should continue.",
      d: "Releasing staff worsens a shortage already below baseline.",
    },
    difficulty: "medium",
    sourceNote:
      "SCFHS SNLE Applicant Guide 2025 — Nursing Management and Leadership blueprint (10%).",
    sourceUrl: SNLE_GUIDE,
    sourceQuote:
      "Nursing Management and Leadership This pertainsto the performance of leadership functions at the frontline on a nursing unit level that ensures that nursing care is delivered safely",
  },
  {
    id: "scfhs-snle-readiness-check-management-leadership-002",
    examSlug: "scfhs-snle-readiness-check",
    topicId: "management-leadership",
    prompt:
      "A barcode medication scan shows a wrong patient wristband match during evening med pass. The nurse leader's immediate systems focus is to:",
    options: [
      { id: "a", text: "Halt the dose, investigate the mismatch, and reinforce BCMA workflow" },
      { id: "b", text: "Override the alert routinely to maintain medication timeliness" },
      { id: "c", text: "Disable barcode scanning on the unit until next month" },
      { id: "d", text: "Blame the newest nurse publicly at shift report" },
    ],
    correctOptionId: "a",
    explanation:
      "Nursing informatics supports safe care by stopping administration when BCMA flags a mismatch and analyzing contributing workflow issues.",
    distractorExplanations: {
      b: "Routine overrides defeat the purpose of barcode safety checks.",
      c: "Turning off BCMA removes a key error-reduction layer.",
      d: "Public blame undermines reporting and quality improvement culture.",
    },
    difficulty: "easy",
    sourceNote:
      "SCFHS SNLE Applicant Guide 2025 — Nursing informatics for safe patient care delivery.",
    sourceUrl: SNLE_GUIDE,
    sourceQuote:
      "Nursing informatics for safe and legal delivery of patient  care  Research and Evidence Based Practice",
  },
];

const topicExpect = {
  "nursing-fundamentals": 5,
  "adult-health": 10,
  "maternal-child": 8,
  "management-leadership": 2,
};
const topicCounts = Object.fromEntries(Object.keys(topicExpect).map((k) => [k, 0]));
for (const q of questions) {
  topicCounts[q.topicId] = (topicCounts[q.topicId] ?? 0) + 1;
}
for (const [topic, n] of Object.entries(topicExpect)) {
  if (topicCounts[topic] !== n) {
    console.error(`Topic count mismatch ${topic}: got ${topicCounts[topic]}, want ${n}`);
    process.exit(1);
  }
}

const outPath = join(
  process.cwd(),
  "src/data/mock-exams/scfhs-snle-readiness-check.json",
);
writeFileSync(outPath, `${JSON.stringify(questions, null, 2)}\n`);

const violations = auditGulfDemandTestBank(questions);
const dhaPath = join(process.cwd(), "src/data/mock-exams/dha-registered-nurse-readiness-check.json");
const dha = JSON.parse(readFileSync(dhaPath, "utf8"));
violations.push(...auditCrossNursingStemOverlap(dha, questions));

if (violations.length) {
  console.error("Violations:", violations.length);
  for (const v of violations.slice(0, 50)) {
    console.error(`${v.questionId} [${v.code}] ${v.detail}`);
  }
  process.exit(1);
}
console.log("OK", questions.length, "questions");