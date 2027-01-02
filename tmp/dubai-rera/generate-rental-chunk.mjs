#!/usr/bin/env node
/**
 * One-off builder for chunk-rental-ethics-maths.json — run then validate with validate-chunk.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const topicId = "rental-ethics-maths";
const slug = "dubai-rera-broker-readiness-check";

/** @type {{ prompt: string; correct: string; wrong: [string,string,string]; explanation: string; notes: [string,string,string] }[]} */
const raw = [
  {
    prompt:
      "A landlord in Dubai wants courts or the Rental Dispute Center to hear a lease dispute. Under Law No. 26 of 2007, what must exist first for that contract to be considered in proceedings?",
    correct: "The lease contract is registered with RERA (Ejari)",
    wrong: [
      "The rent was paid through only four annual instalments",
      "A notarised power of attorney signed in another emirate",
      "The tenant holds a UAE golden visa",
    ],
    explanation:
      "Law No. 26 of 2007 requires lease contracts covered by the law to be registered with RERA. Judicial bodies and government departments may not act on rental disputes unless the contract is registered per RERA rules.",
    notes: [
      "Four equal annual instalments are a default payment pattern when dates are not agreed; they do not replace Ejari registration as a gateway to disputes.",
      "Powers of attorney may support signing, but registration with RERA—not foreign notarisation alone—unlocks adjudication of lease disputes.",
      "Residency category does not substitute for Ejari registration under Dubai tenancy law.",
    ],
  },
  {
    prompt:
      "On renewal, a villa’s current annual rent is AED 100,000 and the RERA index average for similar units is AED 118,000 (about 15% below average). Under Decree No. 43 of 2013, what is the maximum permitted rent increase percentage for that renewal?",
    correct: "Up to 5% of the current rent",
    wrong: [
      "No increase is permitted",
      "Up to 15% of the current rent",
      "Up to 20% of the current rent",
    ],
    explanation:
      "Decree No. 43 of 2013 caps increases when rent is 11–20% below the index average at five percent of the existing rent. At roughly 15% below average, the 5% band applies—not zero and not the higher tiers.",
    notes: [
      "Zero increase applies only when current rent is up to 10% below the average, not when the gap is in the 11–20% band.",
      "Fifteen percent increases are tied to the 31–40% below-average band, which this scenario does not reach.",
      "Twenty percent is the cap only when rent is more than 40% below the index average.",
    ],
  },
  {
    prompt:
      "A broker lists a 120 sq m apartment for a foreign investor. Using the practice-guide conversion factor 1 sq m = 10.764 sq ft, what is the closest area in square feet?",
    correct: "1,292 sq ft (rounded)",
    wrong: ["1,032 sq ft", "1,440 sq ft", "10,764 sq ft"],
    explanation:
      "Multiply square metres by 10.764: 120 × 10.764 = 1,291.68 sq ft, commonly rounded to about 1,292 sq ft for marketing and service-charge pro-rata calculations on broker worksheets.",
    notes: [
      "1,032 sq ft would imply dividing by roughly 1.16, not applying the 10.764 factor from the brokerage maths syllabus.",
      "1,440 sq ft assumes twelve sq ft per sq m, which is not the Dubai practice conversion.",
      "10,764 sq ft confuses one square metre with one thousand square metres of area.",
    ],
  },
  {
    prompt:
      "Annual service charges for a building total AED 1,200,000 and the gross saleable area is 200,000 sq ft. A unit of 1,500 sq ft pays its share pro-rata. What is that unit’s annual service charge?",
    correct: "AED 9,000",
    wrong: ["AED 6,000", "AED 12,000", "AED 800"],
    explanation:
      "Rate per sq ft = 1,200,000 ÷ 200,000 = AED 6 per sq ft. For 1,500 sq ft: 6 × 1,500 = AED 9,000 annual service charge before any owner-specific adjustments.",
    notes: [
      "AED 6,000 would use AED 4 per sq ft, arithmetically inconsistent with the building totals given.",
      "AED 12,000 doubles the correct pro-rata share and ignores the stated gross budget split.",
      "AED 800 would imply a negligible rate per square foot incompatible with the AED 1.2 million budget.",
    ],
  },
  {
    prompt:
      "Law No. 33 of 2008 amended Dubai tenancy law on renewals. Unless the lease sets a different period, how much notice must a party give if they do not wish to renew or want to change contract terms?",
    correct: "At least 90 days before the contract expires",
    wrong: [
      "At least 30 days before the contract expires",
      "At least 60 days before the contract expires",
      "Notice is not required if Ejari is active",
    ],
    explanation:
      "Article 14 (as amended) requires written notice at least ninety days before expiry when a party will not renew or seeks to change terms—including rent—unless the parties agreed otherwise in the contract.",
    notes: [
      "Thirty days is shorter than the statutory Dubai notice floor for renewal changes unless the contract itself allows it.",
      "Sixty days still falls short of the default ninety-day notice rule in the amended tenancy law.",
      "Ejari registration does not remove the obligation to serve timely renewal or non-renewal notice.",
    ],
  },
  {
    prompt:
      "Current rent is AED 80,000 and the RERA index average is AED 84,000 (about 5% below average). What maximum increase may the landlord apply on renewal under Decree No. 43 of 2013?",
    correct: "No rent increase",
    wrong: ["Up to 5%", "Up to 10%", "Up to 20%"],
    explanation:
      "When existing rent is up to ten percent less than the average rental value of similar units, Decree No. 43 allows no increase. At only ~5% below average, the tenant sits in the zero-increase band.",
    notes: [
      "Five percent increases begin only when rent is 11–20% below average, not when it is within 10% of the index.",
      "Ten percent caps apply to the 21–30% below-average band, not this narrow gap.",
      "Twenty percent is reserved for rents more than 40% under the index average.",
    ],
  },
  {
    prompt:
      "Which RERA-linked platform must register residential and commercial tenancy contracts in Dubai so they comply with Law No. 26 of 2007?",
    correct: "Ejari",
    wrong: ["Oqood", "Trakheesi", "Mollak"],
    explanation:
      "Ejari is DLD/RERA’s tenancy contract registration system. Unregistered leases fall outside the dispute framework that courts and the Rental Dispute Center will consider for governed properties.",
    notes: [
      "Oqood registers off-plan sales contracts with developers, not standard Ejari tenancy registrations.",
      "Trakheesi governs brokerage advertising permits and practice cards, not lease contract recording.",
      "Mollak supports jointly owned property service-charge governance rather than Ejari tenancy filing.",
    ],
  },
  {
    prompt:
      "A sale closes at AED 2,000,000. Agency policy pays the listing broker 50% and the buyer’s broker 50% of a combined 4% commission. How much does each side’s broker receive?",
    correct: "AED 40,000 each",
    wrong: ["AED 20,000 each", "AED 80,000 each", "AED 4,000 each"],
    explanation:
      "Total commission = 4% × 2,000,000 = AED 80,000. A fifty-fifty split gives AED 40,000 to the listing broker and AED 40,000 to the buyer’s broker before any brokerage office overrides.",
    notes: [
      "AED 20,000 each would imply only 2% total commission on the transaction value.",
      "AED 80,000 each would double-count the full commission for both brokers instead of splitting it.",
      "AED 4,000 each treats 4% as a flat dirham fee unrelated to the two-million-dirham price.",
    ],
  },
  {
    prompt:
      "A RERA-licensed broker publishes a property advertisement on social media. Which identifier must appear so consumers can verify the licensed agent?",
    correct: "The broker’s BRN (Broker Registration Number)",
    wrong: [
      "Only the developer’s trade licence number",
      "The tenant’s Ejari contract number",
      "The DEWA premise number alone",
    ],
    explanation:
      "RERA advertising rules require displaying the broker registration number (BRN) on marketing so the public can confirm the agent is licensed and trace the listing to an authorised brokerage activity.",
    notes: [
      "Developer trade licences identify the seller entity, not the individual brokerage permit for the agent marketing the unit.",
      "Ejari numbers relate to tenancy contracts, not mandatory broker ad disclosure.",
      "DEWA premise numbers help utilities and rental-index tools but do not replace BRN on broker advertisements.",
    ],
  },
  {
    prompt:
      "Rent is AED 150,000 and the index average is AED 195,000 (roughly 23% below average). Under Decree No. 43 of 2013, what is the maximum percentage increase allowed on renewal?",
    correct: "Up to 10% of the current rent",
    wrong: ["Up to 5%", "No increase", "Up to 20%"],
    explanation:
      "The 21–30% below-average band caps renewal increases at ten percent of existing rent. Twenty-three percent below the index places this lease in that tier, not the 5% or zero bands.",
    notes: [
      "Five percent applies to the 11–20% below-average range, which this gap exceeds.",
      "No increase applies only up to 10% below average.",
      "Twenty percent requires the rent to be more than 40% below the index average.",
    ],
  },
  {
    prompt:
      "Convert 85 sq m to square feet using the brokerage exam conversion factor 10.764.",
    correct: "Approximately 915 sq ft",
    wrong: ["Approximately 785 sq ft", "Approximately 1,020 sq ft", "85 sq ft"],
    explanation:
      "85 × 10.764 ≈ 914.94 sq ft, rounded to about 915 sq ft. Brokers use this factor when comparing DLD index fields that accept sq m versus marketing in sq ft.",
    notes: [
      "785 sq ft would understate area by using an incorrect multiplier near nine point two.",
      "1,020 sq ft overshoots by applying twelve sq ft per sq m instead of 10.764.",
      "85 sq ft ignores the conversion entirely and treats metres as feet.",
    ],
  },
  {
    prompt:
      "A tenant’s Ejari-registered lease expires in four months. The landlord wants a 12% rent hike without index proof. The tenant rejects it. What should the broker advise about enforcing the hike this cycle?",
    correct:
      "Follow Decree No. 43 caps tied to the Rental Index; an unsupported hike above the cap is not enforceable for that renewal",
    wrong: [
      "Any increase is allowed if the landlord sends a WhatsApp message 30 days before expiry",
      "Landlords may set any new rent because Law No. 26 does not mention RERA",
      "Only the tenant may propose new rent; landlords cannot initiate changes",
    ],
    explanation:
      "Renewal increases are benchmarked to the RERA Rent Index under Decree No. 43 of 2013. Brokers should cite the official calculator output and proper ninety-day notice—not informal channels—to stay within enforceable limits.",
    notes: [
      "Informal thirty-day messages do not satisfy statutory notice or index-backed cap rules for Dubai renewals.",
      "Law No. 26 explicitly empowers RERA to set increase criteria and requires Ejari registration.",
      "Both landlords and tenants may negotiate renewals; landlords are not barred from proposing changes within legal caps.",
    ],
  },
  {
    prompt:
      "Building budget: AED 2,400,000 service charges; total area 300,000 sq ft. What rate per sq ft should a broker use to quote a 2,000 sq ft office’s annual charges?",
    correct: "AED 8 per sq ft (annual charge AED 16,000)",
    wrong: [
      "AED 6 per sq ft",
      "AED 12 per sq ft",
      "AED 2,400 per sq ft",
    ],
    explanation:
      "Divide total budget by gross area: 2,400,000 ÷ 300,000 = AED 8 per sq ft per year. For 2,000 sq ft the unit pays about AED 16,000 before adjustments for voids or exemptions.",
    notes: [
      "AED 6 per sq ft understates the budget spread across the stated gross area.",
      "AED 12 per sq ft doubles the mathematically correct pro-rata rate.",
      "AED 2,400 per sq ft confuses the whole-building budget with a per-foot rate.",
    ],
  },
  {
    prompt:
      "Current rent is AED 60,000; index average AED 90,000 (33% below). What maximum increase percentage applies under Decree No. 43?",
    correct: "Up to 15% of the current rent",
    wrong: ["Up to 5%", "Up to 10%", "No increase"],
    explanation:
      "Thirty-three percent below average falls in the 31–40% band, permitting up to a fifteen percent increase on the existing rent figure for renewal negotiations.",
    notes: [
      "Five percent is for 11–20% below average only.",
      "Ten percent covers 21–30% below average, not this deeper discount.",
      "Zero increase cannot apply when rent lags the index by more than ten percent.",
    ],
  },
  {
    prompt:
      "Under Law No. 26 of 2007, which properties are generally OUTSIDE the law’s scope?",
    correct: "Hotel establishments and employer-provided staff accommodation at no charge",
    wrong: [
      "All villas in gated communities",
      "Commercial shops on main roads",
      "Agricultural land leases",
    ],
    explanation:
      "Article 3 excludes hotel establishments and accommodation provided free by employers to staff, while vacant land and agricultural leases remain within the law’s regulated tenancy framework.",
    notes: [
      "Gated-community villas are still governed leases when let under standard tenancy contracts.",
      "Commercial shops are regulated real property leases subject to Ejari unless specifically exempt.",
      "Agricultural land is expressly included, not excluded, by Article 3.",
    ],
  },
  {
    prompt:
      "A buyer broker and seller broker agree to split a 5% commission equally on a AED 3,500,000 villa sale. What is each brokerage’s gross commission before VAT?",
    correct: "AED 87,500 each",
    wrong: ["AED 175,000 each", "AED 43,750 each", "AED 3,500 each"],
    explanation:
      "Five percent of 3,500,000 = AED 175,000 total. Equal split yields AED 87,500 per cooperating brokerage office before internal agent splits and VAT treatment on invoices.",
    notes: [
      "AED 175,000 each would assign the entire commission to both sides instead of halving it.",
      "AED 43,750 halves only one side’s half again, mis-splitting the agreed structure.",
      "AED 3,500 treats 5% as a flat fee unrelated to transaction value.",
    ],
  },
  {
    prompt:
      "A landlord advertises a 95 sq m unit as 950 sq ft. Using 10.764, what is the accurate square-footage to correct the listing?",
    correct: "About 1,023 sq ft",
    wrong: ["About 850 sq ft", "About 950 sq ft (no change)", "About 1,200 sq ft"],
    explanation:
      "95 × 10.764 ≈ 1,022.58 sq ft. Understating near 950 sq ft misleads buyers on service-charge and comparable sizing—a breach of ethical accurate-disclosure duties for brokers.",
    notes: [
      "850 sq ft would further understate the true converted area.",
      "Leaving 950 sq ft ignores the statutory-practice conversion factor exam candidates must apply.",
      "1,200 sq ft overshoots the correct product of ninety-five and ten point seven six four.",
    ],
  },
  {
    prompt:
      "Rent is AED 200,000; index average AED 350,000 (about 43% below). Maximum allowed increase on renewal?",
    correct: "Up to 20% of the current rent",
    wrong: ["Up to 15%", "Up to 10%", "No increase"],
    explanation:
      "When rent is more than forty percent below the average rental value of similar units, Decree No. 43 caps the renewal increase at twenty percent of the existing rent.",
    notes: [
      "Fifteen percent caps apply only up to the 31–40% below-average window.",
      "Ten percent belongs to the 21–30% band.",
      "No increase cannot apply when the tenant pays far under index benchmarks.",
    ],
  },
  {
    prompt:
      "Which department arm operates the Rental Index / rent increase calculator brokers reference for Decree No. 43 compliance?",
    correct: "RERA under the Dubai Land Department",
    wrong: [
      "Dubai Economy and Tourism only",
      "Federal Ministry of Housing",
      "Central Bank of the UAE",
    ],
    explanation:
      "RERA, as DLD’s real-estate regulator, approves the Rent Index used to determine average rents for Decree No. 43 increase bands. Brokers point clients to DLD’s rental-index e-services.",
    notes: [
      "DET handles tourism licensing but not the official Dubai Rent Index approval.",
      "Federal housing ministries do not set Dubai’s Emirate-specific index.",
      "The Central Bank regulates finance, not Ejari tenancy index methodology.",
    ],
  },
  {
    prompt:
      "If lease parties do not agree payment dates, Law No. 26 default treats annual rent as paid in how many instalments?",
    correct: "Four equal advance instalments",
    wrong: ["Twelve monthly post-paid instalments", "One lump sum after 90 days", "Two semi-annual instalments only"],
    explanation:
      "Article 12 provides that without agreed dates, rent is paid annually in four equal instalments in advance—a common trap in broker exam scenarios about default payment schedules.",
    notes: [
      "Monthly post-paid cycles are not the statutory default absent party agreement.",
      "A single delayed lump sum is not the law’s fallback schedule.",
      "Two instalments are not the specified default; the law names four.",
    ],
  },
  {
    prompt:
      "A broker’s social ad shows luxury finishes but omits the BRN and uses a personal nickname. What is the primary compliance issue?",
    correct: "Failure to disclose the BRN and traceable licensed brokerage identity on the advertisement",
    wrong: [
      "Using English instead of Arabic in the headline",
      "Mentioning the number of bedrooms",
      "Including a website link to the brokerage",
    ],
    explanation:
      "RERA marketing circulars require BRN display so consumers can verify agency licensing. Nickname-only ads obscure the regulated broker identity even if other content is accurate.",
    notes: [
      "English marketing is not per se prohibited when BRN and permit rules are met.",
      "Bedroom counts are ordinary factual disclosures.",
      "A brokerage website link does not replace mandatory BRN on the ad itself.",
    ],
  },
  {
    prompt:
      "Service charge pool: AED 960,000; building area 160,000 sq ft. Unit area 1,250 sq ft. Annual charge?",
    correct: "AED 7,500",
    wrong: ["AED 6,000", "AED 9,600", "AED 12,500"],
    explanation:
      "Rate = 960,000 ÷ 160,000 = AED 6/sq ft. Unit share = 6 × 1,250 = AED 7,500 yearly before any owner association adjustments.",
    notes: [
      "AED 6,000 uses an effective AED 4.8 rate, not the budget pro-rata.",
      "AED 9,600 mis-multiplies the total budget by the unit share percentage.",
      "AED 12,500 invents a AED 10 rate without support from the given figures.",
    ],
  },
  {
    prompt:
      "An off-plan buyer wants to terminate before handover citing project delays. Which law family do brokerage practice guides typically pair with escrow rules for such sales disputes?",
    correct: "Law No. 13 of 2008 on interim property registration (with escrow under Law No. 8 of 2007)",
    wrong: [
      "Law No. 26 of 2007 tenancy registration only",
      "UAE Maritime Code",
      "Federal commercial agency law exclusively"],
    explanation:
      "Off-plan sales and terminations are framed under DLD off-plan and escrow legislation (Laws 13/2008 and 8/2007), not Ejari tenancy law. Brokers must route clients to Oqood/escrow channels, not Ejari.",
    notes: [
      "Law 26 governs landlord–tenant leases, not developer off-plan purchase contracts.",
      "Maritime law is unrelated to land off-plan termination.",
      "Commercial agency federal law does not replace Dubai off-plan buyer protections.",
    ],
  },
  {
    prompt:
      "Rent AED 110,000; average AED 121,000 (~9% below). Permitted renewal increase?",
    correct: "No increase",
    wrong: ["Up to 5%", "Up to 10%", "Up to 15%"],
    explanation:
      "Nine percent below the index average sits within the ‘up to ten percent less’ tier of Decree No. 43, which permits zero increase on renewal.",
    notes: [
      "Five percent requires at least eleven percent below average.",
      "Ten percent requires twenty-one to thirty percent below.",
      "Fifteen percent requires thirty-one to forty percent below.",
    ],
  },
  {
    prompt:
      "A 55 sq m studio is compared to a 600 sq ft benchmark listing. Is the studio larger or smaller in sq ft terms (10.764 factor)?",
    correct: "Smaller — about 592 sq ft",
    wrong: ["Larger — about 650 sq ft", "Equal — exactly 600 sq ft", "Larger — about 720 sq ft"],
    explanation:
      "55 × 10.764 ≈ 591.02 sq ft, slightly under 600 sq ft. Brokers must convert before claiming a unit beats a rival listing’s size.",
    notes: [
      "650 sq ft would require about sixty square metres, not fifty-five.",
      "Equality ignores the conversion factor entirely.",
      "720 sq ft would imply about sixty-seven square metres.",
    ],
  },
  {
    prompt:
      "Commission: 2% to seller agent, 2% to buyer agent on AED 1,250,000. Total combined commission?",
    correct: "AED 50,000",
    wrong: ["AED 25,000", "AED 100,000", "AED 12,500"],
    explanation:
      "Each two percent on 1.25 million is AED 25,000; combined AED 50,000 gross commission unless the parties agreed a different structure in Form A/F disclosures.",
    notes: [
      "AED 25,000 counts only one side’s two percent.",
      "AED 100,000 would imply eight percent total.",
      "AED 12,500 is one percent of price, not two per side.",
    ],
  },
  {
    prompt:
      "Under ethical practice, a broker learns the seller hid known mould behind new paint. What is the broker’s duty before continuing marketing?",
    correct: "Disclose material defects honestly and avoid misleading statements about condition",
    wrong: [
      "Stay silent to protect the seller’s negotiation position",
      "Exaggerate other amenities to offset the defect",
      "Transfer the listing to an unlicensed assistant",
    ],
    explanation:
      "RERA’s code and brokerage exam ethics themes require truthful marketing and disclosure of material property issues. Concealment exposes the broker to disciplinary action and civil claims.",
    notes: [
      "Silence on known defects violates honesty duties owed to prospects and RERA.",
      "Compensating with exaggerated amenities is still misleading conduct.",
      "Delegating to unlicensed persons breaches licensing rules.",
    ],
  },
  {
    prompt:
      "Rent AED 95,000; index AED 104,000 (~8.7% below). Renewal increase allowed?",
    correct: "No increase permitted",
    wrong: ["Up to 5%", "Must increase 10%", "Landlord may double rent"],
    explanation:
      "Within ten percent of the index average, Decree No. 43 blocks increases. At ~8.7% below, the tenant remains in the no-increase band.",
    notes: [
      "Five percent needs eleven to twenty percent below average.",
      "Mandatory ten percent increases are not part of Dubai decree bands.",
      "Doubling rent ignores index caps and dispute-center enforcement.",
    ],
  },
  {
    prompt:
      "Convert 150 sq m to sq ft for a disclosure form requiring US customary area.",
    correct: "Approximately 1,615 sq ft",
    wrong: ["Approximately 1,500 sq ft", "Approximately 1,350 sq ft", "Approximately 16,150 sq ft"],
    explanation:
      "150 × 10.764 = 1,614.6 sq ft. Rounding to ~1,615 is standard on brokerage worksheets and aligns with DLD index fields that accept either metric.",
    notes: [
      "1,500 assumes ten sq ft per sq m, understating true area.",
      "1,350 would use nine sq ft per sq m.",
      "16,150 multiplies by one hundred in error.",
    ],
  },
  {
    prompt:
      "A landlord refuses Ejari registration. What risk should the broker warn a tenant about?",
    correct: "Rental Dispute Center/courts may not entertain claims tied to an unregistered lease",
    wrong: [
      "Ejari is optional for villas only",
      "Registration eliminates all rent increases forever",
      "DEWA will permanently disconnect power without Ejari",
    ],
    explanation:
      "Law No. 26 ties dispute access to RERA registration. Brokers should advise tenants to insist on Ejari before handover, while separate utilities rules govern DEWA connections.",
    notes: [
      "Ejari applies broadly to governed leases, not optional by property type.",
      "Registration does not freeze rent for all future years; index rules still govern renewals.",
      "DEWA issues are operational; the legal dispute bar comes from lack of Ejari.",
    ],
  },
  {
    prompt:
      "Budget AED 3,000,000; gross 250,000 sq ft. Unit 1,800 sq ft. Annual service charge?",
    correct: "AED 21,600",
    wrong: ["AED 18,000", "AED 27,000", "AED 3,000,000"],
    explanation:
      "Rate = 3,000,000 ÷ 250,000 = AED 12/sq ft. Unit pays 12 × 1,800 = AED 21,600 per year before special assessments.",
    notes: [
      "AED 18,000 assumes AED 10/sq ft, below the pro-rata rate.",
      "AED 27,000 uses AED 15/sq ft without basis.",
      "AED 3,000,000 is the entire building budget, not one unit’s share.",
    ],
  },
  {
    prompt:
      "Rent AED 70,000; average AED 77,000 (~9% below). Landlord claims 8% hike. Tenant asks if it is legal.",
    correct: "No — rent is within 10% of average, so zero increase is allowed",
    wrong: [
      "Yes — any increase below 10% is always allowed",
      "Yes — landlord may add 8% plus VAT automatically",
      "Only RERA may increase rent mid-contract without notice",
    ],
    explanation:
      "Decree No. 43’s first band forbids increases when current rent is up to ten percent under the index. An eight percent requested hike conflicts with the zero band despite being numerically ‘small’.",
    notes: [
      "Not any sub-10% hike is allowed; the decree sets zero in this band.",
      "VAT applies to commercial supplies, not as a loophole around rent caps.",
      "Mid-contract changes differ from renewal index rules; the scenario is renewal-band logic.",
    ],
  },
  {
    prompt:
      "Two brokers cooperate: total commission 3% split 60/40 between seller and buyer sides on AED 4,000,000. Buyer side receives?",
    correct: "AED 48,000",
    wrong: ["AED 72,000", "AED 120,000", "AED 40,000"],
    explanation:
      "Three percent of 4,000,000 = AED 120,000 total. Forty percent to buyer side = 0.4 × 120,000 = AED 48,000 before office policy splits.",
    notes: [
      "AED 72,000 is sixty percent of the pool (seller side), not buyer.",
      "AED 120,000 is the entire commission.",
      "AED 40,000 misapplies a flat one percent of price.",
    ],
  },
  {
    prompt:
      "Which document theme in the brokerage practice guide pairs with honest advertising and conflict disclosure for regulated brokers?",
    correct: "RERA code of ethics and relevant circulars on marketing conduct",
    wrong: [
      "Federal aviation safety bulletin",
      "International ship registry code",
      "Municipal parking tariff only"],
    explanation:
      "Exam syllabi emphasise RERA ethical codes and circulars covering truthful ads, BRN display, and conflicts of interest—not unrelated federal regimes.",
    notes: [
      "Aviation bulletins do not govern real-estate brokerage ads.",
      "Ship registries are irrelevant to Dubai property marketing.",
      "Parking tariffs may affect buildings but not core brokerage ethics frameworks.",
    ],
  },
  {
    prompt:
      "Rent AED 130,000; average AED 156,000 (about 16.7% below). Maximum renewal increase?",
    correct: "Up to 5% of current rent",
    wrong: ["No increase", "Up to 10%", "Up to 20%"],
    explanation:
      "Sixteen point seven percent below average falls in the eleven to twenty percent band, capping increases at five percent of existing rent under Decree No. 43.",
    notes: [
      "No increase applies only within ten percent below average.",
      "Ten percent caps start at twenty-one percent below.",
      "Twenty percent requires beyond forty percent below average.",
    ],
  },
  {
    prompt:
      "A developer escrow account under Law No. 8 of 2007 protects which buyer payments before handover?",
    correct: "Off-plan instalments held in the project’s registered escrow account",
    wrong: [
      "Monthly Ejari rent cheques",
      "Broker BRN registration fees",
      "Annual service charges after title transfer"],
    explanation:
      "Escrow under Law 8/2007 ring-fences off-plan purchase instalments until DLD rules permit release tied to construction progress—not tenancy rent or post-handover service charges.",
    notes: [
      "Ejari rent flows between landlord and tenant, not developer escrow.",
      "BRN fees are regulatory payments, not buyer purchase instalments.",
      "Service charges post-title are owner association matters separate from developer escrow.",
    ],
  },
  {
    prompt:
      "Unit 72 sq m; calculate sq ft and monthly rent if annual rent is AED 86,400 (for rent-per-sq-ft comparison).",
    correct: "About 775 sq ft; about AED 9.3 per sq ft per month",
    wrong: [
      "About 720 sq ft; AED 10 per sq ft month",
      "About 775 sq ft; AED 12 per sq ft month",
      "About 650 sq ft; AED 8 per sq ft month",
    ],
    explanation:
      "72 × 10.764 ≈ 775 sq ft. Annual 86,400 ÷ 12 = AED 7,200/month; per sq ft ≈ 7,200 ÷ 775 ≈ AED 9.3/month for benchmarking against index comparables.",
    notes: [
      "720 sq ft understates converted area; AED 10/sq ft misdivides rent by wrong footage.",
      "AED 12/sq ft overshoots the correct monthly intensity.",
      "650 sq ft and AED 8/sq ft both miscompute conversion and division.",
    ],
  },
  {
    prompt:
      "Tenant receives landlord notice 45 days before expiry proposing higher rent. Contract is silent on notice period. Best broker advice?",
    correct: "Notice is short of the default 90 days; landlord may need to wait for the next cycle or re-serve properly",
    wrong: [
      "45 days always satisfies Dubai law",
      "Notice periods apply only to commercial leases",
      "Ejari automatically extends notice to 180 days",
    ],
    explanation:
      "Unless the lease specifies otherwise, Law No. 33’s ninety-day rule governs renewal changes. Forty-five days is likely ineffective for imposing new terms that renewal.",
    notes: [
      "Forty-five days is not the statutory default minimum.",
      "Residential leases are also subject to the notice framework.",
      "Ejari does not lengthen notice to one hundred eighty days by itself.",
    ],
  },
  {
    prompt:
      "Rent AED 88,000; index AED 100,000 (12% below). Permitted increase?",
    correct: "Up to 5%",
    wrong: ["No increase", "Up to 10%", "Up to 15%"],
    explanation:
      "Twelve percent below average triggers the five percent maximum increase band of Decree No. 43 on renewal.",
    notes: [
      "Zero increase ends at ten percent below.",
      "Ten percent band begins at twenty-one percent below.",
      "Fifteen percent requires thirty-one to forty percent below.",
    ],
  },
  {
    prompt:
      "Broker calculates pro-rata service charge: total AED 1,500,000, area 125,000 sq ft, unit 2,500 sq ft. Result?",
    correct: "AED 30,000",
    wrong: ["AED 25,000", "AED 37,500", "AED 15,000"],
    explanation:
      "Rate = 1,500,000 ÷ 125,000 = AED 12/sq ft. Unit = 12 × 2,500 = AED 30,000 annual charge.",
    notes: [
      "AED 25,000 uses AED 10/sq ft incorrectly.",
      "AED 37,500 assumes AED 15/sq ft.",
      "AED 15,000 is half the correct share without justification.",
    ],
  },
  {
    prompt:
      "Which behaviour violates brokerage ethics when competing for a mandate?",
    correct: "Bad-mouthing another RERA-licensed broker with false claims to win the listing",
    wrong: [
      "Providing a written comparative market rent range with index citation",
      "Displaying your BRN on the proposal letter",
      "Disclosing your commission structure in Form F",
    ],
    explanation:
      "Ethics codes prohibit deceptive competitive conduct and defamation of fellow licensees. Transparent fees and index-backed rent opinions are encouraged professional practices.",
    notes: [
      "Index-backed CMA ranges are proper professional analysis.",
      "BRN on proposals supports traceability.",
      "Commission disclosure in official forms is part of regulated process.",
    ],
  },
  {
    prompt:
      "Rent AED 175,000; average AED 218,750 (20% below). Increase cap?",
    correct: "Up to 5% of current rent",
    wrong: ["Up to 10%", "No increase", "Up to 15%"],
    explanation:
      "Exactly twenty percent below average is still inside the eleven to twenty percent tier, so five percent of current rent is the maximum permitted hike.",
    notes: [
      "Ten percent band starts above twenty percent below average.",
      "No increase does not apply once gap exceeds ten percent.",
      "Fifteen percent requires thirty-one to forty percent below.",
    ],
  },
  {
    prompt:
      "150 sq m penthouse: sq ft for listing headline?",
    correct: "Approximately 1,615 sq ft",
    wrong: ["1,500 sq ft", "1,400 sq ft", "1,750 sq ft"],
    explanation:
      "150 × 10.764 ≈ 1,614.6 sq ft, marketed as about 1,615 sq ft when brokers must align ads with converted area.",
    notes: [
      "1,500 uses a ten multiplier, understating size.",
      "1,400 is even lower and misleading.",
      "1,750 overshoots the correct conversion.",
    ],
  },
  {
    prompt:
      "Off-plan buyer paid 60% into escrow; developer missed RERA completion milestones. Practice guide theme: buyer may seek termination through?",
    correct: "DLD off-plan dispute/termination channels under applicable property laws, not Ejari",
    wrong: [
      "Ejari tenancy cancellation only",
      "Informal WhatsApp release from sales agent",
      "Automatic refund without any filing",
    ],
    explanation:
      "Termination and refund rights for off-plan contracts follow DLD off-plan and escrow frameworks. Brokers route clients to official filing routes, not tenancy portals.",
    notes: [
      "Ejari does not govern developer purchase contracts.",
      "Informal chat messages are not statutory termination.",
      "Refunds require legal/eligible process; they are not automatic by default.",
    ],
  },
  {
    prompt:
      "Rent AED 120,000; average AED 132,000 (9.1% below). Landlord may increase by?",
    correct: "0% — no increase permitted",
    wrong: ["5%", "10%", "15%"],
    explanation:
      "At roughly 9.1% below index average, the lease remains in Decree No. 43’s first band where increases are not allowed on renewal.",
    notes: [
      "Five percent needs at least eleven percent below.",
      "Ten percent needs twenty-one to thirty percent below.",
      "Fifteen percent needs thirty-one to forty percent below.",
    ],
  },
  {
    prompt:
      "Commission split: AED 2,400,000 sale, total fee 2.5%, listing broker 70%, cooperating broker 30%. Listing broker gross?",
    correct: "AED 42,000",
    wrong: ["AED 18,000", "AED 60,000", "AED 24,000"],
    explanation:
      "Total fee = 2.5% × 2,400,000 = AED 60,000. Seventy percent to listing = 0.7 × 60,000 = AED 42,000.",
    notes: [
      "AED 18,000 is thirty percent (co-broke share), not listing.",
      "AED 60,000 is the entire commission.",
      "AED 24,000 implies forty percent without matching the split.",
    ],
  },
  {
    prompt:
      "Law No. 26 Article 11 default: rent generally includes use of which amenities unless agreed otherwise?",
    correct: "Pools, playgrounds, gyms, health clubs, and car parks where provided",
    wrong: [
      "Only underground parking excluding surface bays",
      "Utilities billed directly by DEWA only",
      "Developer escrow contributions",
    ],
    explanation:
      "Unless parties agree otherwise, rent covers provided amenities like pools, gyms, and parking. Brokers clarify exclusions in the lease to avoid post-handover disputes.",
    notes: [
      "Parking is included broadly when provided, not limited arbitrarily to underground bays.",
      "DEWA utilities are typically separate consumption charges.",
      "Escrow payments relate to off-plan purchases, not amenity-inclusive rent defaults.",
    ],
  },
  {
    prompt:
      "Rent AED 50,000; average AED 65,000 (~23% below). Max increase?",
    correct: "Up to 10%",
    wrong: ["Up to 5%", "No increase", "Up to 20%"],
    explanation:
      "Twenty-three percent below average sits in the twenty-one to thirty percent band allowing up to ten percent increase on renewal under Decree No. 43.",
    notes: [
      "Five percent covers only up to twenty percent below.",
      "No increase stops at ten percent below.",
      "Twenty percent needs beyond forty percent below.",
    ],
  },
  {
    prompt:
      "64 sq m apartment equals about how many sq ft?",
    correct: "Approximately 689 sq ft",
    wrong: ["640 sq ft", "750 sq ft", "64 sq ft"],
    explanation:
      "64 × 10.764 ≈ 688.9 sq ft. Brokers use this when comparing to US-style floor plans or index entries.",
    notes: [
      "640 assumes ten sq ft per sq m.",
      "750 overshoots the product of sixty-four and ten point seven six four.",
      "64 sq ft treats metres as feet.",
    ],
  },
  {
    prompt:
      "A broker runs the DLD Rental Index tool and it shows ‘no increase’. Landlord insists on 7% anyway. What happens if tenant refuses and dispute arises?",
    correct: "Tribunal/index-backed caps limit enforceable rent; excess demand may fail at Rental Dispute Center",
    wrong: [
      "Landlord automatically wins because they own the title",
      "Tenant must accept any increase once Ejari exists",
      "Calculator output is decorative with no legal weight",
    ],
    explanation:
      "Decree No. 43 bands tied to the approved index underpin enforceable renewal rent. Brokers should document calculator results for dispute preparation.",
    notes: [
      "Title ownership does not override statutory increase caps.",
      "Ejari does not waive tenant rights to capped renewals.",
      "Index calculator reflects approved average values used in adjudication.",
    ],
  },
  {
    prompt:
      "Service charges: AED 2,100,000 budget, 350,000 sq ft, unit 1,400 sq ft. Charge?",
    correct: "AED 8,400",
    wrong: ["AED 7,000", "AED 10,500", "AED 2,100,000"],
    explanation:
      "Rate = 2,100,000 ÷ 350,000 = AED 6/sq ft. Unit = 6 × 1,400 = AED 8,400 per year.",
    notes: [
      "AED 7,000 uses AED 5/sq ft inaccurately.",
      "AED 10,500 assumes AED 7.5/sq ft.",
      "Whole budget is not allocated to one unit.",
    ],
  },
  {
    prompt:
      "Rent AED 90,000; average AED 99,000 (~9% below). Increase?",
    correct: "No increase",
    wrong: ["5%", "10%", "15%"],
    explanation:
      "Nine percent below the index keeps the tenancy in the zero-increase band of Decree No. 43, so no renewal hike is permitted for this Ejari term.",
    notes: [
      "Five percent requires eleven to twenty percent below the approved index average, not a nine percent gap.",
      "Ten percent caps apply only when rent is twenty-one to thirty percent under the index, which this lease does not reach.",
      "Fifteen percent increases belong to the thirty-one to forty percent below-average band, far above this scenario.",
    ],
  },
  {
    prompt:
      "Ethics: client asks broker to backdate Ejari to hide prior illegal subletting. Proper response?",
    correct: "Refuse falsification; explain lawful registration dates and compliance risks",
    wrong: [
      "Agree if client pays an extra fee",
      "Register without tenant knowledge",
      "Use another broker’s BRN to hide identity",
    ],
    explanation:
      "Falsifying government records violates RERA ethics and criminal fraud norms. Brokers must insist on accurate Ejari data matching the true lease term.",
    notes: [
      "Extra fees do not legitimise record falsification.",
      "Secret registration breaches consent and accuracy duties.",
      "Using another BRN is identity fraud and license misuse.",
    ],
  },
  {
    prompt:
      "Rent AED 140,000; average AED 182,000 (~23% below). Cap?",
    correct: "Up to 10%",
    wrong: ["Up to 5%", "No increase", "Up to 15%"],
    explanation:
      "Approximately twenty-three percent below average triggers the ten percent maximum increase tier for renewals.",
    notes: [
      "Five percent tier ends at twenty percent below.",
      "No increase ends at ten percent below.",
      "Fifteen percent needs thirty-one to forty percent below.",
    ],
  },
  {
    prompt:
      "Transaction AED 5,000,000; commission 1.5% seller side only. Seller agent receives?",
    correct: "AED 75,000",
    wrong: ["AED 37,500", "AED 150,000", "AED 50,000"],
    explanation:
      "One point five percent of five million = 0.015 × 5,000,000 = AED 75,000 gross to the seller’s broker before VAT and internal splits.",
    notes: [
      "AED 37,500 halves the correct one-sided fee without instruction.",
      "AED 150,000 would be three percent total.",
      "AED 50,000 is one percent of price.",
    ],
  },
  {
    prompt:
      "Law No. 33 of 2008 is chiefly remembered in brokerage exams for amending which Law No. 26 topics?",
    correct: "Renewal notice periods and rent-review mechanics alongside tribunal practice",
    wrong: [
      "Federal customs tariffs on gold",
      "Maritime salvage liens",
      "Insurance of aircraft hulls",
    ],
    explanation:
      "Law 33/2008 amends Dubai’s tenancy law (26/2007)—especially renewal notices and rent adjustment frameworks brokers apply with the Rental Index.",
    notes: [
      "Customs tariffs are unrelated federal trade rules.",
      "Maritime liens do not amend tenancy law.",
      "Aircraft insurance sits outside DLD tenancy syllabus.",
    ],
  },
  {
    prompt:
      "200 sq m villa: converted sq ft?",
    correct: "About 2,153 sq ft",
    wrong: ["2,000 sq ft", "2,400 sq ft", "20,000 sq ft"],
    explanation:
      "200 × 10.764 = 2,152.8 sq ft, typically shown as about 2,153 sq ft in disclosure schedules.",
    notes: [
      "2,000 uses a rough ten factor only.",
      "2,400 overshoots the precise conversion.",
      "20,000 confuses sq m with exaggerated scaling.",
    ],
  },
  {
    prompt:
      "Rent AED 100,000; average AED 110,000 (9.09% below). Renewal?",
    correct: "No increase allowed",
    wrong: ["Up to 5%", "Up to 10%", "Mandatory 5%"],
    explanation:
      "Just under ten percent below average keeps the contract in the no-increase band despite being close to the next tier.",
    notes: [
      "Five percent requires crossing eleven percent below.",
      "Ten percent band is higher still.",
      "No mandatory increases exist in the zero band.",
    ],
  },
  {
    prompt:
      "Building charges AED 1,080,000 on 180,000 sq ft; 900 sq ft apartment pays?",
    correct: "AED 5,400",
    wrong: ["AED 4,500", "AED 6,300", "AED 1,080"],
    explanation:
      "Rate = 1,080,000 ÷ 180,000 = AED 6/sq ft. Unit = 6 × 900 = AED 5,400 annually.",
    notes: [
      "AED 4,500 uses AED 5/sq ft.",
      "AED 6,300 uses AED 7/sq ft.",
      "AED 1,080 mis-scales the budget.",
    ],
  },
  {
    prompt:
      "Broker ad on a portal omits Trakheesi permit where required for that media. Primary issue?",
    correct: "Non-compliance with DLD/RERA advertising permit rules for the channel used",
    wrong: [
      "Using colour photographs",
      "Stating the community name",
      "Listing accurate bedroom count",
    ],
    explanation:
      "Beyond BRN, certain channels require valid Trakheesi advertising permits. Publishing without them risks fines and listing takedowns.",
    notes: [
      "Photos are standard marketing content.",
      "Community names are ordinary location facts.",
      "Accurate beds/baths are not the compliance gap described.",
    ],
  },
  {
    prompt:
      "Rent AED 82,000; average AED 94,300 (~13% below). Increase cap?",
    correct: "Up to 5%",
    wrong: ["No increase", "Up to 10%", "Up to 20%"],
    explanation:
      "Thirteen percent below average is inside the eleven to twenty percent band → five percent cap.",
    notes: [
      "No increase ends at ten percent below.",
      "Ten percent band starts at twenty-one percent below.",
      "Twenty percent is for >40% below.",
    ],
  },
  {
    prompt:
      "45 sq m office: sq ft?",
    correct: "About 484 sq ft",
    wrong: ["450 sq ft", "550 sq ft", "45 sq ft"],
    explanation:
      "45 × 10.764 ≈ 484.38 sq ft for commercial leasing comparisons on practice exams.",
    notes: [
      "450 uses ten sq ft per sq m.",
      "550 overshoots conversion.",
      "45 ignores conversion.",
    ],
  },
  {
    prompt:
      "Sale AED 800,000; total commission 4%, split 50-50. Each office earns?",
    correct: "AED 16,000",
    wrong: ["AED 8,000", "AED 32,000", "AED 4,000"],
    explanation:
      "Four percent of 800,000 = AED 32,000 total; half each = AED 16,000.",
    notes: [
      "AED 8,000 is only one quarter of total commission.",
      "AED 32,000 is full commission per side erroneously.",
      "AED 4,000 is half a percent of price.",
    ],
  },
  {
    prompt:
      "Tenant upgrades unit without landlord consent, breaching lease. Landlord seeks possession. Broker should note disputes go to?",
    correct: "Rental Dispute Center framework for registered Ejari contracts",
    wrong: [
      "Federal labour court exclusively",
      "Developer Oqood portal",
      "International arbitration in London by default",
    ],
    explanation:
      "Lease breaches on registered tenancies are adjudicated through Dubai’s rental dispute channels, not labour courts or off-plan registries.",
    notes: [
      "Labour courts handle employment, not property lease possession.",
      "Oqood is for off-plan sales registration.",
      "London arbitration is not the default for standard Dubai leases.",
    ],
  },
  {
    prompt:
      "Rent AED 160,000; average AED 208,000 (23% below). Max hike?",
    correct: "Up to 10%",
    wrong: ["Up to 5%", "No increase", "Up to 15%"],
    explanation:
      "Twenty-three percent below average → ten percent maximum increase on renewal.",
    notes: [
      "Five percent tier stops at twenty percent below.",
      "No increase tier stops at ten percent below.",
      "Fifteen percent needs thirty-one to forty percent below.",
    ],
  },
  {
    prompt:
      "Service charge AED 4,000,000; 500,000 sq ft GLA; 3,000 sq ft retail unit?",
    correct: "AED 24,000",
    wrong: ["AED 20,000", "AED 30,000", "AED 4,000,000"],
    explanation:
      "Rate = 4,000,000 ÷ 500,000 = AED 8/sq ft. Retail unit = 8 × 3,000 = AED 24,000.",
    notes: [
      "AED 20,000 understates using AED 6.67 rate.",
      "AED 30,000 overstates rate.",
      "Full budget is not one shop’s charge.",
    ],
  },
  {
    prompt:
      "Which pair correctly links tenancy registration vs off-plan sales registration?",
    correct: "Ejari for leases; Oqood for off-plan sales contracts",
    wrong: [
      "Ejari for off-plan; Oqood for leases",
      "Trakheesi for both leases and sales",
      "Mollak for individual villa leases only",
    ],
    explanation:
      "Brokers must distinguish Ejari tenancy registration from Oqood interim registration for developer sales—core syllabus segmentation.",
    notes: [
      "Ejari is not the off-plan sales registry.",
      "Trakheesi handles permits/cards, not both contract types interchangeably.",
      "Mollak focuses on jointly owned property charges, not villa lease filing.",
    ],
  },
  {
    prompt:
      "110 sq m unit → sq ft?",
    correct: "About 1,184 sq ft",
    wrong: ["1,100 sq ft", "1,250 sq ft", "110 sq ft"],
    explanation:
      "110 × 10.764 = 1,184.04 sq ft for listing compliance checks when brokers compare metric title deeds to imperial marketing copy.",
    notes: [
      "1,100 sq ft assumes only ten sq ft per sq m, understating the RERA practice conversion factor on exams.",
      "1,250 sq ft overshoots the correct product of one hundred ten and ten point seven six four.",
      "110 sq ft treats square metres as square feet without multiplying by ten point seven six four.",
    ],
  },
  {
    prompt:
      "Co-broke: 2% total on AED 6,750,000, equal split. Each broker office?",
    correct: "AED 67,500",
    wrong: ["AED 135,000", "AED 33,750", "AED 6,750"],
    explanation:
      "Two percent of 6.75m = AED 135,000; equal split → AED 67,500 each.",
    notes: [
      "AED 135,000 is entire commission.",
      "AED 33,750 halves again incorrectly.",
      "AED 6,750 is 0.1% of price.",
    ],
  },
  {
    prompt:
      "Landlord wants to raise rent mid-term without mutual agreement. Broker cites Law No. 26 Article 9 theme as amended: what is generally true about changing rent before contract end?",
    correct: "Rent and key terms cannot be unilaterally changed mid-term outside agreed review clauses",
    wrong: [
      "Landlord may increase any month after Ejari",
      "Tenant must match any oral hike within seven days",
      "RERA index forces automatic mid-term hikes",
    ],
    explanation:
      "Tenancy stability rules limit unilateral mid-contract changes; renewal/index bands apply at extension unless parties contracted an explicit review mechanism complying with law.",
    notes: [
      "Ejari does not enable arbitrary monthly hikes.",
      "Oral demands without agreement are not self-enforcing.",
      "Index tool guides renewal caps, not automatic mid-term changes.",
    ],
  },
  {
    prompt:
      "Rent AED 220,000; average AED 286,000 (~23% below). Cap?",
    correct: "Up to 10%",
    wrong: ["Up to 5%", "No increase", "Up to 20%"],
    explanation:
      "Twenty-three percent below the RERA index average places the renewal in Decree No. 43’s twenty-one to thirty percent band, capping any increase at ten percent of current rent.",
    notes: [
      "Five percent caps apply only through twenty percent below average; twenty-three percent exceeds that ceiling tier.",
      "Zero increase is allowed only when rent is up to ten percent under the index, not when it lags by twenty-three percent.",
      "Twenty percent increases require rent to be more than forty percent below the approved average, which this tenant does not pay.",
    ],
  },
  {
    prompt:
      "Budget AED 750,000; 150,000 sq ft; studio 450 sq ft. Annual service charge?",
    correct: "AED 2,250",
    wrong: ["AED 1,500", "AED 3,000", "AED 750,000"],
    explanation:
      "Rate = 750,000 ÷ 150,000 = AED 5/sq ft. Studio = 5 × 450 = AED 2,250.",
    notes: [
      "AED 1,500 uses AED 3.33 rate.",
      "AED 3,000 doubles correct share.",
      "Whole budget is not studio charge.",
    ],
  },
  {
    prompt:
      "A prospect sees two ads for the same unit with different BRNs. Broker ethics priority?",
    correct: "Investigate authorised listing; avoid marketing property without owner mandate and correct BRN",
    wrong: [
      "Copy the lowest price ad regardless of mandate",
      "Hide BRN to prevent confusion",
      "Publish both BRNs on one ad without verification",
    ],
    explanation:
      "Ethics require valid seller mandate and accurate BRN traceability. Duplicate unauthorised ads are a red flag for fraud or double brokerage.",
    notes: [
      "Undercutting without mandate is improper brokerage.",
      "Hiding BRN worsens transparency breach.",
      "Stacking unverified BRNs misleads consumers.",
    ],
  },
  {
    prompt:
      "Rent AED 96,000; average AED 120,000 (20% below). Maximum increase?",
    correct: "Up to 5%",
    wrong: ["Up to 10%", "No increase", "Up to 15%"],
    explanation:
      "Exactly twenty percent below average remains in the five percent cap tier (11–20% band).",
    notes: [
      "Ten percent starts above twenty percent below.",
      "No increase stops at ten percent below.",
      "Fifteen percent needs thirty-one to forty percent below.",
    ],
  },
  {
    prompt:
      "28 sq m micro-studio in sq ft?",
    correct: "About 301 sq ft",
    wrong: ["280 sq ft", "350 sq ft", "28 sq ft"],
    explanation:
      "28 × 10.764 ≈ 301.4 sq ft—common in compact inventory maths drills when brokers disclose accurate carpet area on Trakheesi-backed listings.",
    notes: [
      "280 sq ft comes from a rough ten multiplier rather than the syllabus factor ten point seven six four.",
      "350 sq ft materially overshoots the correct conversion for a twenty-eight square metre micro-studio.",
      "28 sq ft confuses the metre measurement with imperial area instead of applying the conversion factor.",
    ],
  },
  {
    prompt:
      "For Decree No. 43, the ‘average rental value’ comes from which approved source?",
    correct: "The Rent Index of the Emirate of Dubai approved by RERA",
    wrong: [
      "Any private portal’s asking rents",
      "Developer list prices only",
      "Federal CPI table exclusively",
    ],
    explanation:
      "Article 3 of Decree 43 ties bands to the officially approved Dubai Rent Index, accessed via DLD rental-index e-services—not informal listing sites.",
    notes: [
      "Portal asking rents are not the decree’s benchmark.",
      "Developer list prices may differ from Ejari-indexed averages.",
      "Federal CPI is not the Dubai rent index source.",
    ],
  },
  {
    prompt:
      "AED 1,100,000 sale; 3% commission, buyer broker 40%, listing 60%. Listing side gross?",
    correct: "AED 19,800",
    wrong: ["AED 13,200", "AED 33,000", "AED 29,700"],
    explanation:
      "Three percent of 1.1m = AED 33,000. Sixty percent listing share = 0.6 × 33,000 = AED 19,800.",
    notes: [
      "AED 13,200 is forty percent (buyer side).",
      "AED 33,000 is entire fee.",
      "AED 29,700 misapplies ninety percent of fee.",
    ],
  },
  {
    prompt:
      "Rent AED 105,000; average AED 115,500 (~9.1% below). Landlord renewal demand?",
    correct: "No increase permitted",
    wrong: ["Up to 5%", "Up to 10%", "Must decrease rent"],
    explanation:
      "About 9.1% below average → zero-increase band; landlord must renew at same rent unless voluntary discount.",
    notes: [
      "Five percent needs ≥11% below.",
      "Ten percent needs ≥21% below.",
      "Decreases are not mandated in this band.",
    ],
  },
  {
    prompt:
      "180 sq m townhouse converts to about how many sq ft?",
    correct: "About 1,938 sq ft",
    wrong: ["1,800 sq ft", "2,100 sq ft", "18,000 sq ft"],
    explanation:
      "180 × 10.764 = 1,937.52 sq ft ≈ 1,938 sq ft on broker area schedules.",
    notes: [
      "1,800 uses rounded ten factor.",
      "2,100 overshoots conversion.",
      "18,000 scales by ten erroneously.",
    ],
  },
  {
    prompt:
      "Off-plan buyer signed Form F with broker; project cancelled under DLD rules. Ethics: broker must?",
    correct: "Assist client with official cancellation/refund pathways; not divert escrow funds informally",
    wrong: [
      "Keep commission and abandon client",
      "Tell buyer to stop paying DEWA",
      "Forge termination letters",
    ],
    explanation:
      "Practice guides emphasise guiding clients through DLD off-plan termination/refund processes and maintaining honesty—not document forgery or abandonment.",
    notes: [
      "Abandoning clients breaches fiduciary ethics.",
      "DEWA is unrelated to developer cancellation refunds.",
      "Forgery is criminal and a license violation.",
    ],
  },
  {
    prompt:
      "Rent AED 125,000; average AED 163,750 (~23.6% below). Increase band?",
    correct: "Up to 10% of current rent",
    wrong: ["Up to 5%", "No increase", "Up to 15%"],
    explanation:
      "23.6% below average is in the 21–30% tier → ten percent cap.",
    notes: [
      "Five percent tier ends at 20% below.",
      "No increase ends at 10% below.",
      "Fifteen percent starts at 31% below.",
    ],
  },
  {
    prompt:
      "Service charge math: AED 1,440,000 / 240,000 sq ft; unit 1,600 sq ft?",
    correct: "AED 9,600",
    wrong: ["AED 8,000", "AED 11,200", "AED 1,440"],
    explanation:
      "Rate AED 6/sq ft × 1,600 = AED 9,600 annual obligation.",
    notes: [
      "AED 8,000 uses AED 5 rate.",
      "AED 11,200 uses AED 7 rate.",
      "AED 1,440 mis-scales budget.",
    ],
  },
  {
    prompt:
      "Broker discovers ad copy inflates built-up area by 15% beyond title plan. Required action?",
    correct: "Correct marketing to match registered/title area and document source of measurements",
    wrong: [
      "Leave inflation if it attracts viewings",
      "Switch to a different unit’s floor plan",
      "Remove BRN to reduce scrutiny",
    ],
    explanation:
      "Misstating area breaches ethics and consumer protection expectations. Brokers must align ads with authoritative measurements and retain BRN transparency.",
    notes: [
      "Viewings do not justify false area claims.",
      "Using another plan is deceptive misrepresentation.",
      "Removing BRN worsens compliance.",
    ],
  },
  {
    prompt:
      "Rent AED 48,000; average AED 67,200 (~28.6% below). Max renewal increase?",
    correct: "Up to 10%",
    wrong: ["Up to 5%", "No increase", "Up to 15%"],
    explanation:
      "28.6% below average is still within 21–30% band (not yet 31%), so ten percent cap applies.",
    notes: [
      "Five percent band ends at 20% below.",
      "No increase ends at 10% below.",
      "Fifteen percent needs 31–40% below.",
    ],
  },
  {
    prompt:
      "If rent equals index average exactly, Decree No. 43 increase on renewal is:",
    correct: "No increase permitted",
    wrong: ["Up to 5%", "Up to 10%", "Mandatory 5%"],
    explanation:
      "Average match means current rent is not below average; the decree’s increase bands apply only when rent is below the index threshold bands—not when at par.",
    notes: [
      "Five percent requires being below average in the 11–20% band.",
      "Ten percent requires deeper below-average gaps.",
      "No mandatory increase exists at parity.",
    ],
  },
];

