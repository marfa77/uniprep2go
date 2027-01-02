#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const TOPIC = "contracts-offplan";
const PREFIX = "dubai-rera-broker-readiness-check-contracts-offplan";


/** @type {string[]} */
const keys = [
  "a", "b", "c", "d", "b", "c", "d", "a", "c", "d", "a", "b", "d", "a", "b", "c",
  "a", "b", "c", "d", "b", "c", "d", "a", "c", "d", "a", "b", "d", "a", "b", "c",
  "a", "b", "c", "d", "b", "c", "d", "a", "c", "d", "a", "b", "d", "a", "b", "c",
  "a", "b", "c", "d", "b", "c", "d", "a", "c", "d", "a", "b", "d", "a", "b", "c",
  "a", "b", "c", "d", "b", "c", "d", "a", "c", "d", "a",
];

function pad(n) {
  return String(n).padStart(3, "0");
}

function mk(idNum, prompt, texts, expl, distractors, sourceCorrect) {
  const target = keys[idNum - 1];
  const options = ["a", "b", "c", "d"].map((id) => ({ id, text: texts[id] }));
  const rotated = options.map((o) => ({ ...o }));
  if (sourceCorrect !== target) {
    const from = rotated.find((o) => o.id === target);
    const src = rotated.find((o) => o.id === sourceCorrect);
    const tmp = from.text;
    from.text = src.text;
    src.text = tmp;
  }
  const distractorExplanations = {};
  for (const id of ["a", "b", "c", "d"]) {
    if (id === target) continue;
    let sourceId = id;
    if (sourceCorrect !== target && id === sourceCorrect) sourceId = target;
    distractorExplanations[id] = distractors[sourceId];
  }
  return {
    id: `${PREFIX}-${pad(idNum)}`,
    topicId: TOPIC,
    prompt,
    options: rotated,
    correctOptionId: target,
    explanation: expl,
    distractorExplanations,
    difficulty: idNum % 3 === 0 ? "hard" : idNum % 2 === 0 ? "medium" : "easy",
  };
}

