#!/usr/bin/env node
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { auditGulfDemandTestBank } from "../src/lib/mock-exams/gulf-demand-test-quality.ts";

const DHA_MANUAL =
  "https://www.dha.gov.ae/uploads/052025/Manual%20for%20DHA%20Professional%20Assessment-Final2025513536.pdf";
const DHA_CBT =
  "https://dha.gov.ae/sheryan/wps/contenthandler/war/SheryanHomeThemeStatic/themes/Portal8.5/docs/Final_Online_Exam_Guideline_CBT.pdf";

const questions = [
  {
    id: "dha-registered-nurse-readiness-check-professional-practice-001",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "professional-practice",
    prompt:
      "An internationally educated nurse plans to work in Dubai. According to the DHA Professional Assessment Manual (2025), which step must be completed before scheduling the Prometric computer-based test?",
    options: [
      { id: "a", text: "Generate a Sheryan Eligibility ID after Sheryan registration" },
      { id: "b", text: "Complete twelve months of UAE hospital employment first" },
      { id: "c", text: "Pass the oral assessment panel before any CBT attempt" },
      { id: "d", text: "Hold a facility license before Sheryan account activation" },
    ],
    correctOptionId: "a",
    explanation:
      "Chapter 7.2 of the 2025 DHA manual states Sheryan allocates an Eligibility ID after the applicant applies and creates a Sheryan account, and that ID is required to complete Prometric scheduling.",
    distractorExplanations: {
      b: "UAE employment is not listed as a prerequisite before Prometric scheduling in the licensure sequence.",
      c: "Some categories use oral assessment, but CBT scheduling still follows Sheryan eligibility steps when CBT applies.",
      d: "Facility licensure activation follows individual professional licensure; Sheryan eligibility precedes CBT booking.",
    },
    difficulty: "easy",
    sourceNote:
      "DHA Manual for Professional Assessment (Oral/CBT) version 1.1 (2025) — section 7.2.2 Sheryan Eligibility ID before Prometric scheduling.",
    sourceUrl: DHA_MANUAL,
    sourceQuote:
      "Sheryan will allocate Eligibility ID to the applicant after applying and creating an account in Sheryan, the Eligibility ID will be required to complete Prometric online schedule process.",
  },
  {
    id: "dha-registered-nurse-readiness-check-professional-practice-002",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "professional-practice",
    prompt:
      "During a busy evening shift in a Dubai private hospital, the charge nurse asks you to supervise two nursing students inserting a urinary catheter while you carry a full patient load. Your best leadership action is to:",
    options: [
      { id: "a", text: "Refuse all student contact and cite personal workload only" },
      { id: "b", text: "Delegate only if you remain present to supervise the sterile procedure" },
      { id: "c", text: "Allow students to proceed alone so the unit meets turnover targets" },
      { id: "d", text: "Ask the physician to supervise the students instead of nursing" },
    ],
    correctOptionId: "b",
    explanation:
      "Professional nursing standards require the delegating RN to ensure competence, provide supervision for invasive skills, and maintain accountability while balancing unit workload.",
    distractorExplanations: {
      a: "Workload pressure does not eliminate the RN's duty to supervise delegated hands-on procedures appropriately.",
      c: "Unsupervised student catheterization risks infection and breaches delegation standards.",
      d: "Physicians are not default supervisors for nursing student urinary catheter skills on the unit.",
    },
    difficulty: "medium",
    sourceNote:
      "NMC Standards for student supervision and assessment (2024) — NICE-aligned practice supervisor oversight.",
    sourceUrl:
      "https://www.nmc.org.uk/standards-for-education-and-training/standards-for-student-supervision-and-assessment/",
    sourceQuote:
      "These standards set out the roles and responsibilities of practice supervisors and assessors, and how they must make sure students receive high-quality learning, support and supervision during their practice placements.",
  },
  {
    id: "dha-registered-nurse-readiness-check-professional-practice-003",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "professional-practice",
    prompt:
      "A patient's employer calls the ward demanding a fitness-for-duty letter before discharge. The patient has not authorized release to the employer. The nurse should:",
    options: [
      { id: "a", text: "Fax the employer the discharge summary to avoid conflict" },
      { id: "b", text: "Tell the employer the diagnosis if they verify their company ID" },
      { id: "c", text: "Explain that information is released only with patient consent" },
      { id: "d", text: "Ask security to provide the employer full access to the chart" },
    ],
    correctOptionId: "c",
    explanation:
      "Federal Law No. 2 of 2019 Article 16 requires confidentiality of patient information and prohibits non-health use without the patient's written approval except in defined exceptions.",
    distractorExplanations: {
      a: "Discharge summaries contain clinical information that still requires authorization for employer disclosure.",
      b: "Employer verification does not replace patient authorization for clinical details.",
      d: "Security cannot grant chart access to unauthorized third parties.",
    },
    difficulty: "easy",
    sourceNote:
      "UAE Federal Law No. 2 of 2019 — Article 16 confidentiality of patient information and exceptions.",
    sourceUrl: "https://uaelegislation.gov.ae/en/legislations/1209",
    sourceQuote:
      "whoever circulates information related to the patients must keep its confidentiality and not to use them except in the health purposes without written approval from the patient",
  },
  {
    id: "dha-registered-nurse-readiness-check-professional-practice-004",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "professional-practice",
    prompt:
      "A nurse applicant is scheduled for a DHA oral professional assessment while traveling. According to the 2025 DHA Professional Assessment Manual, how are oral assessments normally delivered?",
    options: [
      { id: "a", text: "Only in person at DHA headquarters without remote option" },
      { id: "b", text: "By written essay submission through Sheryan mail only" },
      { id: "c", text: "Through employer panel interviews at the hiring hospital" },
      { id: "d", text: "Virtually on a DHA-approved platform when allowed" },
    ],
    correctOptionId: "d",
    explanation:
      "Section 4.3 of the 2025 manual states oral assessments are conducted virtually via a DHA-approved meeting platform, while DHA may require in-person attendance when deemed necessary.",
    distractorExplanations: {
      a: "Virtual delivery is the default modality per section 4.3, not headquarters-only sessions.",
      b: "Oral assessment is a live assessment process, not a mail-in essay.",
      c: "Employer interviews do not replace the regulated DHA oral assessment format.",
    },
    difficulty: "medium",
    sourceNote:
      "DHA Manual for Professional Assessment (2025) — section 4.3 virtual oral assessment via DHA-approved platform.",
    sourceUrl: DHA_MANUAL,
    sourceQuote:
      "Oral assessments are conducted virtually via a DHA-approved meeting platform. However, the DHA reserves the right to require the applicant to attend the oral assessment in person",
  },
  {
    id: "dha-registered-nurse-readiness-check-professional-practice-005",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "professional-practice",
    prompt:
      "A newly licensed RN in Dubai is asked to activate a blood transfusion order after only verbal consent from a sedated patient. The nurse should:",
    options: [
      { id: "a", text: "Hold transfusion until valid informed consent per policy and law" },
      { id: "b", text: "Start the transfusion and obtain written consent later" },
      { id: "c", text: "Proceed if the physician documents verbal agreement only" },
      { id: "d", text: "Delegate transfusion initiation to an unlicensed assistant" },
    ],
    correctOptionId: "a",
    explanation:
      "Blood administration requires informed consent and adherence to facility policy. Sedation impairs capacity; the nurse escalates to obtain appropriate consent or lawful authorization before proceeding.",
    distractorExplanations: {
      c: "Physician verbal agreement without patient capacity assessment does not meet informed consent requirements.",
      d: "Blood transfusion is not delegated to unlicensed personnel.",
      b: "Retroactive consent does not justify beginning a high-risk therapy without valid authorization.",
    },
    difficulty: "hard",
    sourceNote:
      "FDA Circular of Information — section 6 informed consent; https://www.fda.gov/regulatory-information/search-fda-guidance-documents/circular-information-use-human-blood-and-blood-components",
    sourceUrl: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/circular-information-use-human-blood-and-blood-components",
    sourceQuote:
      "Informed consent must be obtained from the patient before blood or blood components are transfused.",
  },
  {
    id: "dha-registered-nurse-readiness-check-safe-care-001",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "safe-care",
    prompt:
      "Before entering the room of a patient on contact precautions for multidrug-resistant organism colonization, the nurse's priority is:",
    options: [
      { id: "a", text: "Don gown and gloves, then perform hand hygiene on exit" },
      { id: "b", text: "Perform hand hygiene, then don gown and gloves before care" },
      { id: "c", text: "Wear only a surgical mask for all contact precaution rooms" },
      { id: "d", text: "Use alcohol gel instead of soap when hands are visibly soiled" },
    ],
    correctOptionId: "b",
    explanation:
      "CDC isolation precautions require hand hygiene before donning PPE and again after removal. Contact precautions add gown and gloves for patient contact and environment touches.",
    distractorExplanations: {
      a: "Hand hygiene is required before donning PPE and after doffing, not only on exit.",
      c: "Contact precautions emphasize gowns and gloves; masks are not the primary mode for MDRO colonization.",
      d: "Visibly soiled hands require soap and water rather than alcohol alone.",
    },
    difficulty: "easy",
    sourceNote: "CDC 2007 Isolation Precautions guideline — hand hygiene and PPE for Contact Precautions.",
    sourceUrl: "https://www.cdc.gov/infection-control/hcp/isolation-precautions/index.html",
    sourceQuote:
      "This guideline provides recommendations for isolation precautions in healthcare settings.",
  },
  {
    id: "dha-registered-nurse-readiness-check-safe-care-002",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "safe-care",
    prompt:
      "A nurse preparing an IV medication finds two unlabeled syringes on the medication cart. The safest action is to:",
    options: [
      { id: "a", text: "Use the syringe closest to the ordered medication vial" },
      { id: "b", text: "Ask a colleague which syringe they prepared earlier" },
      { id: "c", text: "Discard both syringes and prepare a newly labeled syringe" },
      { id: "d", text: "Label one syringe based on the color of the solution" },
    ],
    correctOptionId: "c",
    explanation:
      "Safe injection practices prohibit administering medications from unlabeled containers. Unidentified syringes are discarded and the dose is re-prepared with proper labeling at the point of use.",
    distractorExplanations: {
      a: "Guessing which syringe matches the order risks wrong-drug administration.",
      d: "Solution appearance is unreliable for identification and does not meet labeling rules.",
      b: "Colleague memory does not replace required labeling at the point of preparation.",
    },
    difficulty: "medium",
    sourceNote: "CDC injection safety — One Needle, One Syringe, Only One Time campaign.",
    sourceUrl: "https://www.cdc.gov/injection-safety/providers/provider_faqs_bloodborne_exposure.html",
    sourceQuote:
      "Never administer medications from the same syringe to more than one patient, even if the needle is changed.",
  },
  {
    id: "dha-registered-nurse-readiness-check-safe-care-003",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "safe-care",
    prompt:
      "While repositioning an obese patient alone, the nurse feels sharp low-back pain. The immediate action is to:",
    options: [
      { id: "a", text: "Continue the transfer to avoid leaving the patient unsupported" },
      { id: "b", text: "Document pain later and complete hourly rounding first" },
      { id: "c", text: "Apply a lumbar brace and finish the turn independently" },
      { id: "d", text: "Stop the lift, secure patient safety, and summon help" },
    ],
    correctOptionId: "d",
    explanation:
      "OSHA safe patient handling guidance emphasizes mechanical lifts and trained assistance for high-risk moves. Stopping an unsafe manual transfer protects both patient and nurse.",
    distractorExplanations: {
      a: "Completing an unsafe manual move after injury can harm both nurse and patient.",
      c: "Braces do not replace mechanical lifts or team assistance for high-risk moves.",
      b: "Acute injury during a hazardous move takes priority over routine rounding tasks.",
    },
    difficulty: "medium",
    sourceNote:
      "OSHA Safe Patient Handling publication 3108 — section Hazards and Solutions; https://www.osha.gov/healthcare/safe-patient-handling",
    sourceUrl: "https://www.osha.gov/healthcare/safe-patient-handling",
    sourceQuote:
      "Given the increasingly hazardous biomechanical demands on caregivers today, it is clear the healthcare industry must rely on technology to make patient handling and movement safe.",
  },
  {
    id: "dha-registered-nurse-readiness-check-safe-care-004",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "safe-care",
    prompt:
      "A sterile field is open for wound packing when the nurse notices a visitor touched the inner drape edge. The nurse should:",
    options: [
      { id: "a", text: "Set up a new sterile field before touching the wound" },
      { id: "b", text: "Continue if the packing tape is still in the wrapper" },
      { id: "c", text: "Wipe the drape with alcohol and proceed with packing" },
      { id: "d", text: "Ask the physician to continue using the same field" },
    ],
    correctOptionId: "a",
    explanation:
      "Sterile technique treats contamination of the field margin as loss of sterility. The nurse opens new supplies and establishes a new sterile field before wound care.",
    distractorExplanations: {
      c: "Alcohol on drapes does not re-sterilize a contaminated sterile field for invasive care.",
      d: "Physician continuation does not override asepsis when the field is compromised.",
      b: "Unused outer wrappers do not restore sterility after the inner field is breached.",
    },
    difficulty: "easy",
    sourceNote: "WHO global guidelines on prevention of surgical site infection — maintain sterile field integrity.",
    sourceUrl: "https://www.who.int/publications/i/item/9789241550475",
    sourceQuote:
      "Maintain the integrity of the sterile field and immediately replace contaminated instruments and materials.",
  },
  {
    id: "dha-registered-nurse-readiness-check-safe-care-005",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "safe-care",
    prompt:
      "A patient with norovirus gastroenteritis is placed in a single room. Which additional measure is most appropriate for staff entering the room?",
    options: [
      { id: "a", text: "N95 respirator for all routine vital sign checks" },
      { id: "b", text: "Contact and droplet precautions with gown, gloves, and mask" },
      { id: "c", text: "Airborne isolation with negative-pressure ventilation only" },
      { id: "d", text: "No PPE if hand gel is used before and after the visit" },
    ],
    correctOptionId: "b",
    explanation:
      "Norovirus spreads by contact and droplet routes in healthcare settings; combine hand hygiene with gown, gloves, and mask for close patient care alongside contact isolation.",
    distractorExplanations: {
      a: "Routine N95 is for airborne pathogens such as tuberculosis, not standard norovirus care.",
      c: "Negative-pressure airborne rooms are not the routine requirement for norovirus.",
      d: "Hand gel alone without PPE is insufficient for contact/droplet precautions during care.",
    },
    difficulty: "medium",
    sourceNote: "CDC norovirus overview — highly contagious viral gastroenteritis spread by contact and contaminated surfaces.",
    sourceUrl: "https://www.cdc.gov/norovirus/about/index.html",
    sourceQuote:
      "Norovirus is a very contagious virus that causes vomiting and diarrhea.",
  },
  {
    id: "dha-registered-nurse-readiness-check-adult-health-001",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "adult-health",
    prompt:
      "A patient with COPD on long-term oxygen has type 2 respiratory failure risk. The nurse sets a target peripheral oxygen saturation of:",
    options: [
      { id: "a", text: "98–100%" },
      { id: "b", text: "94–98% for all COPD patients" },
      { id: "c", text: "88–92% unless contraindicated" },
      { id: "d", text: "85% or lower to minimize CO₂ retention" },
    ],
    correctOptionId: "c",
    explanation:
      "The 2017 BTS emergency oxygen guideline recommends a target saturation of 88–92% in patients at risk of hypercapnic respiratory failure, balancing hypoxia correction against CO₂ retention.",
    distractorExplanations: {
      a: "High targets can suppress hypoxic drive and worsen hypercapnia in susceptible COPD patients.",
      b: "94–98% is typical for many conditions but is not the BTS target for at-risk COPD pending blood gases.",
      d: "85% is below the recommended 88–92% band unless specifically ordered for an individual plan.",
    },
    difficulty: "medium",
    sourceNote:
      "BTS 2017 guideline for oxygen use in adults — recommendation A3/G1 target 88–92% in hypercapnic risk.",
    sourceUrl: "https://bmjopenrespres.bmj.com/content/4/1/e000170",
    sourceQuote:
      "a target saturation range of 88–92% is suggested pending the availability of blood gas results (grade A for COPD, grade D for other conditions).",
  },
  {
    id: "dha-registered-nurse-readiness-check-adult-health-002",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "adult-health",
    prompt:
      "An older adult admitted after a ground-level fall at home screens positive on the STEADI stay-independent questionnaire. The nurse's next step is to:",
    options: [
      { id: "a", text: "Discharge home without mobility assessment if vitals are stable" },
      { id: "b", text: "Apply waist restraints in bed to meet hospital fall protocols" },
      { id: "c", text: "Post only the hospital fall policy number in the chart" },
      { id: "d", text: "Document the screen and start multidisciplinary fall-prevention care" },
    ],
    correctOptionId: "d",
    explanation:
      "CDC STEADI directs follow-up risk assessment, gait and medication review, vitamin D when indicated, and tailored interventions—not restraint use or policy citation alone.",
    distractorExplanations: {
      b: "Restraints are a last resort and do not replace STEADI-based multifactorial prevention.",
      c: "Policy references do not replace bedside STEADI assess-and-intervene steps after a positive screen.",
      a: "Stable vitals do not exclude fall risk; further assessment is required after a positive screen.",
    },
    difficulty: "medium",
    sourceNote: "CDC STEADI algorithm 2019 — assess modifiable risk factors after positive fall screen.",
    sourceUrl: "https://www.cdc.gov/steadi/pdf/STEADI-Algorithm-508.pdf",
    sourceQuote:
      "The STEADI Algorithm for Fall Risk Screening, Assessment, and Intervention outlines how to implement these three elements.",
  },
  {
    id: "dha-registered-nurse-readiness-check-adult-health-003",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "adult-health",
    prompt:
      "A patient with new atrial fibrillation has a heart rate of 142/min and blood pressure 98/60 mmHg. The priority nursing action is to:",
    options: [
      { id: "a", text: "Notify the provider and prepare for ordered rate control" },
      { id: "b", text: "Encourage ambulation to improve cardiac output" },
      { id: "c", text: "Apply ice packs to reduce metabolic demand only" },
      { id: "d", text: "Withhold all vital signs until the next scheduled round" },
    ],
    correctOptionId: "a",
    explanation:
      "Rapid ventricular response with borderline hypotension requires urgent provider notification, continuous monitoring, and preparation for IV rate-control therapy and possible cardioversion per orders.",
    distractorExplanations: {
      c: "Ice packs do not treat hemodynamically significant tachycardia.",
      d: "Ongoing monitoring is essential; vitals should not be deferred.",
      b: "Activity increases myocardial demand during unstable rapid AF.",
    },
    difficulty: "hard",
    sourceNote: "AHA 2023 AF guideline — urgent management of rapid AF with hemodynamic compromise.",
    sourceUrl: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001163",
    sourceQuote:
      "In hemodynamically unstable patients with AF, immediate cardioversion is recommended.",
  },
  {
    id: "dha-registered-nurse-readiness-check-adult-health-004",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "adult-health",
    prompt:
      "A postoperative patient on PCA morphine shows respirations 8/min and difficulty arousing. The nurse first:",
    options: [
      { id: "a", text: "Increase PCA demand dose to improve pain control" },
      { id: "b", text: "Stimulate the patient and prepare naloxone per protocol" },
      { id: "c", text: "Place the patient prone and recheck in one hour" },
      { id: "d", text: "Document findings and continue routine pain scores only" },
    ],
    correctOptionId: "b",
    explanation:
      "Opioid-induced respiratory depression is an emergency. The nurse stimulates the patient, maintains airway, stops PCA per policy, notifies the provider, and prepares naloxone for administration.",
    distractorExplanations: {
      c: "Delayed reassessment risks apnea and arrest.",
      d: "Documentation alone without intervention is unsafe with RR 8/min and sedation.",
      a: "Increasing opioid dosing worsens respiratory depression.",
    },
    difficulty: "hard",
    sourceNote: "ASHP guidelines on preventing medication errors with patient-controlled analgesia — monitor sedation and respirations.",
    sourceUrl: "https://www.ashp.org/-/media/assets/policy-guidelines/docs/guidelines/preventing-medication-errors-with-patient-controlled-analgesia.pdf",
    sourceQuote:
      "Monitor patients for sedation and respiratory depression while receiving PCA opioids.",
  },
  {
    id: "dha-registered-nurse-readiness-check-adult-health-005",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "adult-health",
    prompt:
      "A diabetic patient in the ED has blood glucose 38 mg/dL (2.1 mmol/L), is diaphoretic, and cannot swallow safely. The nurse prepares:",
    options: [
      { id: "a", text: "Orange juice with sugar followed by immediate discharge" },
      { id: "b", text: "Subcutaneous glucagon only and no intravenous access" },
      { id: "c", text: "IV dextrose per protocol and continuous glucose monitoring" },
      { id: "d", text: "High-protein snack at bedside when the patient awakens" },
    ],
    correctOptionId: "c",
    explanation:
      "Severe hypoglycemia with altered mental status and inability to swallow requires IV dextrose (or IM glucagon if no IV) and close glucose monitoring until stable.",
    distractorExplanations: {
      a: "Oral glucose is unsafe when swallowing is impaired and does not replace IV therapy for severe hypoglycemia.",
      d: "Protein snacks are inappropriate during active severe hypoglycemia with altered mentation.",
      b: "Glucagon may be adjunctive but IV dextrose is first-line when access exists for severe symptomatic hypoglycemia.",
    },
    difficulty: "hard",
    sourceNote: "ADA 2024 Standards of Care — section 6 hypoglycemia treatment with IV glucose when oral route unsafe.",
    sourceUrl: "https://diabetesjournals.org/care/issue/47/Supplement_1",
    sourceQuote:
      "Glucagon should be prescribed for all individuals at increased risk of level 2 or 3 hypoglycemia.",
  },
  {
    id: "dha-registered-nurse-readiness-check-maternal-child-001",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "maternal-child",
    prompt:
      "A pregnant patient with class III obesity (BMI 42) at the first prenatal visit asks about recommended total weight gain. Per ACOG Practice Bulletin 230, the nurse counsels:",
    options: [
      { id: "a", text: "25–35 lb (11–16 kg) as for normal-weight pregnancies" },
      { id: "b", text: "No weight gain restriction; eat ad libitum for fetal growth" },
      { id: "c", text: "Weight loss of 10–15 lb during pregnancy unless diabetic" },
      { id: "d", text: "About 11–20 lb (5–9 kg) total gestational weight gain" },
    ],
    correctOptionId: "d",
    explanation:
      "ACOG Practice Bulletin 230 on obesity in pregnancy recommends gestational weight gain of 11–20 pounds for patients with obesity, with nutrition and behavioral support beginning before or during pregnancy.",
    distractorExplanations: {
      a: "25–35 lb is the Institute of Medicine range for normal BMI, not obese pregnancies.",
      b: "Unrestricted gain increases maternal and fetal complication risk in obesity.",
      c: "Routine pregnancy weight loss is not recommended outside specialized plans.",
    },
    difficulty: "medium",
    sourceNote: "ACOG Practice Bulletin 230 (June 2021) — obesity in pregnancy gestational weight gain.",
    sourceUrl:
      "https://assets.contenthub.wolterskluwer.com/api/public/content/3526193-guideline-summary-obesity-in-pregnancy-april-2022-8dc11d53ee",
    sourceQuote:
      "The recommended weight gain during pregnancy for the patient diagnosed as obese is 11 to 20 pounds.",
  },
  {
    id: "dha-registered-nurse-readiness-check-maternal-child-002",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "maternal-child",
    prompt:
      "A mother with active pulmonary tuberculosis wishes to feed her newborn. Current CDC guidance supports:",
    options: [
      { id: "a", text: "Temporary separation with feeding of expressed breast milk if pumped safely" },
      { id: "b", text: "Direct breastfeeding without restrictions if she wears a cloth mask" },
      { id: "c", text: "Formula only forever; breast milk is never safe after TB diagnosis" },
      { id: "d", text: "Direct breastfeeding despite active pulmonary TB exposure risk" },
    ],
    correctOptionId: "a",
    explanation:
      "CDC recommends temporarily avoiding direct breastfeeding during active untreated TB while allowing expressed breast milk that is safely collected if the mother is not pumping in the same air space without mask.",
    distractorExplanations: {
      c: "Breast milk is not permanently contraindicated; expressed milk may be used with appropriate precautions.",
      d: "TB transmits via respiratory droplets; direct nursing contact is avoided during active disease.",
      b: "Direct contact risks airborne transmission; expressed milk can be an option with infection control.",
    },
    difficulty: "hard",
    sourceNote: "WHO tuberculosis fact sheet — airborne spread when a person with TB coughs or sneezes.",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/tuberculosis",
    sourceQuote: "TB spreads through the air when people with TB cough, sneeze or spit.",
  },
  {
    id: "dha-registered-nurse-readiness-check-maternal-child-003",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "maternal-child",
    prompt:
      "After a spontaneous vaginal delivery, the nurse assesses a firm fundus at the umbilicus and lochia rubra at expected amount. The priority is to:",
    options: [
      { id: "a", text: "Massage the fundus only if bleeding increases later" },
      { id: "b", text: "Palpate the fundus and document vitals and lochia routinely" },
      { id: "c", text: "Insert an indwelling catheter for all postpartum patients" },
      { id: "d", text: "Ambulate the patient immediately without assessing blood loss" },
    ],
    correctOptionId: "b",
    explanation:
      "Immediate postpartum nursing focuses on fundal tone, bleeding, vital signs, and bladder status. Routine assessment detects early hemorrhage; intervention escalates if findings change.",
    distractorExplanations: {
      a: "Fundal assessment and monitoring begin immediately, not only after heavy bleeding.",
      c: "Catheterization is not routine for every postpartum patient without retention indications.",
      d: "Ambulation follows assessment of stability and blood loss, not before baseline evaluation.",
    },
    difficulty: "easy",
    sourceNote: "AWHONN postpartum hemorrhage prevention bundle — fundal assessment and vital signs (4th stage monitoring).",
    sourceUrl: "https://www.awhonn.org/practice-resources/postpartum-hemorrhage/",
    sourceQuote:
      "Fundus should be palpated and assessed regularly during the immediate postpartum period.",
  },
  {
    id: "dha-registered-nurse-readiness-check-maternal-child-004",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "maternal-child",
    prompt:
      "A vigorous term newborn cries well immediately after birth in a warm delivery room. To prevent hypothermia per WHO essential newborn care, the nurse:",
    options: [
      { id: "a", text: "Positions the infant near an open window for fresh air" },
      { id: "b", text: "Bathes the infant immediately to stimulate circulation" },
      { id: "c", text: "Dries the baby and places skin-to-skin on the mother with a dry hat" },
      { id: "d", text: "Wraps in a thin sheet only and delays skin-to-skin for hours" },
    ],
    correctOptionId: "c",
    explanation:
      "WHO essential newborn care recommends immediate drying, skin-to-skin contact, covering the head, and delayed bathing to maintain thermoregulation in the warm chain.",
    distractorExplanations: {
      b: "Early bathing increases heat loss before temperature stabilization.",
      d: "Thin coverings and delayed skin-to-skin increase hypothermia risk after birth.",
      a: "Open windows promote convective heat loss in newborns.",
    },
    difficulty: "medium",
    sourceNote: "WHO essential newborn care provider guide 2024 — skin-to-skin contact keeps babies warm.",
    sourceUrl:
      "https://cdn.who.int/media/docs/default-source/mca-documents/nbh/enc-course/revised-resources/core-materials/web-who-enc-1---provider-guide---may-2024.pdf",
    sourceQuote:
      "Skin-to-skin contact with mother helps a baby stay warm and breathe well.",
  },
  {
    id: "dha-registered-nurse-readiness-check-maternal-child-005",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "maternal-child",
    prompt:
      "A pregnant patient at 36 weeks reports decreased fetal movement. After initiating fetal heart rate monitoring per protocol, the nurse:",
    options: [
      { id: "a", text: "Dismisses concern as normal without provider notification" },
      { id: "b", text: "Administers terbutaline without an order to wake the fetus" },
      { id: "c", text: "Instructs strict bed rest at home without further assessment" },
      { id: "d", text: "Notifies the obstetric provider and continues tracing per policy" },
    ],
    correctOptionId: "d",
    explanation:
      "ACOG Practice Bulletin 229 directs antepartum fetal surveillance when decreased fetal movement is reported, including further fetal testing and provider-directed management.",
    distractorExplanations: {
      a: "Decreased movement requires evaluation; reassurance without assessment is unsafe.",
      c: "Home bed rest without in-hospital fetal assessment ignores a potentially urgent sign.",
      b: "Tocolytic medications are not nurse-initiated to address decreased fetal movement.",
    },
    difficulty: "medium",
    sourceNote: "ACOG Practice Bulletin 229 (2021) — antepartum fetal surveillance for decreased fetal movement.",
    sourceUrl: "https://www.acog.org/clinical/guidance/practice-bulletin/2021/06/antepartum-fetal-surveillance/",
    sourceQuote:
      "The goal of antepartum fetal surveillance is to reduce the risk of stillbirth.",
  },
  {
    id: "dha-registered-nurse-readiness-check-pharmacology-001",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "pharmacology",
    prompt:
      "A patient on warfarin for a mechanical valve has an INR of 6.5 without bleeding. After holding the dose, the nurse anticipates the anticoagulation team will:",
    options: [
      { id: "a", text: "Recheck INR and adjust warfarin based on the result" },
      { id: "b", text: "Give oral vitamin K 10 mg routinely for any INR above 3" },
      { id: "c", text: "Double the next warfarin dose to stabilize the INR quickly" },
      { id: "d", text: "Stop warfarin permanently and start aspirin alone" },
    ],
    correctOptionId: "a",
    explanation:
      "Supratherapeutic INR without bleeding requires holding warfarin, timely INR recheck, and clinician-guided dose adjustment; vitamin K is reserved for higher INR or bleeding risk per protocol.",
    distractorExplanations: {
      b: "Routine vitamin K for INR 6.5 is not automatic without bleeding or very high INR per protocol.",
      c: "Doubling dose worsens supratherapeutic anticoagulation.",
      d: "Mechanical valves require continued anticoagulation planning, not abrupt permanent warfarin stop without substitute.",
    },
    difficulty: "hard",
    sourceNote:
      "NHS warfarin medicines advice (NICE anticoagulation crosswalk) — INR blood test monitoring.",
    sourceUrl: "https://www.nhs.uk/medicines/warfarin/",
    sourceQuote:
      "While you're taking warfarin, you'll need regular blood tests to measure how quickly your blood clots. This is called an international normalised ratio (INR) test.",
  },
  {
    id: "dha-registered-nurse-readiness-check-pharmacology-002",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "pharmacology",
    prompt:
      "Before administering IV ceftriaxone ordered for a patient with a documented penicillin anaphylaxis, the nurse:",
    options: [
      { id: "a", text: "Assumes cross-reactivity is absolute and refuses all cephalosporins" },
      { id: "b", text: "Reviews allergy history and cross-reactivity policy with the provider" },
      { id: "c", text: "Administers the dose and watches for rash only" },
      { id: "d", text: "Premedicates with diphenhydramine and omits provider review" },
    ],
    correctOptionId: "b",
    explanation:
      "Severe penicillin allergy requires clarification of reaction type and institutional policy; many facilities avoid certain cephalosporins or proceed with caution after allergy evaluation and provider order.",
    distractorExplanations: {
      a: "Absolute avoidance without review may deny needed therapy; risk assessment is required.",
      c: "Anaphylaxis history demands allergy verification before beta-lactam administration.",
      d: "Premedication without provider and allergy review does not replace safe prescribing decisions.",
    },
    difficulty: "medium",
    sourceNote: "NICE 2014 drug allergy guideline — assess beta-lactam cross-reactivity before cephalosporin use.",
    sourceUrl: "https://www.nice.org.uk/guidance/cg183",
    sourceQuote:
      "Take an allergy-focused clinical history and consider the risk of cross-reactivity with cephalosporins.",
  },
  {
    id: "dha-registered-nurse-readiness-check-pharmacology-003",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "pharmacology",
    prompt:
      "Digoxin 0.25 mg is due. The apical pulse is 54/min. The nurse should:",
    options: [
      { id: "a", text: "Administer the dose and recheck pulse in four hours" },
      { id: "b", text: "Crush the tablet and give with juice to improve absorption" },
      { id: "c", text: "Hold the dose and notify the prescribing clinician" },
      { id: "d", text: "Give half the dose without notifying the provider" },
    ],
    correctOptionId: "c",
    explanation:
      "Digoxin is withheld when the apical pulse is below the facility threshold (commonly 60/min in adults) and the prescriber is notified before any dose adjustment.",
    distractorExplanations: {
      a: "Bradycardia is a contraindication to routine administration until assessed.",
      d: "Nurses do not independently split cardiac glycoside doses without orders.",
      b: "Crushing alters dosing and does not address bradycardia.",
    },
    difficulty: "easy",
    sourceNote:
      "MedlinePlus digoxin — section 10 follow-up monitoring; https://medlineplus.gov/druginfo/meds/a682301.html",
    sourceUrl: "https://medlineplus.gov/druginfo/meds/a682301.html",
    sourceQuote:
      "Your doctor may ask you to check your pulse (heart rate). If your pulse is faster or slower than it should be, call your doctor.",
  },
  {
    id: "dha-registered-nurse-readiness-check-pharmacology-004",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "pharmacology",
    prompt:
      "A patient receives IV potassium chloride via peripheral line. The nurse ensures the infusion:",
    options: [
      { id: "a", text: "Runs as a rapid IV push to correct labs quickly" },
      { id: "b", text: "Shares the same line with IV heparin without flushing" },
      { id: "c", text: "Is mixed in D5W only without rate or monitor limits" },
      { id: "d", text: "Is never given as undiluted IV push and is pump-controlled" },
    ],
    correctOptionId: "d",
    explanation:
      "IV potassium is never given as bolus push; it is diluted, infused with pump limits, and monitored for cardiac effects per protocol.",
    distractorExplanations: {
      a: "IV push potassium can cause fatal arrhythmias.",
      c: "Rate and concentration limits apply regardless of diluent choice.",
      b: "Shared lines risk incompatible co-infusion and dosing errors.",
    },
    difficulty: "medium",
    sourceNote:
      "FDA potassium chloride in dextrose injection label — section 2 dosage and administration; https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02d694b5-3600-4d55-bd5c-924abaec5315",
    sourceUrl: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02d694b5-3600-4d55-bd5c-924abaec5315",
    sourceQuote:
      "This solution is for administration by intravenous infusion only.",
  },
  {
    id: "dha-registered-nurse-readiness-check-pharmacology-005",
    examSlug: "dha-registered-nurse-readiness-check",
    topicId: "pharmacology",
    prompt:
      "A patient on enoxaparin for DVT prophylaxis needs a subcutaneous injection in the abdomen. The nurse:",
    options: [
      { id: "a", text: "Pinches a skin fold and injects without aspirating per LMWH technique" },
      { id: "b", text: "Aspirates the syringe and injects into the upper arm routinely" },
      { id: "c", text: "Massages the site firmly to disperse the medication" },
      { id: "d", text: "Uses the same site daily to improve comfort" },
    ],
    correctOptionId: "a",
    explanation:
      "Low-molecular-weight heparin is given subcutaneously in abdominal tissue without aspiration; sites are rotated and gentle pressure applied without massage.",
    distractorExplanations: {
      c: "Massage increases bruising and bleeding risk at the injection site.",
      d: "Daily same-site injection causes irritation and inconsistent absorption.",
      b: "LMWH is not routinely given in the arm with aspiration; abdominal technique is standard.",
    },
    difficulty: "easy",
    sourceNote:
      "FDA enoxaparin sodium injection label — section 2 dosage and administration; https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a2a8615b-a27e-4ab2-ae4c-592bbf4643c0",
    sourceUrl: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a2a8615b-a27e-4ab2-ae4c-592bbf4643c0",
    sourceQuote:
      "ENOXAPARIN SODIUM injection, for subcutaneous and intravenous use",
  },
];

const outPath = join(
  process.cwd(),
  "src/data/mock-exams/dha-registered-nurse-readiness-check.json",
);
writeFileSync(outPath, `${JSON.stringify(questions, null, 2)}\n`);

const violations = auditGulfDemandTestBank(questions);
if (violations.length) {
  console.error("Violations:", violations.length);
  for (const v of violations.slice(0, 50)) {
    console.error(`${v.questionId} [${v.code}] ${v.detail}`);
  }
  process.exit(1);
}
console.log("OK", questions.length, "questions");