const bank = raw.length > 75 ? raw.slice(0, 75) : raw;
if (bank.length !== 75) {
  console.error(`Expected 75 items, got ${bank.length}`);
  process.exit(1);
}

const keys = ["a", "b", "c", "d"];
const items = bank.map((q, i) => {
  const num = String(i + 1).padStart(3, "0");
  const id = `${slug}-rental-ethics-${num}`;
  const targetKey = keys[i % 4];
  // place correct at targetKey: shuffle wrongs into other slots
  const options = /** @type {{id:string,text:string}[]} */ ([]);
  let wi = 0;
  for (const optId of ["a", "b", "c", "d"]) {
    if (optId === targetKey) {
      options.push({ id: optId, text: q.correct });
    } else {
      options.push({ id: optId, text: q.wrong[wi++] });
    }
  }
  const distractorExplanations = {};
  let noteIdx = 0;
  for (const opt of options) {
    if (opt.id === targetKey) continue;
    distractorExplanations[opt.id] = q.notes[noteIdx++];
  }
  return {
    id,
    topicId,
    prompt: q.prompt,
    options,
    correctOptionId: targetKey,
    explanation: q.explanation,
    distractorExplanations,
  };
});

const outPath = path.join(dir, "chunk-rental-ethics-maths.json");
fs.writeFileSync(outPath, `${JSON.stringify(items, null, 2)}\n`);
console.log(`Wrote ${items.length} → ${outPath}`);