/** Each entry: [prompt, {a,b,c,d}, explanation, {distractor for each wrong}] — correct option text must match keys[i] */
const raw = [
  [
    "In Dubai sales brokerage, Contract A (Form A) is primarily an agreement between",
    {
      a: "The property owner and the brokerage appointing it to market the unit",
      b: "The buyer and the seller fixing the final transfer price",
      c: "Two brokerages splitting commission on the same listing",
      d: "The developer and DLD registering an off-plan project",
    },
    "DLD's smart Contract A sits between the seller (owner) and the brokerage. It records the mandate to market the property under RERA rules, not the buyer–seller sale itself.",
    {
      b: "Buyer–seller price and transfer terms are captured in Contract F (MOU / unified sale contract), not in Contract A.",
      c: "Broker-to-broker sharing is the co-broking theme (historically Form I), not the owner listing mandate.",
      d: "Developer project registration is a separate RERA/developer compliance track from an owner listing contract.",
    },
  ],
  [
    "A broker wants to advertise a villa on portals after signing Contract A. Before publishing, the listing should typically show",
    {
      a: "Only the broker's mobile number and generic photos without a permit reference",
      b: "A valid Trakheesi / advertising permit (Madmoun) tied to the authorised listing",
      c: "The buyer's Form B reference instead of any marketing authorisation",
      d: "An Oqood number in place of any advertising approval for ready property",
    },
    "Dubai brokerage advertising is permit-controlled. Brokers market with an authorised permit (commonly discussed as Madmoun / Trakheesi advertising approval) linked to the listing, not anonymous ads.",
    {
      a: "Publishing without permit linkage breaches advertising rules even if photos look professional.",
      c: "Form B documents buyer representation; it does not replace advertising authorisation for the listing.",
      d: "Oqood relates to off-plan interim registration, not a substitute for ready-property advertising permits.",
    },
  ],
  [
    "Contract B (Form B) in a purchase transaction mainly documents",
    {
      a: "The seller's exclusive right to list with three brokerages at once",
      b: "The buyer's engagement of a broker and search / representation terms",
      c: "The memorandum between buyer and seller on transfer mechanics",
      d: "Escrow account details between the developer and the escrow agent",
    },
    "Contract B is the buyer–broker agreement: it records the buyer's appointment, requirements, and brokerage terms while the buyer searches or negotiates.",
    {
      a: "Multi-broker seller mandates are seller-side listing issues under Contract A, not buyer representation.",
      c: "Buyer–seller transfer terms are Contract F territory once parties agree on the deal.",
      d: "Developer escrow structures are governed by off-plan escrow law, not Form B.",
    },
  ],
  [
    "Under common Dubai practice, Contract F (Form F) is best described as",
    {
      a: "A tenancy renewal filed through Ejari",
      b: "A co-broking split sheet between two agent BRNs only",
      c: "The unified sale contract / MOU between seller and buyer on the transaction",
      d: "A police good-conduct certificate for broker card renewal",
    },
    "Contract F is the sale agreement between seller and buyer (often called the MOU or unified sale contract). It anchors price, parties, and transfer steps before DLD registration.",
    {
      a: "Ejari handles lease registration, not primary sale contracts between transacting parties.",
      b: "Agent-to-agent commission sharing may use separate arrangements; the core sale MOU is Contract F.",
      d: "Good conduct certificates support licensing, not property sale documentation.",
    },
  ],
  [
    "Two brokerages cooperate on one deal: Agency X holds the seller's Contract A and Agency Y brings the buyer. Industry practice often expects",
    {
      a: "Only a verbal handshake because DLD records both brokers on Contract F",
      b: "A written co-broking understanding (historically Form I) on how commission is shared",
      c: "That the buyer signs two separate Contract A forms",
      d: "That escrow payments go directly to the cooperating broker's personal account",
    },
    "When two brokerages share a transaction, a broker-to-broker co-broking agreement (widely called Form I) should set commission splits and duties even though Contract F names both agents.",
    {
      a: "Contract F identifies brokers but does not replace a clear inter-broker remuneration agreement.",
      c: "Contract A is a seller listing mandate; buyers do not sign listing contracts.",
      d: "Sale proceeds and escrow flows follow developer/escrow or transaction rules, not informal broker accounts.",
    },
  ],
  [
    "A seller asks to end a Contract A mandate immediately with no notice. The broker should explain that legacy Form U style termination commonly required",
    {
      a: "Instant termination the moment the seller sends a WhatsApp message",
      b: "No notice because smart contracts cannot be cancelled digitally",
      c: "Only the buyer's consent on Contract F before any listing ends",
      d: "Written notice with a minimum notice period (often cited as seven days on legacy Form U)",
    },
    "Historical RERA Form U was a termination notice for brokerage agreements, with market sources citing at least seven days' written notice; many cancellations now run through Dubai REST / Dubai Brokers, but notice concepts still matter.",
    {
      a: "Informal messages alone do not match documented termination procedures brokers are trained on.",
      b: "DLD digital channels include cancel flows on recorded contracts; the issue is notice and entitlement, not impossibility.",
      c: "Listing mandates are between seller and broker; buyer Contract F is separate unless deal terms intertwine.",
    },
  ],
  [
    "DLD's current Real Estate Brokerage Practice Guide emphasises smart contracts A, B, and F for sales. A broker explaining Form I should say",
    {
      a: "Form I is the only contract DLD publishes for every sale",
      b: "Form I is not listed in the current Practice Guide but co-broking terms should still be agreed in writing",
      c: "Form I replaces Contract F when both agents sign",
      d: "Form I is filed at Oqood before any SPA is signed",
    },
    "The November 2024 brokerage practice guide centres on Contracts A, B, and F. Form I remains a market term for broker-to-broker agreements whose formal DLD workflow status is less documented—written co-broke terms remain best practice.",
    {
      a: "Sales still rest on the A/B/F smart contract framework per current DLD guidance.",
      c: "Contract F remains the buyer–seller sale agreement; broker splits do not replace it.",
      d: "Oqood registers off-plan units with DLD, unrelated to naming an inter-broker Form I.",
    },
  ],
  [
    "An off-plan buyer pays instalments to a developer market-wide described as compliant with Law No. 8 of 2007. Those collections should flow",
    {
      a: "Into the developer's general corporate account before registration",
      b: "Into an approved escrow account for the project before the developer uses funds per escrow rules",
      c: "Directly to the selling broker as proof of reservation",
      d: "To DLD at the moment the buyer visits the sales gallery",
    },
    "Law No. 8 of 2007 established escrow controls for off-plan sales: buyer payments for registered projects are tied to escrow accounts, limiting premature developer use of funds.",
    {
      a: "Pooling off-plan buyer money outside escrow contradicts the escrow law's consumer-protection purpose.",
      c: "Broker accounts must not receive buyer purchase instalments meant for the development.",
      d: "DLD oversees registration and regulation; buyer instalments route through escrow banking arrangements.",
    },
  ],
  [
    "Oqood registration for an off-plan unit primarily gives the buyer",
    {
      a: "Immediate full title identical to a completed villa without further steps",
      b: "Interim / pre-registration in DLD's off-plan system linking the buyer to the unit pending completion",
      c: "A tenancy contract registrable the same day in Ejari as owner-occupier",
      d: "Exemption from any future DLD transfer fee on resale",
    },
    "Oqood is Dubai's interim registration pathway for off-plan sales under the off-plan property framework (Law No. 13 of 2008 theme), recording the buyer's interest before final completion transfer.",
    {
      a: "Final title transfer follows completion and applicable registration steps, not day-one full ownership parity.",
      c: "Ejari governs leases; Oqood addresses purchase pre-registration, not instant landlord status.",
      d: "Transfer fees on later resale follow then-current DLD tariff guidance; Oqood does not erase fees by itself.",
    },
  ],
  [
    "Before marketing an off-plan tower, a developer typically must hold",
    {
      a: "Only a generic trade licence with no real-estate-specific registration",
      b: "RERA/DLD registration for the project and escrow setup as required for lawful off-plan sales",
      c: "A broker practice card issued to the developer's security guard",
      d: "An Ejari bulk registration for every unbuilt floor plan",
    },
    "Developers selling off-plan in Dubai operate under RERA project registration, escrow account rules, and related DLD oversight—brokers should transact only on lawfully registered projects.",
    {
      a: "A general commercial licence alone does not substitute registered real-estate project status.",
      c: "Broker cards regulate individual brokers; they are not a developer project approval.",
      d: "Ejari is for lease contracts, not developer project marketing clearance.",
    },
  ],
  [
    "A buyer reserves an off-plan apartment. The broker should ensure the buyer receives at minimum",
    {
      a: "A social-media advert screenshot as the sole contract evidence",
      b: "A developer SPA aligned with registered project data and payment schedule into escrow",
      c: "Only Form A signed by the buyer as seller",
      d: "Form I signed solely between the buyer and DLD",
    },
    "Off-plan purchases are documented in the developer's Sale and Purchase Agreement (SPA) with project, payment, and completion terms, with payments directed per escrow requirements for registered projects.",
    {
      a: "Marketing creatives are not a substitute for a signed SPA and regulatory registration trail.",
      c: "Contract A is a seller–broker listing form, not the buyer's developer purchase contract.",
      d: "Form I is broker-to-broker; buyers do not sign it with DLD.",
    },
  ],
  [
    "Simsari and related DLD verification tools are used at a high level to",
    {
      a: "Confirm brokerage listings and permits align with authorised property data before marketing",
      b: "Calculate the 4% transfer fee automatically for every country worldwide",
      c: "Replace Contract F entirely for secondary sales",
      d: "Register short-term holiday lets without owner consent",
    },
    "Brokerage exam syllabi reference verifying listings through DLD channels (including Simsari-style listing verification) so advertised units match authorised records and permits.",
    {
      b: "DLD transfer fee tools may assist calculators, but Simsari's core broker use is listing/authority verification, not global tax.",
      c: "Smart Contract F still records the sale; verification systems support compliance upstream.",
      d: "Holiday-home rules are separate from listing verification for standard brokerage sales.",
    },
  ],
  [
    "When citing the DLD property transfer fee on a ready sale, brokers commonly state",
    {
      a: "Zero percent because VAT covers all transfer costs",
      b: "Four percent of the sale price as widely published on DLD transfer-fee guidance (plus other applicable fees)",
      c: "Fifteen percent withheld from the broker's commission only",
      d: "One percent paid only by the listing agent personally",
    },
    "DLD's publicly cited transfer fee for property transfers is commonly taught as four percent of the transaction value, subject to official fee schedules and updates brokers must confirm live.",
    {
      a: "VAT and transfer fees are distinct charges in Dubai conveyancing education.",
      c: "Transfer fees are transaction-based on value, not a flat commission withholding rule.",
      d: "Fee liability follows DLD allocation between parties per practice, not a single agent-only one percent rule.",
    },
  ],
  [
    "A listing broker uploads photos before Contract A is signed. RERA-aligned practice requires",
    {
      a: "Marketing may start freely until the first viewing occurs",
      b: "Advertising only after the mandated contracts and advertising permit path for that listing",
      c: "Using another company's permit number if the photos are unique",
      d: "Skipping permits for properties above AED 10 million",
    },
    "Brokers must link marketing to authorised contracts and advertising permits; premature or unpermitted advertising is a core compliance breach in Dubai brokerage training.",
    {
      a: "Viewings do not cure missing mandates or permits.",
      c: "Permit numbers are listing-specific; borrowing another property's permit is falsification risk.",
      d: "High value does not waive Trakheesi / advertising rules.",
    },
  ],
  [
    "Contract A typically includes practical fields brokers must reconcile with Trakheesi, such as",
    {
      a: "The owner's passport colours only",
      b: "Property details, mandate type, duration, and commission terms consistent with the permit",
      c: "The buyer's mortgage margin from a foreign bank exclusively",
      d: "A clause exempting the broker from all RERA advertising rules",
      d_alt: null,
    },
    "Listing contracts capture property identifiers, exclusivity or openness, term, and remuneration so the same data can match the advertising permit and DLD records.",
    {
      a: "Cosmetic ID details are not the compliance core of the smart contract.",
      c: "Buyer finance may appear later in the transaction, not as the listing contract's main object.",
      d: "Parties cannot contract out of mandatory RERA advertising and brokerage regulations.",
    },
  ],
  [
    "A buyer signs Contract B then finds a unit through another channel. The broker should clarify that Contract B",
    {
      a: "May define search duties, fees, and when remuneration is earned per its written terms",
      b: "Automatically voids every other Dubai property contract system-wide",
      c: "Transfers escrow funds from the developer to the buyer",
      d: "Replaces the need for any Contract F if the buyer likes the unit",
    },
    "Buyer representation agreements set scope, duration, and commission entitlements. Brokers must explain when their fee arises even if the buyer uses multiple sources.",
    {
      b: "Contract B binds the parties who sign it; it does not erase unrelated contracts globally.",
      c: "Escrow mechanics sit with developer/escrow agents under off-plan law, not Form B alone.",
      d: "A completed purchase still needs the buyer–seller Contract F (and registration) regardless of Form B.",
    },
  ],
  [
    "On Contract F, recording both the seller's broker and the buyer's broker mainly helps DLD",
    {
      a: "Trace which registered brokers participated in the regulated sale transaction",
      b: "Eliminate the need for any broker practice cards",
      c: "Waive the buyer's mortgage approval requirements",
      d: "Convert the sale automatically into a nine-year lease",
    },
    "Contract F captures transaction parties including each side's broker, supporting RERA oversight and commission dispute fact-finding.",
    {
      b: "Practice cards remain mandatory for brokers regardless of Contract F fields.",
      c: "Finance approval is a lender process, not embedded in DLD sale form mechanics.",
      d: "Sale contracts do not auto-convert to long leases; leasing uses separate tenancy instruments.",
    },
  ],
  [
    "Law No. 13 of 2008 (off-plan property framework) is most relevant when a broker",
    {
      a: "Renews a residential Ejari for a tenant",
      b: "Sells units in a project still under construction with interim registration concepts",
      c: "Obtains a parking fine clearance certificate",
      d: "Registers a memorandum only between two co-working desks",
    },
    "Off-plan brokerage hinges on Law No. 13 of 2008 themes: registered projects, SPAs, Oqood-style interim registration, and protections around incomplete properties.",
    {
      a: "Ejari implements Law No. 26 of 2007 tenancy registration, not off-plan developer sales.",
      c: "Traffic fines are unrelated to off-plan property regulation.",
      d: "Incidental office leases are not the statutory focus of off-plan property law.",
    },
  ],
  [
    "An escrow agent for an off-plan project functions to",
    {
      a: "Hold buyer payments separately and release them per approved construction milestones",
      b: "Issue broker BRNs to sales gallery staff",
      c: "Prepare Form A for every buyer viewing",
      d: "Set the 4% transfer fee rate by private negotiation",
    },
    "Escrow agents safeguard buyer funds under Law No. 8 of 2007, disbursing to developers only under supervised conditions tied to project progress.",
    {
      b: "BRN issuance is DLD/RERA licensing, not escrow banking duty.",
      c: "Form A is owner–broker listing documentation, not escrow agent work.",
      d: "DLD publishes transfer fee guidance; escrow agents do not set statutory transfer percentages.",
    },
  ],
  [
    "If a seller cancels Contract A through Dubai REST, the broker should warn that",
    {
      a: "Cancellation may be free administratively yet commission entitlements can survive per agreement and RERA bylaws if the broker procured the buyer",
      b: "Cancellation always erases every past commission claim automatically",
      c: "Cancellation requires paying DLD a 4% penalty on the listing price immediately",
      d: "Cancellation converts Contract F into a lease instantly",
    },
    "DLD notes no RERA fee for some cancellation pathways, but brokerage bylaws discuss remuneration surviving termination unless fraud or gross negligence—practice exam themes stress reading termination clauses.",
    {
      b: "Entitlements depend on facts and contract law themes, not automatic wipeout on cancel tap.",
      c: "Transfer fee percentages apply to property transfers, not listing cancellation taps.",
      d: "Listing cancellation does not morph an unrelated sale MOU into tenancy.",
    },
  ],
  [
    "Form U references in legacy training materials usually identify it as",
    {
      a: "A unilateral upgrade from tenant to owner without fees",
      b: "A termination notice form for listed brokerage agreement types with identified signatories",
      c: "The developer's construction completion certificate",
      d: "A mortgage offer letter from a UAE bank",
    },
    "Form U circulated historically as RERA's termination notice for agreements such as Form A or B, requiring original signatories and stated reasons, though digital cancel routes now supplement paper.",
    {
      a: "Ownership upgrade follows purchase registration, not a unilateral Form U.",
      c: "Completion certificates come from contractors/DLD processes, not brokerage Form U.",
      d: "Banks issue finance offers; Form U is brokerage termination paperwork.",
    },
  ],
  [
    "A broker markets a unit claiming 'DLD-verified' without checking Simsari/Trakheesi. This mainly risks",
    {
      a: "Only a stylistic MLS violation with no RERA effect",
      b: "Advertising non-authorised or mismatched property data contrary to brokerage regulations",
      c: "Automatic doubling of the buyer's escrow balance",
      d: "Immediate issuance of a second Contract A to the buyer",
    },
    "Listing verification requirements exist so marketing matches DLD-authorised property and permit data; skipping checks is a regulatory advertising breach.",
    {
      a: "RERA treats false or unverified advertising seriously beyond cosmetic MLS etiquette.",
      c: "Escrow balances follow SPA payments, not verification negligence.",
      d: "Buyers do not receive seller listing contracts; Contract A is seller-side.",
    },
  ],
  [
    "For a ready resale, after Contract F is signed the next major DLD milestone is commonly",
    {
      a: "Oqood only, with no trustee transfer",
      b: "Property transfer registration at DLD/trustee with applicable fees such as the commonly cited 4% transfer component",
      c: "Ejari mandatory registration of the seller as tenant",
      d: "Re-signing Contract A with the buyer as pseudo-seller",
    },
    "Secondary ready-property sales move from Contract F to trustee/DLD transfer and fee payment, distinct from off-plan Oqood interim steps.",
    {
      a: "Oqood targets off-plan interim interests; ready transfers use the standard transfer pathway.",
      c: "Ejari applies when creating a lease, not as a mandatory mirror of every sale MOU.",
      d: "Contract A lists property for sale; it is not re-signed flipping seller/buyer roles at closing.",
    },
  ],
  [
    "Exclusive Contract A means, in exam-level Dubai practice, the seller generally",
    {
      a: "May list the same unit with unlimited brokerages without disclosure",
      b: "Appoints the brokerage under exclusive terms defined in the contract, limiting parallel mandates per the agreement",
      c: "Cannot sell to any buyer introduced by anyone without a new DLD law",
      d: "Must lease the property for ten years minimum",
    },
    "Exclusive mandates concentrate marketing rights and commission expectations with one brokerage for a defined term, a core Contract A concept in brokerage training.",
    {
      a: "Undisclosed multi-listing contradicts exclusivity and permit integrity.",
      c: "Sale rights follow contract and procurement rules, not a blanket ban on all outside introductions without nuance.",
      d: "Sales mandates do not impose long mandatory leases.",
    },
  ],
  [
    "Co-broking under Form I themes should address",
    {
      a: "Commission split, responsibilities, and which agency holds the permit-linked listing",
      b: "The tenant's Ejari renewal date exclusively",
      c: "Replacing the developer's escrow bank without DLD notice",
      d: "Eliminating Contract B for the buyer",
    },
    "Inter-broker agreements clarify who marketed, who introduced the buyer, and how remuneration divides—reducing RERA dispute exposure.",
    {
      b: "Ejari renewals belong to landlord–tenant administration.",
      c: "Escrow bank changes require formal regulatory processes, not side letters between agents.",
      d: "Buyers still sign Contract B when represented; co-broke does not delete buyer agency.",
    },
  ],
  [
    "Madmoun in broker conversations most often refers to",
    {
      a: "The advertising permit system linked to authorised property marketing",
      b: "A European mortgage stress-test acronym",
      c: "The police good-conduct certificate for brokers",
      d: "An Oqood duplicate certificate for completed warehouses only",
    },
    "Training materials tie Madmoun to Trakheesi advertising authorisation so each published listing carries a traceable permit.",
    {
      b: "Madmoun is UAE marketing compliance jargon, not a foreign mortgage test.",
      c: "Police certificates support licensing cards, not advert permit names.",
      d: "Oqood serves off-plan registration broadly, not a Madmoun synonym.",
    },
  ],
  [
    "Law No. 7 of 2006 is syllabus-linked when brokers explain",
    {
      a: "General property registration and ownership transfer frameworks in Dubai",
      b: "Food-handler permits in hotel kitchens",
      c: "Import duties on automobiles",
      d: "Only short-stay hotel licensing",
    },
    "Property registration law (Law No. 7 of 2006) underpins how Dubai records ownership after a lawful transfer, connecting to Contract F outcomes.",
    {
      b: "Municipal food rules are outside real-estate registration law.",
      c: "Customs automobile duties are unrelated to DLD title registration.",
      d: "Hotel stay licensing is hospitality regulation, not property registration statute.",
    },
  ],
  [
    "A developer without an approved escrow account for a registered off-plan project should be described to buyers as",
    {
      a: "Fully compliant if brochures are glossy",
      b: "Non-compliant with escrow requirements brokers must not treat as a normal lawful collection path",
      c: "Compliant once the broker receives a Form I copy",
      d: "Compliant if Contract A is exclusive",
    },
    "Brokers should steer buyers toward projects that meet escrow and registration requirements; collecting off-plan payments outside approved escrow defeats Law No. 8 of 2007 protections.",
    {
      a: "Marketing quality never substitutes for escrow compliance.",
      c: "Form I is inter-broker; it cannot cure missing developer escrow.",
      d: "Seller listing exclusivity does not validate developer payment channels.",
    },
  ],
  [
    "Contract F payment schedule clauses typically interact with",
    {
      a: "Trustee transfer timing and buyer finance drawdowns agreed in the MOU",
      b: "The broker's annual exam fee of AED 700 only",
      c: "Automatic Ejari creation for the seller",
      d: "Cancellation of every RERA advertising permit in the UAE",
    },
    "Sale MOUs set when deposits, balances, and trustee appointments occur, aligning buyer, seller, and broker expectations before DLD transfer.",
    {
      b: "Broker exam fees are personal licensing costs, not MOU payment schedules.",
      c: "Ejari arises in leasing scenarios, not as an automatic by-product of every MOU clause.",
      d: "Other permits continue independently; one sale does not void national advertising infrastructure.",
    },
  ],
  [
    "When both brokerages claim commission after a co-broke, RERA-themed guidance stresses",
    {
      a: "Written Form I-style splits and who concluded the deal under brokerage bylaws themes",
      b: "Whichever agent spoke last on WhatsApp always wins entirely",
      c: "The buyer chooses commission allocations in Contract B secretly",
      d: "Developers adjudicate secondary commission disputes by default",
    },
    "Documented co-broke terms plus 'who effected the sale' principles reduce arbitrary commission fights examined in brokerage courses.",
    {
      b: "Informal chat order is not a statutory commission rule.",
      c: "Buyers should not secretly allocate broker fees unrelated to disclosed representation terms.",
      d: "Developer roles focus on project sales governance, not every resale commission fight.",
    },
  ],
  [
    "Oqood differs from final transfer registration because Oqood",
    {
      a: "Records interim buyer interest in off-plan inventory before completion registration",
      b: "Is only for commercial warehouses in free zones outside Dubai",
      c: "Requires no SPA or developer registration",
      d: "Automatically pays the 4% fee without trustee involvement later",
    },
    "Interim off-plan registration protects buyers during construction; completion still triggers further registration and fee steps brokers must explain honestly.",
    {
      b: "Oqood is taught as a Dubai off-plan DLD instrument, not a non-Dubai warehouse-only tool.",
      c: "Lawful Oqood flows follow registered projects and purchase documentation.",
      d: "Transfer fees are assessed on applicable transfers per DLD schedules, not auto-paid at Oqood with zero later steps.",
    },
  ],
  [
    "A buyer representation Contract B duration field matters because",
    {
      a: "It defines how long the agency relationship and search mandate run before lapse or renewal",
      b: "It sets the DLD transfer fee percentage permanently",
      c: "It replaces the developer escrow milestone chart",
      d: "It is decorative if the broker is famous online",
    },
    "Term clauses control when the buyer–broker duties end and when extension or new contracts are needed—standard agency literacy.",
    {
      b: "Transfer fees are set by DLD policy, not individual Form B durations.",
      c: "Escrow charts come from developer/SPA/registrar processes.",
      d: "Reputation does not override written term limits in regulated contracts.",
    },
  ],
  [
    "Brokers explaining SPA warranties should note SPAs with developers",
    {
      a: "Set unit specs, payment plan, completion timing, and remedies within registered project rules",
      b: "Eliminate RERA oversight once signed in a café",
      c: "Transfer the broker's practice card to the buyer",
      d: "Are interchangeable with Form I between brokers",
    },
    "Developer SPAs are the substantive purchase contract for off-plan units, aligned to registered project disclosures and escrow collection rules.",
    {
      b: "RERA/DLD oversight continues; private café signing does not exempt the project.",
      c: "Practice cards are personal broker licences, not assignable in SPAs.",
      d: "Form I addresses broker splits; SPAs bind developer and purchaser.",
    },
  ],
  [
    "Using another broker's permit number on your advert is primarily a problem because",
    {
      a: "It misstates advertising authorisation and property linkage under Trakheesi rules",
      b: "It increases the transfer fee to eight percent automatically",
      c: "It forces immediate Oqood cancellation for ready villas",
      d: "It converts Contract B into Form U automatically",
    },
    "Permit numbers must match the authorised listing and brokerage; misusing permits is falsified advertising, a high-priority exam ethics topic.",
    {
      b: "Transfer fee rates do not double because of permit fraud—that is a different violation category.",
      c: "Oqood cancellation is unrelated to stealing advert permits on ready stock.",
      d: "Contract types do not auto-convert because of permit misuse.",
    },
  ],
  [
    "DLD trustee centres enter the Contract F workflow when",
    {
      a: "Parties proceed to transfer registration, NOC collection, and fee payment steps",
      b: "A broker first applies for a BRN",
      c: "A tenant registers Ejari on day one of marketing",
      d: "Developers skip escrow entirely",
    },
    "After MOU terms firm up, trustee appointment handles transfer mechanics and commonly cited fees such as the 4% transfer component on ready sales.",
    {
      b: "BRN issuance precedes practice but is not the trustee's Contract F trigger point.",
      c: "Ejari marketing-day registration is not the standard sale sequence.",
      d: "Skipping escrow contradicts off-plan law, not a trustee shortcut.",
    },
  ],
  [
    "A non-exclusive Contract A allows discussion of",
    {
      a: "Multiple brokers potentially marketing with clear disclosure and permit discipline per agreement",
      b: "Advertising without any permit because non-exclusive means informal",
      c: "Buyers paying escrow to the seller's personal wallet",
      d: "Ignoring Contract F once any viewing happens",
    },
    "Non-exclusive mandates permit multiple listings only within disclosure and advertising rules—permits and accurate data remain mandatory.",
    {
      b: "Non-exclusive does not mean permit-free marketing.",
      c: "Off-plan escrow rules still apply regardless of listing exclusivity.",
      d: "Viewings never replace Contract F for binding sale terms.",
    },
  ],
  [
    "RERA developer registration at syllabus level means the project is",
    {
      a: "Recognised in DLD/RERA systems so brokers can check lawful off-plan marketing status",
      b: "Exempt from every SPA written disclosure",
      c: "Allowed to collect cash without receipts",
      d: "Automatically completed and transferred on day one",
    },
    "Registered projects appear in regulatory datasets brokers must verify before taking bookings or advertising inventory.",
    {
      b: "SPAs still disclose unit and payment terms; registration does not delete disclosures.",
      c: "Cash without audit trail violates escrow and consumer-protection themes.",
      d: "Registration marks authorised sales, not finished buildings.",
    },
  ],
  [
    "Contract A commission fields should be explained to sellers as",
    {
      a: "Binding remuneration terms that may survive early cancellation if the broker procured the buyer, per contract and bylaw themes",
      b: "Suggestions with no effect after the first Instagram story",
      c: "Always void the moment the seller opens Dubai REST",
      d: "Payable only in foreign currency per RERA mandate",
    },
    "Commission education is central to Forms A/B training: cancellation ease differs from entitlement elimination.",
    {
      b: "Social posts do not erase negotiated commission clauses.",
      c: "Digital cancel changes appointment status but not automatic fee wipeout in every scenario.",
      d: "AED transactions are standard; no generic foreign-currency mandate exists in basic syllabus.",
    },
  ],
  [
    "Form B should be signed before a broker",
    {
      a: "Spends substantial time driving the buyer through viewings and negotiations as the appointed representative",
      b: "Pays the 4% DLD transfer fee personally for the buyer",
      c: "Registers the developer's escrow account",
      d: "Issues the seller's Oqood certificate manually",
    },
    "Buyer agency contracts should precede substantive representation work so fees, scope, and duties are clear—core professional practice.",
    {
      b: "Transfer fees are transaction settlement items, not prerequisites to signing Form B.",
      c: "Escrow account opening is a developer/registrar banking process.",
      d: "Oqood issuance is a DLD/developer workflow, not a broker manual certificate.",
    },
  ],
  [
    "Interim registration (Oqood) helps a buyer chiefly by",
    {
      a: "Creating a DLD-recorded link to the purchased off-plan unit during construction",
      b: "Granting UAE citizenship",
      c: "Eliminating the SPA entirely",
      d: "Removing the need for any escrow account",
    },
    "Recorded interim interest deters double-selling and supports the buyer's claim pending completion, a key off-plan selling point brokers must articulate.",
    {
      b: "Nationality is unrelated to property registration.",
      c: "SPA terms remain the primary contractual rights document.",
      d: "Escrow stays required for lawful registered off-plan collections.",
    },
  ],
  [
    "When teaching escrow release themes, brokers state funds move to developers",
    {
      a: "According to escrow agreement milestones supervised under Law No. 8 of 2007",
      b: "Whenever the sales manager requests cash for office parties",
      c: "Only after the buyer signs Form A as seller",
      d: "Without reference to construction progress ever",
    },
    "Milestone-based release protects buyers; brokers should recognise escrow is not a developer petty-cash account.",
    {
      b: "Personal office use of escrow funds would breach escrow purpose.",
      c: "Form A roles do not gate lawful escrow engineering.",
      d: "Progress linkage is explicit in escrow education, not optional folklore.",
    },
  ],
  [
    "Contract F is called a MOU in broker speech because it",
    {
      a: "Memorialises the sale understanding before or alongside formal transfer steps at DLD/trustee",
      b: "Is only a non-binding joke between friends",
      c: "Replaces the UAE Civil Code entirely",
      d: "Is valid only if notarised in another country without DLD",
    },
    "The MOU label reflects that Contract F captures the parties' agreed sale terms feeding into registration—even when colloquially called memorandum.",
    {
      b: "DLD smart Contract F is a formal regulated sale contract, not a casual non-binding note.",
      c: "Civil Code still governs; Contract F operates within UAE law.",
      d: "Local DLD processes anchor Dubai sales; foreign notary alone does not replace them.",
    },
  ],
  [
    "A broker sees a portal listing without a permit QR/reference. Best first step is",
    {
      a: "Verify Simsari/Trakheesi authorisation before relying on or republishing the listing",
      b: "Copy it immediately with your BRN inserted randomly",
      c: "Tell the buyer escrow is illegal in Dubai",
      d: "Sign Form U to buy the unit personally",
    },
    "Verification-first discipline prevents laundering unauthorised adverts through your channel.",
    {
      b: "Random BRN insertion compounds advertising violations.",
      c: "Escrow is lawful for registered off-plan; the issue is permit verification.",
      d: "Form U terminates brokerage agreements; it is not a purchase shortcut.",
    },
  ],
  [
    "Seller refuses to sign Contract A but demands heavy marketing. The compliant broker should",
    {
      a: "Decline to advertise until the smart listing contract and permit pathway are in place",
      b: "Market secretly using a colleague's permit",
      c: "Ask the buyer to sign Contract A instead",
      d: "Use Form I alone as a full substitute for all DLD contracts",
    },
    "Marketing without a mandated listing contract and permit breaches core Trakheesi brokerage rules tested on the DLD exam pathway.",
    {
      b: "Borrowed permits are falsification, not a compliance workaround.",
      c: "Buyers sign Contract B, not seller listing contracts.",
      d: "Form I cannot replace the A/B/F framework for sales.",
    },
  ],
  [
    "Transfer fee discussions often note the 4% figure is",
    {
      a: "Commonly cited on DLD materials as the property transfer fee base, subject to official schedules and exceptions brokers verify live",
      b: "Paid only on off-plan Oqood with zero ready-property fee",
      c: "Calculated on the broker's commission instead of sale price",
      d: "Waived automatically for every first-time buyer globally",
    },
    "Brokers cite DLD's widely published four percent transfer fee teaching point while cautioning that fee tables and allocations can update.",
    {
      b: "Ready and off-plan pathways each have fee themes; the 4% teaching anchor is general transfer literacy, not Oqood-only.",
      c: "The base is transaction value in standard teaching, not commission-only.",
      d: "First-time buyer waivers are not a universal exam claim without current circular proof.",
    },
  ],
  [
    "Form I is described historically as an",
    {
      a: "Agent-to-agent (A-to-A) co-brokerage agreement",
      b: "Owner-to-developer construction lien waiver only",
      c: "Ejari termination notice",
      d: "Escrow account opening form filed by buyers",
    },
    "Market training labels Form I as the co-broke contract between brokerages sharing a transaction.",
    {
      b: "Construction liens involve contractors, not standard Form I labels.",
      c: "Ejari has its own tenancy cancellation flows.",
      d: "Escrow opening is a bank/developer compliance step, not Form I.",
    },
  ],
  [
    "Digital cancellation of Contract A in Dubai REST generally means",
    {
      a: "The recorded smart contract can be ended via the app subject to terms on commission and disputes",
      b: "DLD automatically pays the seller's mortgage",
      c: "Contract F is auto-signed for every past viewer",
      d: "All advertising permits become permanent lifetime licences",
    },
    "REST cancel functions modernise Form U paper concepts; brokers still explain ongoing commission disputes under RERA frameworks.",
    {
      b: "Mortgage settlement stays between borrower and bank.",
      c: "MOU signing requires party agreement, not automatic REST side effects.",
      d: "Permits remain listing-limited; cancel does not immortalise adverts.",
    },
  ],
  [
    "Buyers paying off-plan deposits should receive proof of payment",
    {
      a: "Into the project's designated escrow account with receipts matching the SPA schedule",
      b: "Into the individual agent's commission ledger only",
      c: "In cryptocurrency to an unregistered wallet without paperwork",
      d: "Only as a verbal promise at the launch event",
    },
    "Documented escrow receipts align buyer protection with Law No. 8 of 2007 training requirements.",
    {
      b: "Commission ledgers are not purchaser deposit vaults.",
      c: "Unregistered crypto wallets bypass regulated escrow mechanics.",
      d: "Verbal promises fail both exam ethics and consumer-protection standards.",
    },
  ],
  [
    "Contract A duration lapsing without extension typically results in",
    {
      a: "End of the recorded mandate unless renewed or extended digitally",
      b: "Automatic conversion to a ten-year Form B",
      c: "Mandatory Oqood for ready apartments only",
      d: "A doubling of the transfer fee rate",
    },
    "Mandates expire per their term; brokers must renew or re-contract before continuing marketed representation.",
    {
      b: "Buyer contracts do not auto-generate from lapsed listing mandates.",
      c: "Oqood is off-plan interim registration, not a lapse penalty for ready flats.",
      d: "Transfer fee rates do not double because a listing term ended.",
    },
  ],
  [
    "A SPA handover section usually addresses",
    {
      a: "Completion standards, snag process, and title steps after practical completion",
      b: "The broker's Trakheesi exam registration fee",
      c: "Automatic Ejari for every purchaser as landlord of neighbors",
      d: "Eliminating DLD from all future transfers",
    },
    "Handover clauses bridge construction completion to registration—essential off-plan customer counseling.",
    {
      b: "Personal exam fees are unrelated to building handover specs.",
      c: "Neighbors' leases are not auto-created for each purchaser via SPA boilerplate.",
      d: "DLD remains the registrar for Dubai property transfers.",
    },
  ],
  [
    "Brokers comparing ready vs off-plan sales note Contract F is used",
    {
      a: "For secondary ready sales between owner and buyer, while off-plan also relies on developer SPA plus Oqood themes",
      b: "Only in Sharjah with no Dubai equivalent",
      c: "Never with trustees involved",
      d: "Only after Ejari registers the seller as tenant of the buyer",
    },
    "Dubai readiness materials pair ready sales MOUs (Contract F) with off-plan SPA/interim registration patterns.",
    {
      b: "Contract F is Dubai DLD smart contract vocabulary, not Sharjah-only fiction.",
      c: "Trustees commonly handle ready transfer execution after MOU.",
      d: "Ejari tenant registration is not a precondition template for every sale MOU.",
    },
  ],
  [
    "Madmoun permit display in online adverts helps consumers",
    {
      a: "Validate the listing is tied to an authorised brokerage marketing record",
      b: "Bypass Contract F entirely",
      c: "Avoid paying any DLD fees forever",
      d: "Transfer BRN ownership to the viewer",
    },
    "Permit visibility supports transparency—buyers and regulators trace adverts to licensed brokers and listings.",
    {
      b: "Sales still require Contract F and registration; permits regulate marketing only.",
      c: "DLD fees still arise on transfers per schedules.",
      d: "BRNs are non-transferable personal credentials.",
    },
  ],
  [
    "If Form U seven-day notice applies in a legacy dispute, it mainly governs",
    {
      a: "When the termination becomes effective after proper service on the other party",
      b: "How long Oqood stays invalid globally",
      c: "The mandatory Ejari length for the seller",
      d: "Escrow release to the buyer's personal account on day one",
    },
    "Notice periods structure orderly brokerage exits; they do not redefine unrelated escrow or tenancy systems.",
    {
      b: "Oqood validity is not globally voided by Form U notice math.",
      c: "Ejari lengths are lease matters, not Form U notice side effects.",
      d: "Escrow releases follow milestone rules, not buyer personal accounts on notice day one.",
    },
  ],
  [
    "Law No. 8 of 2007 pairs most directly in exams with",
    {
      a: "Escrow accounts protecting off-plan buyers' payments",
      b: "Hotel star-rating criteria",
      c: "Import of vehicles through Jebel Ali only",
      d: "Broker hairstyle standards in malls",
    },
    "Verified syllabus notes tie Law No. 8 of 2007 to escrow—not miscellaneous unrelated industries.",
    {
      b: "Tourism star ratings are outside escrow property statute.",
      c: "Vehicle import is customs law, not real-estate escrow.",
      d: "Appearance standards are not statutory escrow content.",
    },
  ],
  [
    "Contract B conflicts with Contract F timing when",
    {
      a: "A buyer signs the MOU without resolving whether the Form B broker earns per procuring-cause style clauses",
      b: "The transfer fee is exactly four percent",
      c: "Oqood already exists on another emirate's unrelated project",
      d: "Madmoun requires a QR code",
    },
    "Procuring-cause and dual-agency commission disputes arise when MOU closes without aligning Form B entitlements—high-syllabus ethics scenario.",
    {
      b: "Four percent transfer fee presence is normal, not a contract conflict by itself.",
      c: "Unrelated other-emirate projects seldom create Form B vs F timing conflicts alone.",
      d: "QR display is compliance, not inherent contractual conflict.",
    },
  ],
  [
    "Developer registration checks help brokers avoid",
    {
      a: "Marketing unregistered or irregular off-plan inventory to the public",
      b: "Every form of ready-property Contract F",
      c: "Paying VAT on groceries",
      d: "Signing any Form B with buyers",
    },
    "Verifying registration and escrow status filters fraudulent or incomplete projects before client exposure.",
    {
      b: "Ready resale still uses Contract F legitimately.",
      c: "Grocery VAT is consumer tax, not developer registration.",
      d: "Form B remains appropriate for buyer representation regardless.",
    },
  ],
  [
    "Simsari verification at high level means matching",
    {
      a: "Advertised unit details to DLD-authorised property records before commitment",
      b: "Buyer passport photos to Instagram filters",
      c: "Seller height to ceiling height only",
      d: "Broker exam scores to transfer fee waivers",
    },
    "Data-matching prevents bait-and-switch listings—a regulatory technology theme in modern brokerage guides.",
    {
      b: "Social filters are irrelevant to statutory listing verification.",
      c: "Physical seller traits are not the Simsari compliance focus.",
      d: "Exam scores do not entitle fee waivers in standard teaching.",
    },
  ],
  [
    "Contract A 'open mandate' themes imply",
    {
      a: "Multiple brokers may market with separate permits/contracts if disclosed and compliant",
      b: "Zero permits because openness removes regulation",
      c: "Buyers must sign Form U daily",
      d: "Escrow law does not apply to any open-mandate project",
    },
    "Open mandates still require each brokerage's Contract A and advertising compliance—they are not a permit holiday.",
    {
      b: "Regulation remains; openness is about seller breadth, not deregulation.",
      c: "Form U is termination paperwork, not a daily buyer ritual.",
      d: "Escrow applies to registered off-plan projects irrespective of mandate style.",
    },
  ],
  [
    "A buyer asks who pays the commonly cited 4% DLD transfer fee on a ready sale. The broker should answer",
    {
      a: "Refer to Contract F allocation and current DLD practice, often discussed as buyer/seller split per MOU but confirm live rules",
      b: "Claim RERA always forbids sellers from paying any fee",
      c: "State the fee is always zero for villas only",
      d: "Insist the fee is paid only through Form I",
    },
    "Exam answers stress MOU allocation plus verifying DLD's published fee table rather than inventing rigid splits.",
    {
      b: "Sellers frequently contribute per negotiated terms; absolute forbids are inaccurate.",
      c: "Villas are not a zero-fee category in standard DLD teaching.",
      d: "Form I is broker co-broke, unrelated to DLD transfer fee settlement.",
    },
  ],
  [
    "Form U served on Form B can be initiated by themes including",
    {
      a: "Buyer or buyer's agent ending the representation per notice rules",
      b: "Only the escrow bank without party knowledge",
      c: "The developer completing one tower worldwide",
      d: "Automatically when Oqood registers",
    },
    "Termination notices address agency relationships; buyers or their agents may exit representation following documented procedures.",
    {
      b: "Escrow banks do not unilaterally terminate brokerage retainers.",
      c: "Construction milestones do not auto-terminate buyer agency.",
      d: "Oqood registration does not cancel Form B by default.",
    },
  ],
  [
    "RERA's role in off-plan escrow oversight is taught as",
    {
      a: "Regulatory supervision ensuring registered projects follow escrow collection rules",
      b: "Printing broker business cards only",
      c: "Setting world oil prices",
      d: "Replacing DLD entirely for all land",
    },
    "RERA as DLD's real-estate arm frames developer compliance including escrow—matching VERIFIED-FACTS institutional notes.",
    {
      b: "Card printing is neither RERA's core statutory story nor escrow oversight.",
      c: "Commodity oil markets are unrelated.",
      d: "DLD remains the land department; RERA is its regulatory real-estate function.",
    },
  ],
  [
    "Before collecting a booking cheque for off-plan, brokers should confirm",
    {
      a: "Project registration, SPA availability, and escrow account details on official sources",
      b: "Only the colour theme of the sales office",
      c: "That Contract A is signed by the buyer as owner",
      d: "That Form U was signed by the developer's architect",
    },
    "Due diligence on registration and escrow precedes taking buyer funds—fundamental consumer-protection practice.",
    {
      b: "Interior design does not establish legal sales authority.",
      c: "Buyers are not sellers on Contract A for off-plan purchases.",
      d: "Architect signatures do not replace escrow/registrar checks.",
    },
  ],
  [
    "Contract F deposit cheque handling in ready sales often routes through",
    {
      a: "Agreed stakeholder or trustee processes defined in the MOU, not the broker's personal account",
      b: "The broker's holiday fund wallet",
      c: "Direct cash to the listing agent without receipt",
      d: "Mandatory escrow for every ready studio regardless of law",
    },
    "Ready resale deposits follow MOU/trustee conventions; brokers avoid commingling client funds in personal accounts—ethics universal to syllabi.",
    {
      b: "Personal wallets commingle client money illegally/unethically.",
      c: "Undocumented cash invites dispute and regulatory action.",
      d: "Off-plan escrow rules differ; ready resale deposits use stakeholder/trustee norms taught separately.",
    },
  ],
  [
    "Advertising permit renewal themes remind brokers that",
    {
      a: "Expired permits require renewal before continued lawful advertising",
      b: "Permits last forever once issued in 2010",
      c: "Permits replace the need for any Contract F ever",
      d: "Permits are optional for influencers only",
    },
    "Madmoun/Trakheesi compliance is ongoing; stale permits invalidate continued marketing.",
    {
      b: "Duration limits apply; old permits do not grant perpetual advert rights.",
      c: "Sale MOUs remain mandatory for transfers.",
      d: "Licensed brokers and influencers marketing property need permits when acting as brokers.",
    },
  ],
  [
    "Oqood registration data should align with",
    {
      a: "The SPA unit details and registered project information in DLD systems",
      b: "The broker's favourite nickname for the tower",
      c: "A foreign driver's licence number only",
      d: "Random social-media hashtags",
    },
    "Mismatch between SPA, project records, and interim registration undermines the buyer's protection—brokers watch consistency.",
    {
      b: "Nicknames are not recorded identifiers in DLD registration.",
      c: "Foreign licences may support KYC but do not replace property identifiers.",
      d: "Hashtags have no registrable meaning in Oqood.",
    },
  ],
  [
    "Form I missing in the 2024 Practice Guide implies brokers should still",
    {
      a: "Document co-broke splits in writing with their counterpart brokerage",
      b: "Assume zero commission owed to anyone",
      c: "Refuse to record brokers on Contract F",
      d: "Skip all advertising permits",
    },
    "Absence from the guide does not erase commercial need for clarity; written splits remain professional standard.",
    {
      b: "Silence on Form I does not default commissions to zero arbitrarily.",
      c: "Contract F still lists participating brokers when applicable.",
      d: "Permit rules remain independent of Form I documentation status.",
    },
  ],
  [
    "SPA payment schedules tied to construction milestones mainly protect",
    {
      a: "Buyers by linking payments to progress under escrow supervision",
      b: "Brokers by guaranteeing 10% transfer fees",
      c: "Sellers of ready property from 1990 only",
      d: "Tenants by converting rent to free ownership instantly",
    },
    "Milestone schedules align cash outflows with built value—core Law No. 8 of 2007 narrative.",
    {
      b: "Transfer fees are not broker-guaranteed at ten percent in DLD teaching.",
      c: "Ready 1990 resales use different contract patterns than construction milestones.",
      d: "Tenancy rent does not auto-convert via SPA milestones alone.",
    },
  ],
  [
    "A seller brokers two agencies with conflicting exclusive Contract A claims. RERA-themed advice is",
    {
      a: "Clarify which smart contract is valid, avoid double permits, and resolve conflicts via brokerage dispute channels",
      b: "Advertise twice with the same permit number",
      c: "Tell the buyer to sign Form U as seller",
      d: "Ignore DLD records because exclusivity is verbal only",
    },
    "Exclusive conflicts create permit fraud risk; DLD records and dispute resolution frameworks apply.",
    {
      b: "Duplicate use of one permit misstates authorisation.",
      c: "Buyers are not sellers on Form U termination roles for listing mandates.",
      d: "Smart contracts digitised exclusivity; verbal-only claims conflict with Trakheesi data.",
    },
  ],
  [
    "High-level Trakheesi integration means brokerage marketing is",
    {
      a: "Linked to DLD licensing and permit databases rather than wholly offline adverts",
      b: "Exempt from every federal UAE law",
      c: "Allowed to omit property addresses forever",
      d: "Limited to paper flyers in one mall only",
    },
    "Trakheesi connects permits, cards, and listings—central to Dubai brokerage digitisation exam themes.",
    {
      b: "Federal law still applies alongside emirate rules.",
      c: "Material property identification remains part of honest advertising.",
      d: "Digital channels dominate; practice is not mall-flyer exclusive.",
    },
  ],
  [
    "When explaining developer vs broker roles in off-plan, the broker states developers",
    {
      a: "Build, register projects, operate escrow, and sign SPAs; brokers facilitate sales within regulatory bounds",
      b: "Issue individual broker practice cards to buyers",
      c: "Replace DLD in setting transfer fees unilaterally",
      d: "Sign Form A as the buyer's representative automatically",
    },
    "Role clarity prevents buyers confusing marketing agents with developers' statutory obligations.",
    {
      b: "Buyers are not issued broker cards.",
      c: "DLD sets fee policy; developers do not unilaterally replace DLD.",
      d: "Form A is seller–listing broker, not automatic buyer representation.",
    },
  ],
  [
    "Contract F witness and signature requirements in training stress",
    {
      a: "Proper party identification so the MOU supports a clean trustee transfer later",
      b: "That only the broker may sign as both buyer and seller",
      c: "That signatures may be forged if rushed",
      d: "That MOUs never need buyer identification documents",
    },
    "KYC-quality signing prevents transfer delays and fraud—exam ethics crossover with forms module.",
    {
      b: "Brokers must not impersonate transacting parties.",
      c: "Forgery violates criminal and professional rules.",
      d: "ID collection is standard for regulated transfers.",
    },
  ],
  [
    "Escrow 'before collections' language means developers should not",
    {
      a: "Sweep buyer instalments outside the approved escrow mechanism for registered sales",
      b: "Collect any revenue ever from buyers",
      c: "Open bank accounts anywhere in the world",
      d: "Sign SPAs with standard terms",
    },
    "The phrase targets unlawful pre-escrow pooling, not a ban on all developer revenue when escrow compliant.",
    {
      b: "Lawful collections go through escrow, not that collections are forbidden outright.",
      c: "Developers may bank elsewhere for corporate purposes; buyer instalments route via escrow rules.",
      d: "SPAs remain normal; the issue is payment routing.",
    },
  ],
  [
    "Ready-property broker commission on Contract A is typically earned when",
    {
      a: "Contract terms and RERA procurement rules are met for introducing/concluding the buyer",
      b: "The agent posts any online story",
      c: "Oqood registers for an unrelated off-plan unit",
      d: "Ejari registers the broker as tenant",
    },
    "Procuring-cause clauses and Article themes on who concludes the deal determine entitlement—not mere social posts.",
    {
      b: "Social activity alone rarely satisfies contractual earning conditions.",
      c: "Unrelated Oqood events do not trigger ready-listing commissions.",
      d: "Brokers are not Ejari tenants by default for commission.",
    },
  ],
  [
    "Form B dual agency disclosure themes require brokers to",
    {
      a: "Explain if they represent buyer only, seller only, or both with informed consent where permitted",
      b: "Hide seller incentives from the buyer always",
      c: "Eliminate Contract F to reduce paperwork",
      d: "Route deposits to the broker BRN wallet",
    },
    "Agency disclosure is baseline ethics in buyer contracts and DLD practice guides.",
    {
      b: "Concealing incentives is misconduct, not required secrecy.",
      c: "Contract F remains necessary for the sale itself.",
      d: "Client deposits must not route to BRN-associated personal wallets.",
    },
  ],
  [
    "DLD/RERA institutional facts in VERIFIED-FACTS support which statement?",
    {
      a: "RERA regulates brokerage under the Dubai Land Department umbrella",
      b: "DREI administers the annual broker exam itself",
      c: "Ejari replaces Oqood for off-plan towers",
      d: "Form U is the only way to cancel Contract A in 2026 with no digital option",
    },
    "RERA sits under DLD; training institutes accredit education but DLD runs the exam e-service per verified facts.",
    {
      b: "Verified facts explicitly say DREI does not administer the exam.",
      c: "Ejari is tenancy; Oqood is off-plan interim registration—different systems.",
      d: "Digital cancel via REST/Brokers apps exists alongside legacy Form U knowledge.",
    },
  ],
  [
    "A project loses RERA registration mid-sales. Broker response should be",
    {
      a: "Pause new public sales, seek DLD guidance, and protect clients from further unlawful bookings",
      b: "Accelerate cash collections off-portal",
      c: "Switch to Form I as the SPA",
      d: "Advertise harder before news spreads",
    },
    "Registration loss is a red flag requiring cessation of marketing and client protection, not accelerated rogue sales.",
    {
      b: "Off-portal cash acceleration worsens liability.",
      c: "Form I cannot morph into a developer SPA.",
      d: "Intensified advertising compounds regulatory breach.",
    },
  ],
  [
    "Contract A permit data mismatched to the villa plot number indicates",
    {
      a: "Potential advertising falsification requiring correction before marketing continues",
      b: "Automatic lawful status regardless of data",
      c: "That transfer fee drops to 1%",
      d: "That Oqood is guaranteed without SPA",
    },
    "Plot/unit mismatches break Simsari verification purpose—fix authority data first.",
    {
      b: "Wrong identifiers undermine lawful marketing claims.",
      c: "Fee rates do not drop due to data errors.",
      d: "Oqood requires coherent project/SPA context, not mismatched permits.",
    },
  ],
  [
    "Buyer representation fee clauses in Form B often trigger debate when",
    {
      a: "The buyer closes through the seller's in-house channel but the Form B broker introduced the property first",
      b: "The transfer fee is publicly listed as four percent",
      c: "Madmoun shows a QR code",
      d: "The developer is RERA-registered",
    },
    "Introduction vs channel disputes are classic procuring-cause exam scenarios tied to Form B wording.",
    {
      b: "Published transfer fee rates are neutral background, not fee-clause triggers.",
      c: "QR codes are compliance tools, not commission triggers alone.",
      d: "Registration supports lawfulness but does not by itself resolve dual-claim commission facts.",
    },
  ],
  [
    "Off-plan SPA 'termination' syllabus links (per practice guide themes) remind brokers",
    {
      a: "Statutory and contractual termination rights differ from simply walking away without consequence",
      b: "Buyers may ignore escrow balances freely",
      c: "Brokers may delete Oqood unilaterally",
      d: "Form A automatically terminates every SPA nationwide",
    },
    "Off-plan contract termination is a named syllabus area—brokers must cite actual rights, not informal exit fantasies.",
    {
      b: "Escrow accounting survives emotional exit attempts.",
      c: "Oqood changes follow DLD processes, not broker whim.",
      d: "Listing contracts do not cascade-terminate unrelated SPAs nationally.",
    },
  ],
  [
    "Co-broking Form I commission percentages should be",
    {
      a: "Agreed in writing before heavy marketing spend on either side",
      b: "Left vague intentionally to maximise litigation",
      c: "Dictated solely by the buyer's children",
      d: "Hidden from both brokerages' compliance officers",
    },
    "Pre-agreed splits align incentives and mirror professional standards despite Form I's guide status uncertainty.",
    {
      b: "Intentional vagueness invites disputes failing ethics training.",
      c: "Minors do not set brokerage remuneration.",
      d: "Compliance officers require transparency, not concealment.",
    },
  ],
  [
    "Transfer trustee NOC themes in ready sales connect to Contract F because",
    {
      a: "The MOU lists conditions precedent such as developer or master-community NOCs before DLD transfer",
      b: "NOCs eliminate the need for buyer identification",
      c: "NOCs are only for Form U cancellations",
      d: "NOCs waive every escrow law permanently",
    },
    "Many communities require NOCs; Contract F should reflect timing so brokers manage completion dates honestly.",
    {
      b: "KYC still applies regardless of NOC collection.",
      c: "NOCs relate to developer/community clearance, not only Form U.",
      d: "Escrow law remains for off-plan; NOCs do not grant blanket waivers.",
    },
  ],
  [
    "Simsari listing verification failure should lead a broker to",
    {
      a: "Stop using the listing data and obtain corrected authority before client reliance",
      b: "Publish anyway because portals need inventory",
      c: "Forge a new plot number",
      d: "Tell the client transfer fee is 40%",
    },
    "Verification failure is a hard stop—integrity over inventory pressure.",
    {
      b: "Portal demand does not excuse unlawful adverts.",
      c: "Forging plot data is fraud.",
      d: "Forty percent misstates commonly cited four percent DLD teaching.",
    },
  ],
  [
    "Form A smart contract extension features in Dubai Brokers imply",
    {
      a: "Mandates may continue beyond initial term if parties extend digitally before lapse",
      b: "Extensions are impossible after any cancellation law passed",
      c: "Extensions remove all commission clauses permanently",
      d: "Extensions convert the listing into Ejari automatically",
    },
    "Extension tools operationalise renewed exclusivity/open mandates without informal verbal-only renewal.",
    {
      b: "Digital extend functions exist alongside cancel in current apps.",
      c: "Extension renews term, not automatically zeroing remuneration.",
      d: "Sales mandates do not auto-become leases via extend button.",
    },
  ],
  [
    "Developer escrow account naming in compliance checks should match",
    {
      a: "Official project escrow designations published for that registered development",
      b: "The broker's personal name for convenience",
      c: "Any unrelated company's account if FDIC-insured",
      d: "A crypto exchange nickname",
    },
    "Buyers must wire to project-specific escrow accounts per registration disclosures—brokers verify names before advising payment.",
    {
      b: "Personal accounts breach segregation principles.",
      c: "Foreign deposit insurance labels do not authorize wrong-account transfers in UAE escrow teaching.",
      d: "Crypto nicknames are not substitute escrow designations in regulated sales.",
    },
  ],
  [
    "Contract F versus developer SPA for off-plan is best explained as",
    {
      a: "SPA is the primary developer purchase contract; Contract F framework is emphasised for ready owner-to-buyer resales in A/B/F teaching",
      b: "They are identical documents with swapped logos only",
      c: "SPA replaces every permit and BRN rule",
      d: "Contract F is illegal for all Dubai transactions",
    },
    "Syllabus separates off-plan SPA + Oqood from ready resale smart Contract F while keeping forms literacy cohesive.",
    {
      b: "Documents serve different transaction types and parties.",
      c: "Permits and licensing still govern marketing regardless of SPA.",
      d: "Contract F is a current DLD smart contract, not banned.",
    },
  ],
  [
    "Legacy Form U proof-of-service themes train brokers to",
    {
      a: "Retain delivery evidence if termination notices are disputed later at RERA",
      b: "Discard all records immediately",
      c: "Avoid any written communication forever",
      d: "Send termination only via anonymous post without copies",
    },
    "Historical Form U text references retaining fax/email/courier proof—still useful for dispute hygiene though apps log cancellations too.",
    {
      b: "Record retention supports the broker in commission disputes.",
      c: "Written notices remain standard for orderly termination.",
      d: "Anonymous unlogged posts weaken evidentiary position.",
    },
  ],
  [
    "Four percent transfer fee teaching is often paired with reminder that",
    {
      a: "Additional DLD/trustee/administrative fees may apply per current schedules beyond the headline percentage",
      b: "No other fee exists in any Dubai transfer ever",
      c: "The fee is paid in cryptocurrency only",
      d: "Brokers set the rate by oral vote each Friday",
    },
    "Honest brokers cite headline transfer fee plus checking live fee tables for ancillary charges—without inventing amounts.",
    {
      b: "Ancillary fees commonly appear in transfer checklists beyond the four percent anchor.",
      c: "AED trustee settlements are standard in teaching scenarios.",
      d: "DLD sets tariffs, not weekly broker votes.",
    },
  ],
  [
    "Form B search criteria fields help brokers by",
    {
      a: "Documenting buyer requirements to match listings lawfully and prove service",
      b: "Eliminating the need for Simsari checks",
      c: "Replacing developer escrow oversight",
      d: "Auto-generating fake permits",
    },
    "Written criteria show diligence and support commission claims if the buyer purchases within scope.",
    {
      b: "Verification remains mandatory independent of criteria forms.",
      c: "Escrow oversight stays developer/regulator domain.",
      d: "Permits must be genuinely issued, never auto-faked.",
    },
  ],
  [
    "RERA advertising enforcement themes connect to Madmoun because",
    {
      a: "Unpermitted adverts are traceable enforcement targets harming consumers and competing brokers",
      b: "Permits guarantee investment returns",
      c: "Permits remove SPA obligations",
      d: "Permits transfer ownership to the photographer",
    },
    "Enforcement focuses on unauthorised marketing—not investment promises or ownership shifts.",
    {
      b: "Returns are never guaranteed by permits.",
      c: "SPAs remain binding independently.",
      d: "Photographers gain no title from permit issuance.",
    },
  ],
  [
    "Oqood after project completion typically leads toward",
    {
      a: "Final registration / title transfer steps replacing interim status with completed property ownership records",
      b: "Permanent interim status with no completion path",
      c: "Automatic Ejari for all buyers as tenants of DLD",
      d: "Deletion of escrow law from the statute books",
    },
    "Completion bridges interim to final registration—brokers set buyer expectations on timelines.",
    {
      b: "Interim status is transitional, not perpetual by design.",
      c: "Buyers become owners, not DLD's tenants, upon proper completion registration.",
      d: "Escrow law persists independent of individual project completion.",
    },
  ],
  [
    "Contract I co-broking plus Contract F recording both brokers primarily reduces",
    {
      a: "Ambiguity over which brokerage earned what when the sale closes at trustee",
      b: "The need for any buyer identification",
      c: "Transfer fees to zero automatically",
      d: "Developer escrow registration requirements",
    },
    "Aligned inter-broker and MOU broker fields clarify remuneration at closing.",
    {
      b: "KYC remains mandatory for transfers.",
      c: "Transfer fees still follow DLD schedules.",
      d: "Developer escrow rules stand regardless of broker clarity.",
    },
  ],
  [
    "A broker told to 'skip escrow until 50% built' should recognize this as",
    {
      a: "Inconsistent with Law No. 8 of 2007 escrow collection principles for registered off-plan sales",
      b: "Standard DLD best practice endorsed in guides",
      c: "Required by Form U termination notices",
      d: "Mandated by Simsari verification",
    },
    "Delayed escrow routing contradicts consumer-protection statute themes emphasised in syllabi.",
    {
      b: "Guides require escrow compliance, not halfway shortcuts.",
      c: "Form U addresses agency termination, not delaying escrow.",
      d: "Simsari verifies listings; it does not postpone escrow law.",
    },
  ],
  [
    "Form A download/cancel education for owners in Dubai REST supports",
    {
      a: "Owners self-servicing contract visibility without relying solely on broker paper copies",
      b: "Owners impersonating brokers at DLD exams",
      c: "Automatic waiver of all future transfer fees",
      d: "Instant Oqood without buying",
    },
    "Digital transparency lets owners cancel or download Contract A—brokers should know owners may act independently.",
    {
      b: "Exam impersonation is unrelated and unlawful.",
      c: "Transfer fees are unaffected by contract downloads.",
      d: "Oqood follows purchase flows, not owner app downloads alone.",
    },
  ],
  [
    "Commission dispute resolution 'both parties may access RERA' on legacy Form U footers means",
    {
      a: "Termination disagreements may be escalated to RERA dispute mechanisms per regulatory frameworks",
      b: "RERA pays the commission directly from escrow",
      c: "Disputes are banned in Dubai",
      d: "Only developers may file cases",
    },
    "Form U referenced RERA dispute access; modern practice still routes brokerage conflicts through regulatory channels.",
    {
      b: "RERA adjudicates themes; it is not an automatic commission ATM from escrow.",
      c: "Dispute forums exist precisely because conflicts occur.",
      d: "Brokers and clients both may seek resolution, not developers alone.",
    },
  ],
  [
    "Ready sale without signed Contract F before large deposit is risky because",
    {
      a: "The MOU terms may be undocumented, hurting trustee transfer and enforcement",
      b: "Transfer fee becomes 40% automatically",
      c: "Oqood becomes mandatory for every villa resale",
      d: "Form B converts to Form A retroactively",
    },
    "Unsigned MOUs leave price, deposit, and party obligations fuzzy—brokers insist on Contract F discipline.",
    {
      b: "Fee rates do not spike to forty percent from missing signatures alone.",
      c: "Ready resales use transfer pathways, not mandatory Oqood for every villa.",
      d: "Contract types do not retro-convert without new signing.",
    },
  ],
  [
    "Brokers summarising 'escrow before collections' for clients should say buyer money",
    {
      a: "Enters the approved escrow first for registered off-plan purchases before developer use per rules",
      b: "May go anywhere if the salesperson is charismatic",
      c: "Must sit in cash in the brokerage office safe",
      d: "Should bypass banks to speed bespoke interior upgrades for the sales team",
    },
    "Plain-language escrow education highlights segregated accounts and supervised release—not informal pools.",
    {
      b: "Charisma is not a statutory payment route.",
      c: "Broker office safes are not project escrow substitutes.",
      d: "Sales-team interiors are irrelevant to lawful buyer payment routing.",
    },
  ],
];

const raw75 = raw.slice(0, 75);
if (raw75.length !== 75) {
  throw new Error(`expected 75 raw items, got ${raw75.length}`);
}

const items = raw75.map((entry, i) => {
  const [prompt, texts, expl, dist] = entry;
  const idNum = i + 1;
  const wrong = Object.keys(dist);
  if (wrong.length !== 3) {
    throw new Error(`need 3 distractor notes ${idNum}`);
  }
  const sourceCorrect = ["a", "b", "c", "d"].find((k) => !wrong.includes(k));
  if (!sourceCorrect) throw new Error(`no source correct ${idNum}`);
  for (const k of wrong) {
    if (!dist[k] || dist[k].length < 20) {
      throw new Error(`thin dist ${idNum} ${k}`);
    }
  }
  if (expl.length < 60) throw new Error(`thin expl ${idNum}`);
  return mk(idNum, prompt, texts, expl, dist, sourceCorrect);
});

const outPath = path.join(dir, "chunk-contracts-offplan.json");
fs.writeFileSync(outPath, `${JSON.stringify(items, null, 2)}\n`);
console.log(`Wrote ${items.length} → ${outPath}`);