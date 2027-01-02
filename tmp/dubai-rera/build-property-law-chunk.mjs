#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const letters = ["a", "b", "c", "d"];

/** Balanced correct-key rotation: 19×a, 19×b, 19×c, 18×d */
function keyFor(i) {
  const idx = i - 1;
  const lane = idx % 4;
  const block = Math.floor(idx / 4);
  return letters[(lane + block) % 4];
}

const raw = [
  {
    prompt:
      "Under Dubai Law No. 7 of 2006 on Real Property Registration, which body is principally responsible for registering real property rights in Dubai?",
    opts: [
      "The Dubai Real Estate Institute (DREI)",
      "Dubai Courts' civil division only, before any land record is opened",
      "The Dubai Land Department (DLD)",
      "The developer's sales office for completed buildings only",
    ],
    ans: 2,
    expl:
      "Law No. 7 of 2006 centres real property registration in the Dubai Land Department, which maintains the official register and issues title documentation.",
    dist: [
      "DREI delivers accredited broker training; it does not run registration or substitute for DLD as the registration authority.",
      "Court orders may affect rights, but routine registration and title issuance for transfers are DLD functions under the registration law.",
      "Developers market units; legal effect against third parties generally requires DLD registration, not a sales-office record alone.",
    ],
  },
  {
    prompt:
      "A buyer asks why registration at DLD matters. Under the registration framework in Law No. 7 of 2006, the best teaching point is:",
    opts: [
      "Registration is optional if both parties signed a private memorandum",
      "Only lease contracts need DLD involvement; sales are self-effecting",
      "Registered real property rights are documented in the official register maintained by DLD",
      "Registration replaces the need for any contractual agreement between parties",
    ],
    ans: 2,
    expl:
      "The law establishes DLD's register as the institutional record of real property rights; brokers should explain that registration formalises and documents ownership interests.",
    dist: [
      "Private agreements may bind parties contractually, but the registration law emphasises official registration for documented real property rights in Dubai.",
      "Many disposition types, not only leases, fall within the registration system DLD administers.",
      "Contracts and registration work together; registration does not eliminate the underlying sale or gift agreement.",
    ],
  },
  {
    prompt:
      "After a lawful transfer is completed, the document that evidences registered ownership in Dubai is commonly referred to as the:",
    opts: [
      "Ejari tenancy attestation",
      "Trakheesi broker practice card",
      "Title deed (registered ownership certificate) issued through DLD",
      "Developer brochure reservation form",
    ],
    ans: 2,
    expl:
      "Following registration under Law No. 7 of 2006, DLD issues title documentation (title deed) reflecting the registered owner and property description.",
    dist: [
      "Ejari registers tenancy contracts; it is not the ownership title for purchased real property.",
      "The broker practice card authorises brokerage activity, not property ownership.",
      "A reservation or marketing form is not a substitute for registered title at DLD.",
    ],
  },
  {
    prompt:
      "In Dubai, absolute ownership of land and improvements with no fixed end date—subject to approved master planning—is best described as:",
    opts: [
      "Leasehold for a fixed term renewable only by landlord consent",
      "Usufruct limited to agricultural use outside urban zones",
      "Hotel apartment management contract without land interest",
      "Freehold ownership of the unit and designated share of common land",
    ],
    ans: 3,
    expl:
      "Freehold denotes full ownership interest in the property (and related common land share in developments) without the time limit characteristic of leasehold.",
    dist: [
      "Leasehold grants possession for a term; it is distinct from freehold ownership.",
      "Usufruct is a distinct real right; it is not the standard label for urban freehold apartments.",
      "Management contracts govern operations; they do not by themselves confer freehold title.",
    ],
  },
  {
    prompt:
      "A leasehold interest in Dubai typically means the owner holds rights for:",
    opts: [
      "A defined period under a registered lease/leasehold structure, not indefinite freehold",
      "Only the furniture inside the unit, never the unit itself",
      "Any period the tenant pays rent, without registration",
      "Automatic freehold conversion after two years of occupation",
    ],
    ans: 0,
    expl:
      "Leasehold is time-bound property rights (often long-term) distinct from indefinite freehold; brokers must not describe leasehold as permanent ownership.",
    dist: [
      "Leasehold covers the real property interest for the agreed term, not merely movable contents.",
      "Tenancy under Ejari is separate from leasehold ownership structures in designated developments.",
      "Occupation alone does not convert leasehold to freehold; legal form and registration govern.",
    ],
  },
  {
    prompt:
      "Law No. 8 of 2007 on Escrow Accounts for Real Estate Development mainly protects off-plan purchasers by requiring:",
    opts: [
      "Developers to place collected payments into approved escrow accounts for the project",
      "Purchasers to pay the developer's general corporate account directly for flexibility",
      "Escrow only after 100% construction completion and handover",
      "Brokers to hold purchaser funds in personal trust accounts",
    ],
    ans: 0,
    expl:
      "Law No. 8 of 2007 mandates escrow for off-plan sales so buyer payments are segregated and released per rules linked to project progress, not spent at large.",
    dist: [
      "Payments outside approved project escrow undermine the protective purpose of the escrow law.",
      "Escrow applies during off-plan sales collection, not only after completion.",
      "Licensed brokers must not commingle purchaser escrow-type funds in personal accounts.",
    ],
  },
  {
    prompt:
      "Before marketing an off-plan project subject to escrow rules, a developer generally must:",
    opts: [
      "Open and register an escrow account with an authorised bank as required under Law No. 8 of 2007",
      "Wait until the first buyer requests a bank letter",
      "Use any existing company payroll account labelled 'escrow'",
      "Deposit only the final 5% of each instalment into escrow",
    ],
    ans: 0,
    expl:
      "Escrow law requires a proper project escrow setup so instalments are lawfully received and accounted for from the start of regulated off-plan sales.",
    dist: [
      "Escrow setup is a precondition for compliant collection, not a reaction to a single buyer request.",
      "Escrow accounts must meet regulatory approval and registration standards, not an informal label.",
      "The law's scheme covers purchaser payments per its rules; partial informal deposits do not replace compliance.",
    ],
  },
  {
    prompt:
      "Law No. 13 of 2008 concerning the Interim Real Property Register is most closely associated with:",
    opts: [
      "Annual broker exam scheduling at DLD",
      "Registering sold off-plan units on an interim basis before final title on completion",
      "Setting Dubai Police good-conduct requirements for brokers",
      "Foreign freehold zone boundary surveying only",
    ],
    ans: 1,
    expl:
      "Law No. 13 of 2008 introduced the interim register (implemented through systems such as Oqood) to record off-plan dispositions before full registration on completion.",
    dist: [
      "Broker exams are a separate DLD e-service; they are not the interim register's purpose.",
      "Police certificates relate to licensing cards, not interim property registration.",
      "Freehold zone regulations are distinct from interim registration of off-plan sales.",
    ],
  },
  {
    prompt:
      "A purchaser signed an off-plan sale contract. The broker should explain that interim registration under Law No. 13 of 2008:",
    opts: [
      "Replaces the need for any escrow account under Law No. 8 of 2007",
      "Is the same document as the final title deed issued on project completion",
      "Documents the buyer's interest in the interim register until handover and final registration",
      "Applies only to secondary market resale of completed villas",
    ],
    ans: 2,
    expl:
      "Interim registration records the off-plan transaction in DLD's interim system, giving formal recognition pending completion and transfer to final title.",
    dist: [
      "Escrow and interim registration are complementary protections, not substitutes.",
      "Final title follows completion; interim registration is an earlier-stage record.",
      "Interim registration targets off-plan primary sales, not only completed secondary transfers.",
    ],
  },
  {
    prompt:
      "Jointly owned property (strata-style developments) in Dubai commonly involves:",
    opts: [
      "Each owner ignoring common areas because only internal walls matter",
      "Shared common parts, allocated shares, and service charges managed under jointly owned property rules",
      "Elimination of all owners' associations in every tower",
      "Registration only with the developer, never with DLD",
    ],
    ans: 1,
    expl:
      "Strata/jointly owned property frameworks allocate unit ownership plus shares in common areas, with service charges and governance obligations.",
    dist: [
      "Common areas and shared facilities are legally and economically material to owners.",
      "Many developments use owners' associations or similar governance; brokers should know Mollak-related charge themes.",
      "DLD registration remains central to ownership documentation even in jointly owned projects.",
    ],
  },
  {
    prompt:
      "DLD's Mollak system is primarily relevant to brokers when explaining:",
    opts: [
      "Scheduling the annual Real Estate Brokerage Exam only",
      "Service charges, jointly owned property accounts, and owners' financial obligations in developments",
      "Issuing foreign visitor visas for property tours",
      "Replacing Ejari for short hotel stays",
    ],
    ans: 1,
    expl:
      "Mollak supports transparency and payment of service charges in jointly owned properties—common client questions in strata towers and communities.",
    dist: [
      "Exam registration is unrelated to Mollak's service-charge and jointly owned property focus.",
      "Visa policy is outside Mollak's property-administration role.",
      "Ejari remains the tenancy registration framework; Mollak addresses owners' service charges.",
    ],
  },
  {
    prompt:
      "Non-GCC nationals may acquire freehold real property in Dubai only:",
    opts: [
      "In any neighbourhood without restriction if they hold a UAE residence visa",
      "Only in designated freehold areas per the applicable freehold ownership regulations",
      "Exclusively through leasehold inside Dubai regardless of area",
      "Only if they incorporate offshore and never register at DLD",
    ],
    ans: 1,
    expl:
      "Foreign freehold is area-limited: regulations identify freehold zones where non-GCC nationals may own; brokers must verify the project lies in an permitted area.",
    dist: [
      "Residence visa alone does not open every Dubai area to foreign freehold ownership.",
      "Leasehold may be available more broadly, but freehold for foreigners is zone-specific.",
      "Offshore structures still require lawful registration routes at DLD when acquiring Dubai property.",
    ],
  },
  {
    prompt:
      "Executive Council Decree No. 21 of 2013 on cancelled real estate projects emphasises that cancellation of a registered project should occur:",
    opts: [
      "By the developer alone whenever sales slow down",
      "By any broker who believes the escrow balance is low",
      "Through government decision processes defined in the decree, not unilateral developer cancellation",
      "Automatically when one purchaser files a police complaint",
    ],
    ans: 2,
    expl:
      "Decree 21 of 2013 frames project cancellation as a regulated government decision protecting investors from arbitrary developer termination of projects.",
    dist: [
      "Developers cannot unilaterally cancel registered projects outside the decree's official procedures.",
      "Brokers have no authority to cancel projects; regulatory and committee processes apply.",
      "Individual complaints do not by themselves trigger automatic decree cancellation.",
    ],
  },
  {
    prompt:
      "A client cites Law No. 7 of 2006. The broker's accurate summary is that it governs:",
    opts: [
      "Real property registration procedures and the role of Dubai Land Department",
      "Federal immigration quotas for property investors only",
      "Abu Dhabi offshore oil field licensing",
      "Hotel star classification by tourism authorities",
    ],
    ans: 0,
    expl:
      "Law No. 7 of 2006 is Dubai's cornerstone registration law assigning DLD to register real property and document rights.",
    dist: [
      "Immigration is separate from Dubai's real property registration statute.",
      "Oil licensing is unrelated to Dubai DLD registration law.",
      "Tourism hotel ratings are not the subject of Law No. 7 of 2006.",
    ],
  },
  {
    prompt:
      "Transfer of ownership of a completed Dubai property between seller and buyer is effectuated for registration purposes through:",
    opts: [
      "Verbal agreement witnessed by two friends",
      "WhatsApp confirmation of price only",
      "DLD's registration process resulting in updated title records",
      "Posting keys by courier without any authority involvement",
    ],
    ans: 2,
    expl:
      "Registered transfers flow through DLD with required documentation and fees; brokers coordinate but the legal record updates at DLD.",
    dist: [
      "Informal witnesses do not substitute for DLD registration of real property transfers.",
      "Messaging apps cannot replace the formal registration pathway.",
      "Key handover alone does not register ownership at DLD.",
    ],
  },
  {
    prompt:
      "Which pair correctly matches a Dubai law number with its primary theme?",
    opts: [
      "Law No. 26 of 2007 — off-plan escrow accounts",
      "Law No. 8 of 2007 — escrow accounts for real estate development",
      "Law No. 8 of 2007 — property registration in DLD",
      "Law No. 7 of 2006 — interim off-plan register only",
    ],
    ans: 1,
    expl:
      "Law No. 8 of 2007 is the Escrow Accounts Law for development projects; registration is Law No. 7 of 2006 and interim register Law No. 13 of 2008.",
    dist: [
      "Law No. 26 of 2007 concerns tenancy in Dubai, not developer escrow.",
      "Registration is Law No. 7 of 2006, not Law No. 8 of 2007.",
      "Interim off-plan registration is Law No. 13 of 2008, not Law No. 7 of 2006 alone.",
    ],
  },
  {
    prompt:
      "An off-plan buyer asks whether instalments may bypass escrow. The compliant broker answer references:",
    opts: [
      "Law No. 8 of 2007 requiring payments into the project's approved escrow account",
      "Brokers may suggest cash to the developer CEO for a discount",
      "Escrow is voluntary if the SPA is notarised abroad",
      "Only the final payment requires escrow",
    ],
    ans: 0,
    expl:
      "Regulated off-plan collections belong in escrow under Law No. 8 of 2007; bypassing escrow exposes the buyer and violates the legal framework.",
    dist: [
      "Cash outside escrow defeats statutory buyer protection and professional ethics.",
      "Foreign notarisation does not waive Dubai escrow requirements for applicable projects.",
      "Escrow rules apply to collections per the law, not solely to the last instalment.",
    ],
  },
  {
    prompt:
      "Oqood, in broker practice discussions, is best described as:",
    opts: [
      "DLD's interim/off-plan registration channel linked to Law No. 13 of 2008 themes",
      "A broker exam grading portal replacing Trakheesi",
      "Ejari's duplicate system for commercial leases only",
      "A mortgage bank stress-test calculator",
    ],
    ans: 0,
    expl:
      "Oqood implements interim registration of off-plan sales, aligning with Law No. 13 of 2008's interim real property register concept.",
    dist: [
      "Exam grading is unrelated to Oqood's property registration function.",
      "Ejari handles tenancy registration, not off-plan interim ownership records.",
      "Oqood is not a banking risk tool.",
    ],
  },
  {
    prompt:
      "Service charges in a jointly owned tower dispute should prompt a broker to mention:",
    opts: [
      "Owners' apportioned shares and Mollak-related payment mechanisms where applicable",
      "That service charges are illegal in all Dubai buildings",
      "That buyers never pay charges after the first year regardless of rules",
      "That only the developer may unilaterally set charges forever without disclosure",
    ],
    ans: 0,
    expl:
      "Jointly owned property law and practice allocate service costs among owners; Mollak is DLD's platform theme for administering such charges.",
    dist: [
      "Service charges fund common areas and are legitimate when properly governed.",
      "Ongoing obligations typically survive beyond year one per governing documents and regulations.",
      "Charges follow jointly owned property frameworks and disclosures, not silent developer fiat.",
    ],
  },
  {
    prompt:
      "A foreign investor targets Palm Jumeirah freehold. The broker must confirm:",
    opts: [
      "The unit lies in a designated foreign freehold area under applicable regulations",
      "Any Dubai plot is automatically freehold for tourists on a visit visa",
      "Freehold requires renouncing registration at DLD",
      "Foreigners may only buy through government auction never from developers",
    ],
    ans: 0,
    expl:
      "Even well-known projects must still qualify under freehold zone rules; brokers verify permitted ownership form and registration path.",
    dist: [
      "Visit visa status does not open unrestricted freehold across Dubai.",
      "Freehold still registers at DLD; registration is not waived.",
      "Private developer sales in permitted zones are common; auctions are not the sole route.",
    ],
  },
  {
    prompt:
      "Under Decree No. 21 of 2013 themes, investors in a stalled project should understand refunds and cancellation hinge on:",
    opts: [
      "Official cancellation/refund frameworks—not informal developer notices alone",
      "Immediate full cash from the selling broker's commission",
      "Automatic double purchase price from DLD within 48 hours always",
      "Private arbitration abroad that bypasses all Dubai records",
    ],
    ans: 0,
    expl:
      "Decree 21 of 2013 structures government-led cancellation and investor remedies; brokers should not promise outcomes outside those processes.",
    dist: [
      "Broker commission cannot satisfy statutory refund schemes for cancelled projects.",
      "Refund timing and amounts follow official procedures, not a fixed universal 48-hour rule.",
      "Dubai-registered projects remain tied to Dubai regulatory cancellation routes.",
    ],
  },
  {
    prompt:
      "Law No. 7 of 2006 aligns with which client-facing statement?",
    opts: [
      "'Title at DLD reflects who is registered as owner of the property.'",
      "'Ownership is proved only by a developer gift voucher.'",
      "'Registration is decorative and never affects third parties.'",
      "'Only UAE nationals may appear on any DLD register.'",
    ],
    ans: 0,
    expl:
      "Brokers teach that DLD's register and title deed evidence registered ownership, consistent with the registration law's purpose.",
    dist: [
      "Marketing vouchers are not registered title.",
      "Registration carries legal significance in Dubai's real property system.",
      "Foreigners may own in permitted areas; the register is not nationals-only.",
    ],
  },
  {
    prompt:
      "Escrow withdrawal for construction under Law No. 8 of 2007 is conceptually tied to:",
    opts: [
      "Verified project progress and regulatory controls on release—not arbitrary developer access",
      "Unlimited daily withdrawals by the sales team",
      "Withdrawal only after every unit is sold twice",
      "Personal use by development company directors without reporting",
    ],
    ans: 0,
    expl:
      "Escrow protects buyers by conditioning fund release on progress and compliance, reducing misappropriation risk during off-plan phases.",
    dist: [
      "Sales teams cannot freely drain escrow accounts.",
      "Withdrawals follow progress rules, not resale gimmicks.",
      "Diversion for personal use violates escrow's protective design.",
    ],
  },
  {
    prompt:
      "Which activity belongs at DLD rather than DREI in exam-style fact questions?",
    opts: [
      "Sitting the accredited institute training modules only",
      "Registering a property transfer and issuing updated title documentation",
      "Teaching pre-licence course slides exclusively",
      "Issuing broker training completion certificates only",
    ],
    ans: 1,
    expl:
      "DLD runs registration and the brokerage exam e-service; DREI is training—not the registration authority (per verified facts).",
    dist: [
      "Training is institute-delivered; it is separate from DLD registration functions.",
      "Institutes teach; they do not replace DLD on title issuance.",
      "Training certificates come from institutes; property title comes from DLD.",
    ],
  },
  {
    prompt:
      "A unit in a high-rise is sold with a specified share of common areas. This illustrates:",
    opts: [
      "Jointly owned property / strata concepts with allocated common-property shares",
      "Pure tenancy under Law No. 26 with no ownership element",
      "Federal maritime salvage rights",
      "Unregistered personal property only",
    ],
    ans: 0,
    expl:
      "Apartment sales routinely include proportional common-area interests—the core of jointly owned property regulation and service-charge allocation.",
    dist: [
      "Ownership sales differ from pure tenancy registrations under the tenancy law.",
      "Maritime law is unrelated to tower unit sales.",
      "The interest is real property requiring registration, not movables only.",
    ],
  },
  {
    prompt:
      "Law No. 13 of 2008 helps off-plan buyers because interim registration:",
    opts: [
      "Creates an official interim record of their purchase pending completion",
      "Eliminates the sales contract entirely",
      "Guarantees rental yield at 12% from DLD",
      "Transfers final title before the building exists legally",
    ],
    ans: 0,
    expl:
      "Interim registration documents the transaction in DLD's interim system, bridging sale and eventual final title on handover.",
    dist: [
      "The SPA remains the private law contract; interim registration supplements it.",
      "DLD does not guarantee investment returns in the interim register law.",
      "Final title generally follows lawful completion and registration steps.",
    ],
  },
  {
    prompt:
      "When comparing freehold and leasehold for a foreign client, a broker should stress:",
    opts: [
      "Freehold (where permitted) is indefinite ownership; leasehold is time-limited rights",
      "They are identical in duration and transferability in every case",
      "Leasehold always converts to freehold at handover automatically",
      "Freehold never requires DLD registration",
    ],
    ans: 0,
    expl:
      "The duration and legal character differ; foreign freehold is also zone-limited, while leasehold is inherently term-based.",
    dist: [
      "They differ in duration, renewal, and regulatory treatment.",
      "Conversion requires lawful legal steps, not automatic handover alone.",
      "Freehold still registers at DLD like other real property interests.",
    ],
  },
  {
    prompt:
      "A developer markets off-plan without an escrow account. The broker's professional read under Law No. 8 of 2007 is:",
    opts: [
      "This is a red flag; regulated off-plan sales require compliant escrow",
      "Escrow is optional for branded luxury projects",
      "Only GCC buyers need escrow protection",
      "Brokers should encourage faster direct transfers to speed sales",
    ],
    ans: 0,
    expl:
      "Escrow is a statutory safeguard for off-plan purchasers; marketing without escrow undermines Law No. 8 of 2007 compliance.",
    dist: [
      "Luxury branding does not waive escrow obligations for applicable regulated sales.",
      "Escrow protects purchasers regardless of nationality.",
      "Direct transfers increase buyer risk and broker liability.",
    ],
  },
  {
    prompt:
      "Registration in the Interim Real Property Register typically occurs:",
    opts: [
      "After lawful off-plan sale documentation and DLD procedures for interim entry",
      "Before any contract exists between parties",
      "Only when the buyer leaves the UAE permanently",
      "Only for agricultural land outside Dubai city limits exclusively",
    ],
    ans: 0,
    expl:
      "Interim registration follows a valid off-plan disposition and compliance with DLD interim registration requirements under Law No. 13 of 2008.",
    dist: [
      "A contract underpins registration; interim entry is not preconditionless.",
      "Buyer departure is irrelevant to interim registration eligibility.",
      "Urban off-plan towers, not only distant agriculture, use interim registration themes.",
    ],
  },
  {
    prompt:
      "Title deed data at DLD usually includes:",
    opts: [
      "Registered owner identity, property description, and registration identifiers",
      "Broker's personal social media handle as legal owner",
      "Only the tenant's Ejari number with no owner shown",
      "A promise of exam pass marks for brokers",
    ],
    ans: 0,
    expl:
      "Title deeds reflect registered ownership details maintained by DLD under the registration law framework.",
    dist: [
      "Brokers are not listed as owners unless they legitimately purchased the property.",
      "Ejari records tenancy; title deeds evidence ownership registration.",
      "Exam outcomes are unrelated to title deed content.",
    ],
  },
  {
    prompt:
      "The regulation on freehold ownership areas for foreigners primarily answers which buyer question?",
    opts: [
      "'In which Dubai areas may I lawfully hold freehold as a non-GCC national?'",
      "'What is the broker exam innovation fee amount?'",
      "'How do I register a tenancy on Ejari?'",
      "'Which training institute runs the DLD exam?'",
    ],
    ans: 0,
    expl:
      "Freehold zone regulations delimit geographic eligibility for foreign freehold—a frequent due-diligence step in brokerage.",
    dist: [
      "Exam fees appear on DLD e-services, not in freehold zone geography rules.",
      "Ejari is tenancy registration, separate from foreign freehold zoning.",
      "Institutes train; DLD runs exam registration per verified pathway facts.",
    ],
  },
  {
    prompt:
      "Mollak transparency themes help owners and brokers discuss:",
    opts: [
      "Whether service charge invoices match jointly owned property obligations",
      "Replacing Law No. 7 of 2006 entirely",
      "Bypassing escrow for off-plan entirely",
      "Cancelling projects without government involvement",
    ],
    ans: 0,
    expl:
      "Mollak focuses on service-charge administration in jointly owned developments—practical for resale and investor clients.",
    dist: [
      "Mollak does not repeal registration law; it administers charge-related data.",
      "Escrow remains under Law No. 8 of 2007 for development sales.",
      "Cancellation follows Decree 21 of 2013 government processes.",
    ],
  },
  {
    prompt:
      "A seller's broker facilitates completion. Final ownership evidence for the buyer is:",
    opts: [
      "Updated title deed / registration showing the buyer as registered owner",
      "A congratulatory email from the listing agent only",
      "Trakheesi card copy of the broker",
      "Unsigned draft SPA from three years earlier",
    ],
    ans: 0,
    expl:
      "Completion culminates in DLD registration updating title to the buyer—core Law No. 7 of 2006 practice.",
    dist: [
      "Emails are not registered title.",
      "Broker cards licence mediation activity, not property ownership.",
      "Old unsigned drafts do not prove current registered ownership.",
    ],
  },
  {
    prompt:
      "Law No. 8 of 2007 and Law No. 13 of 2008 together support off-plan buyers by combining:",
    opts: [
      "Escrow payment protection plus interim registration of the purchased unit",
      "Tenancy rent caps plus Ejari renewal only",
      "Broker exam exemptions plus police certificates",
      "Free visa issuance plus passport stamping at DLD",
    ],
    ans: 0,
    expl:
      "Escrow secures funds; interim registration records the buyer's interest—paired statutory themes in off-plan practice.",
    dist: [
      "Tenancy law themes differ from off-plan escrow/interim registration.",
      "Licensing exemptions are unrelated to purchaser statutory protections.",
      "Immigration services are not delivered through these property laws.",
    ],
  },
  {
    prompt:
      "Decree No. 21 of 2013 is most relevant when a project is:",
    opts: [
      "Proposed for official cancellation and investor refund processes",
      "Renovating lobby paint without sales impact",
      "Holding a broker open-house for completed units",
      "Registering a standard secondary transfer of a finished apartment",
    ],
    ans: 0,
    expl:
      "The decree addresses cancelled real estate projects and structured remedies—not routine completed resales or cosmetic works.",
    dist: [
      "Cosmetic renovation does not invoke project cancellation decree frameworks.",
      "Open houses for completed stock are ordinary marketing.",
      "Secondary transfers use standard DLD registration, not cancellation decree mechanics.",
    ],
  },
  {
    prompt:
      "A buyer confuses DLD with DREI. The broker clarifies DLD's role includes:",
    opts: [
      "Property registration and regulatory functions including RERA oversight themes",
      "Delivering all broker classroom hours as the only training provider",
      "Issuing UAE federal passports",
      "Operating offshore hedge funds for developers",
    ],
    ans: 0,
    expl:
      "DLD is the land department registering property and regulating real estate activity; accredited institutes (not 'DREI runs the exam') handle training.",
    dist: [
      "Multiple accredited institutes deliver training; DLD is not the sole classroom provider.",
      "Passports are federal immigration, not DLD.",
      "DLD is not a hedge fund operator.",
    ],
  },
  {
    prompt:
      "Freehold in a designated zone still requires the broker to explain:",
    opts: [
      "DLD registration and title documentation for the acquired interest",
      "That no government register exists for foreigners",
      "That SPA alone is sufficient forever without registration",
      "That leasehold and freehold mean the same in Dubai Marina",
    ],
    ans: 0,
    expl:
      "Permitted freehold still flows through registration at DLD; zoning permission does not remove registration duties.",
    dist: [
      "DLD maintains registers for lawful foreign ownership in permitted areas.",
      "Contracts must be complemented by registration for full statutory effect.",
      "Marina permits foreign freehold in principle, but terms still differ from leasehold.",
    ],
  },
  {
    prompt:
      "Interim registration under Law No. 13 of 2008 is NOT a substitute for:",
    opts: [
      "Compliant escrow handling of purchaser money under Law No. 8 of 2007 where applicable",
      "Having any contractual sale terms at all",
      "Final registration/title steps after completion when required",
      "Both escrow compliance (where required) and eventual completion registration",
    ],
    ans: 3,
    expl:
      "Interim registration documents the sale but does not replace escrow rules or final title registration on handover.",
    dist: [
      "Interim record does not waive escrow when the escrow law applies to the project.",
      "Contracts remain foundational; interim registration builds atop them.",
      "Interim is a stage, not the final title outcome after completion.",
    ],
  },
  {
    prompt:
      "In strata buildings, common areas such as pools and lobbies are generally:",
    opts: [
      "Owned collectively by unit owners per their shares, not by one random tenant",
      "Owned exclusively by the last buyer who used them",
      "Outside any legal framework so brokers may ignore them",
      "Automatically government land with no owner duties",
    ],
    ans: 0,
    expl:
      "Jointly owned property concepts assign shared ownership of common parts with service-charge funding obligations.",
    dist: [
      "Usage does not transfer exclusive ownership of common facilities.",
      "Jointly owned property rules govern common parts explicitly.",
      "Owners—not absent government—bear defined duties via shares and charges.",
    ],
  },
  {
    prompt:
      "Which statement about escrow accounts is accurate for brokerage teaching?",
    opts: [
      "They segregate off-plan buyer funds per Law No. 8 of 2007 for the specific project",
      "They are generic savings accounts for broker commissions",
      "They exist only for completed building resales between individuals",
      "They allow developers to lend escrow money to unrelated companies freely",
    ],
    ans: 0,
    expl:
      "Project escrow accounts ring-fence purchaser payments under the 2007 escrow law during development sales.",
    dist: [
      "Commission accounts are separate commercial banking, not statutory project escrow.",
      "Escrow targets development-phase collections, not only secondary resales.",
      "Related-party lending contradicts escrow's buyer-protection purpose.",
    ],
  },
  {
    prompt:
      "Law No. 7 of 2006 is often paired in syllabi with which operational outcome?",
    opts: [
      "A DLD register entry and title deed reflecting lawful ownership",
      "Automatic broker licence without exam",
      "Elimination of RERA",
      "Mandatory offshore ownership only",
    ],
    ans: 0,
    expl:
      "The law's practical outcome for clients is registered ownership evidence via DLD.",
    dist: [
      "Broker licensing still requires exam/card pathways per DLD rules.",
      "RERA remains DLD's regulatory arm for real estate.",
      "Onshore registration routes exist; offshore is not mandatory for all buyers.",
    ],
  },
  {
    prompt:
      "A purchaser inspects a title deed. The broker explains it is issued:",
    opts: [
      "By DLD after successful registration of the ownership transfer or creation of rights",
      "By the tenant under Ejari for ownership claims",
      "By DREI after passing a mock exam",
      "By the hotel operator for residence proof only",
    ],
    ans: 0,
    expl:
      "Title deeds flow from DLD's registration authority under Law No. 7 of 2006, not from training or tenancy systems.",
    dist: [
      "Ejari evidences lease registration, not freehold/leasehold title ownership.",
      "Training institutes do not issue property title.",
      "Hotels do not issue DLD title deeds.",
    ],
  },
  {
    prompt:
      "Foreign freehold regulations exist primarily to:",
    opts: [
      "Define where non-GCC nationals may own freehold real property in Dubai",
      "Set the broker practice card fee at AED 500",
      "Replace Law No. 13 of 2008",
      "Administer criminal penalties for traffic offences",
    ],
    ans: 0,
    expl:
      "Zone regulations answer geographic eligibility for foreign freehold—a distinct theme from licensing fees or interim registration.",
    dist: [
      "Card fees are on the Trakheesi e-service, not the freehold zone regulation itself.",
      "Interim registration law remains; zoning does not replace it.",
      "Traffic penalties are unrelated to property ownership zones.",
    ],
  },
  {
    prompt:
      "Government-only cancellation framing in Decree No. 21 of 2013 means brokers should NOT tell investors:",
    opts: [
      "'The developer may secretly cancel the project tomorrow without any official process.'",
      "'Cancellation may follow official committee/government decision routes under the decree.'",
      "'Investors should monitor DLD/RERA communications on distressed projects.'",
      "'Legal advice may be needed when a project is formally cancelled.'",
    ],
    ans: 0,
    expl:
      "Decree 21 of 2013 rejects unilateral developer cancellation narratives; official processes govern.",
    dist: [
      "This accurately reflects regulated cancellation channels—brokers may cite them at teaching level.",
      "Monitoring official communications is prudent due diligence.",
      "Formal cancellation may trigger complex remedies requiring legal counsel.",
    ],
  },
  {
    prompt:
      "Law No. 13 of 2008 is incorrectly described as:",
    opts: [
      "A law creating interim registration for off-plan dispositions",
      "A law that only governs broker haircut standards",
      "A law implemented in part through Oqood-style interim registration",
      "A law bridging off-plan sale and eventual final title",
    ],
    ans: 1,
    expl:
      "Law No. 13 of 2008 concerns interim real property registration, not personal appearance standards for brokers.",
    dist: [
      "This is a correct description, not the incorrect one asked for.",
      "Oqood aligns with interim registration themes—correct characterisation.",
      "Bridging off-plan to final title is the law's purpose—correct.",
    ],
  },
  {
    prompt:
      "When a client asks about 'registering at DLD,' the broker includes:",
    opts: [
      "Recording the real property transaction in the official register with required documents and fees",
      "Only registering the broker on social media",
      "Skipping registration if the buyer is a friend",
      "Registering exclusively with the developer CRM",
    ],
    ans: 0,
    expl:
      "Client advice on registration means DLD's lawful registration pathway for the specific transaction type.",
    dist: [
      "Social media is not a substitute for DLD real property registration.",
      "Friendship does not waive registration requirements.",
      "Developer CRM records do not replace DLD's register.",
    ],
  },
  {
    prompt:
      "Escrow bank accounts for projects are conceptually approved/linked through frameworks under:",
    opts: [
      "Law No. 8 of 2007 and DLD/RERA oversight themes",
      "Law No. 26 of 2007 tenancy rent index only",
      "Federal aviation law",
      "Brokers' personal IOU notes",
    ],
    ans: 0,
    expl:
      "Escrow accounts are established under the 2007 escrow law with regulatory supervision connected to DLD/RERA functions.",
    dist: [
      "Tenancy rent rules do not establish developer escrow accounts.",
      "Aviation law is unrelated.",
      "Informal IOUs lack statutory escrow protection.",
    ],
  },
  {
    prompt:
      "Jointly owned property disputes over elevators and parking allocation illustrate:",
    opts: [
      "Shared common elements governed by jointly owned property rules and service charges",
      "Pure Ejari tenancy with no ownership dimension",
      "Maritime lien priorities",
      "Copyright in architectural drawings only",
    ],
    ans: 0,
    expl:
      "Parking and lifts are classic common-area issues in strata regimes with charge allocation and governance implications.",
    dist: [
      "Ejari addresses lease relationships, not internal common-area ownership shares.",
      "Maritime liens do not govern tower parking slots.",
      "Copyright is separate from ownership of common parts.",
    ],
  },
  {
    prompt:
      "A leasehold buyer in a designated development holds:",
    opts: [
      "A time-limited real property interest subject to the lease/leasehold terms and registration",
      "Identical indefinite freehold in all Dubai zones regardless of contract",
      "No interest registrable at DLD in any circumstance",
      "Only a broker card entitlement",
    ],
    ans: 0,
    expl:
      "Leasehold is registrable time-bound real property rights distinct from indefinite freehold where both are lawfully available.",
    dist: [
      "Leasehold differs from unrestricted indefinite freehold.",
      "Leasehold interests can be reflected in DLD registration systems when applicable.",
      "Broker cards grant professional licence, not property title.",
    ],
  },
  {
    prompt:
      "Mollak is incorrectly explained to a client as:",
    opts: [
      "A DLD-related platform theme for service charges in jointly owned property",
      "A system that deletes title deeds at DLD",
      "A tool context for owners' service-charge obligations",
      "A transparency theme brokers mention for strata towers",
    ],
    ans: 1,
    expl:
      "Mollak does not remove title deeds; it supports service-charge administration in jointly owned developments.",
    dist: [
      "This is a correct use of Mollak, not the incorrect explanation sought.",
      "Service-charge context is accurate for Mollak discussions.",
      "Brokers appropriately reference Mollak for strata charge transparency.",
    ],
  },
  {
    prompt:
      "Law No. 7 of 2006 emphasises documentation of real rights through:",
    opts: [
      "DLD's registration system and issued title evidence",
      "Private ledger kept only by the broker",
      "Unsigned verbal tradition",
      "Travel stamp in passport",
    ],
    ans: 0,
    expl:
      "The registration law institutionalises proof of real property rights via DLD records.",
    dist: [
      "Broker ledgers are not the official register.",
      "Verbal deals lack registered title without formalisation.",
      "Passport stamps do not register Dubai real property.",
    ],
  },
  {
    prompt:
      "An investor hears a project was 'cancelled by decree.' The broker ties this concept to:",
    opts: [
      "Executive Council Decree No. 21 of 2013 cancelled-project framework",
      "Law No. 7 of 2006 broker exam fee table",
      "Ejari renewal late fees",
      "Trakheesi card colour options",
    ],
    ans: 0,
    expl:
      "Formal project cancellation routes are associated with Decree 21 of 2013—not licensing fee schedules.",
    dist: [
      "Exam fees concern broker licensing, not project cancellation.",
      "Ejari late fees relate to tenancy registration.",
      "Card design options are unrelated to cancellation law.",
    ],
  },
  {
    prompt:
      "Off-plan advertising must align with escrow reality because Law No. 8 of 2007 aims to:",
    opts: [
      "Prevent diversion of buyer instalments before lawful progress-based release",
      "Eliminate all construction in Dubai",
      "Ban foreign buyers entirely",
      "Remove DLD from all transactions",
    ],
    ans: 0,
    expl:
      "Escrow prevents developers from using purchaser funds without controls tied to project advancement.",
    dist: [
      "The law regulates funds, not a ban on construction.",
      "Foreign buyers participate where lawfully permitted.",
      "DLD/RERA retain central roles alongside escrow.",
    ],
  },
  {
    prompt:
      "Which document would a broker cite for interim off-plan registration law number?",
    opts: [
      "Law No. 13 of 2008",
      "Law No. 7 of 2006 only, labelled as interim escrow",
      "Law No. 8 of 2007 only, labelled as interim register",
      "Law No. 26 of 2007 as property title deed law",
    ],
    ans: 0,
    expl:
      "Law No. 13 of 2008 is the Interim Real Property Register law; 7/2006 is registration, 8/2007 is escrow.",
    dist: [
      "Law No. 7 of 2006 is registration, not labelled as interim escrow.",
      "Law No. 8 of 2007 is escrow accounts, not the interim register statute.",
      "Law No. 26 of 2007 governs tenancy relationships in Dubai.",
    ],
  },
  {
    prompt:
      "Title deed review before listing should confirm:",
    opts: [
      "Registered owner matches seller and property details match the unit being marketed",
      "Only the broker's exam score appears on the deed",
      "Tenant Ejari overrides ownership without checks",
      "Developer brochure overrides DLD records",
    ],
    ans: 0,
    expl:
      "Listing integrity requires matching DLD title to the seller and correct property identifiers under registration law themes.",
    dist: [
      "Exam scores are not recorded on title deeds.",
      "Ejari does not override registered ownership for sale listings.",
      "Marketing brochures cannot supersede DLD register facts.",
    ],
  },
  {
    prompt:
      "Service charge non-payment in a jointly owned tower may affect resale because:",
    opts: [
      "Outstanding jointly owned property charges can cloud title transfer and buyer due diligence",
      "Charges never matter once a unit is painted",
      "DLD forbids all resales in strata buildings",
      "Mollak eliminates all owner debts automatically",
    ],
    ans: 0,
    expl:
      "Buyers and DLD transfer processes consider charge arrears in jointly owned property—brokers should flag Mollak/service-charge status.",
    dist: [
      "Cosmetic condition does not erase legal charge obligations.",
      "Resales remain lawful with proper clearance and registration.",
      "Mollak records and facilitates charges; it does not magically erase debts.",
    ],
  },
  {
    prompt:
      "Freehold zone rules interact with brokerage because:",
    opts: [
      "Marketing foreign ownership must be limited to properties in permitted areas",
      "Brokers may promise freehold in non-designated zones to close deals",
      "Zones are optional suggestions ignored by DLD",
      "Only oral promises matter, not geography",
    ],
    ans: 0,
    expl:
      "Mis-stating foreign freehold eligibility in a non-permitted area is a serious compliance and ethics issue.",
    dist: [
      "Promising unlawful freehold is misconduct and may void client trust.",
      "DLD enforces ownership rules; zones are legally meaningful.",
      "Geography and registration form are essential, not oral promises alone.",
    ],
  },
  {
    prompt:
      "Law No. 8 of 2007 is best introduced to first-time off-plan buyers as:",
    opts: [
      "'Your payments go to a protected project escrow account, not the developer's pocket at large.'",
      "'All money must be cash in an envelope to the broker.'",
      "'Escrow is a marketing word with no legal meaning.'",
      "'Only resale buyers use escrow; off-plan never does.'",
    ],
    ans: 0,
    expl:
      "Plain-language escrow teaching reflects statutory segregation of instalments for off-plan purchases.",
    dist: [
      "Cash to brokers violates escrow and professional standards.",
      "Escrow has defined legal force under Law No. 8 of 2007.",
      "Off-plan is precisely where escrow commonly applies.",
    ],
  },
  {
    prompt:
      "Under registration law themes, a gift (hiba) of real property between eligible parties still typically requires:",
    opts: [
      "DLD registration to reflect the new owner on title",
      "Only a handshake with no authority involvement ever",
      "Broker exam retake within 24 hours",
      "Cancellation under Decree 21 of 2013 automatically",
    ],
    ans: 0,
    expl:
      "Law No. 7 of 2006 registration principles apply to lawful transfers including gifts—not only paid sales.",
    dist: [
      "Handshakes do not update the official register.",
      "Gifts do not require broker exam retakes.",
      "Decree 21 addresses project cancellation, not routine gifts.",
    ],
  },
  {
    prompt:
      "Interim register (Law No. 13 of 2008) entries are often checked by buyers' banks because:",
    opts: [
      "They evidence the purchaser's registered interim interest before final title",
      "They replace income verification entirely",
      "They guarantee loan approval without underwriting",
      "They serve only as tourism brochures",
    ],
    ans: 0,
    expl:
      "Lenders review interim registration as part of collateral due diligence on off-plan financing.",
    dist: [
      "Banks still verify income; interim registration is one property-law document.",
      "Registration does not guarantee credit approval.",
      "Oqood/interim records are legal property registration data, not tourism marketing.",
    ],
  },
  {
    prompt:
      "Decree No. 21 of 2013 protects purchasers relative to developers by:",
    opts: [
      "Channeling project cancellation through official decision-making rather than developer whim",
      "Allowing developers to keep all escrow if they send an email",
      "Banning all off-plan sales permanently",
      "Removing interim registration permanently",
    ],
    ans: 0,
    expl:
      "Structured government cancellation limits arbitrary project termination and frames investor remedies.",
    dist: [
      "Escrow refunds follow legal processes, not a unilateral developer email.",
      "Off-plan remains lawful under escrow and interim registration frameworks.",
      "Interim registration continues as a separate statutory tool.",
    ],
  },
  {
    prompt:
      "RERA's relationship to property registration themes is commonly explained as:",
    opts: [
      "RERA regulates real estate under DLD, including development/escrow oversight connected to property law",
      "RERA replaces Dubai Courts entirely for all criminal trials",
      "RERA is identical to DREI training with no regulatory role",
      "RERA only issues parking fines",
    ],
    ans: 0,
    expl:
      "Verified facts: RERA is DLD's regulatory arm; escrow and brokerage rules intersect with registration practice.",
    dist: [
      "Criminal trials remain in criminal justice institutions.",
      "DREI trains; RERA regulates—distinct functions.",
      "Parking fines are municipal enforcement, not RERA's core mandate.",
    ],
  },
  {
    prompt:
      "A completed villa resale's closing checklist prominently includes:",
    opts: [
      "DLD transfer registration and new title deed for the buyer",
      "Only updating the broker's Instagram story",
      "Destroying the seller's title deed without registration",
      "Skipping NOC themes entirely in every case without review",
    ],
    ans: 0,
    expl:
      "Secondary market completion still centres on DLD registration updating ownership records.",
    dist: [
      "Social posts do not transfer title.",
      "Valid registration requires formal transfer, not destruction of evidence.",
      "Developers or master communities may require NOCs; brokers verify requirements.",
    ],
  },
  {
    prompt:
      "Law No. 7 of 2006 versus Law No. 26 of 2007: the broker distinguishes them as:",
    opts: [
      "Property registration law vs tenancy law—ownership transfer vs lease relationship",
      "Both are identical escrow statutes",
      "Both govern only broker haircuts",
      "Neither has any role in brokerage education",
    ],
    ans: 0,
    expl:
      "Syllabus separates ownership registration (7/2006) from tenancy (26/2007); brokers must not conflate them.",
    dist: [
      "Escrow is Law No. 8 of 2007, not these two laws interchangeably.",
      "Neither law concerns personal grooming standards.",
      "Both are core broker exam syllabus themes per verified facts.",
    ],
  },
  {
    prompt:
      "In off-plan sales, pointing buyers to the escrow account name matching the project helps verify:",
    opts: [
      "Payments align with Law No. 8 of 2007 project-specific escrow",
      "Payments may go to any personal account if rushed",
      "Escrow accounts are always shared citywide for all developers",
      "Brokers should never mention account details",
    ],
    ans: 0,
    expl:
      "Project-specific escrow verification is basic buyer protection under the escrow law.",
    dist: [
      "Personal accounts lack escrow safeguards.",
      "Each regulated project has its own escrow arrangement, not one city pool.",
      "Brokers should facilitate lawful payment instructions transparently.",
    ],
  },
  {
    prompt:
      "Strata unit 'share' language in a SPA typically refers to:",
    opts: [
      "Proportionate interest in common property alongside the unit ownership",
      "Share of broker commission only",
      "Share of UAE GDP statistics",
      "Share of exam questions on the DLD test",
    ],
    ans: 0,
    expl:
      "Jointly owned property documents allocate fractional common-area interests tied to the unit.",
    dist: [
      "Commission shares are contractual brokerage terms, not land law shares.",
      "GDP shares are macroeconomic, not property rights.",
      "Exam content splits are unrelated to SPA common-property fractions.",
    ],
  },
  {
    prompt:
      "A broker marketing leasehold must clarify registration because:",
    opts: [
      "Leasehold rights may be registrable at DLD for the term granted, distinct from Ejari tenancy",
      "Leasehold never appears on any government system",
      "Leasehold equals UAE citizenship",
      "Leasehold removes all service charges automatically",
    ],
    ans: 0,
    expl:
      "Long leasehold interests can be registered property rights; short tenancies often use Ejari—brokers must explain the difference.",
    dist: [
      "Registrable leasehold can be recorded; the statement 'never' is false.",
      "Leasehold is property law, not immigration status.",
      "Service charges may still apply in jointly owned leasehold developments.",
    ],
  },
  {
    prompt:
      "Executive Council Decree No. 21 of 2013 is syllabus-linked to:",
    opts: [
      "Cancelled real estate projects and structured cancellation/refund themes",
      "Broker innovation fee AED 10",
      "Square-metre to square-foot maths only",
      "Form A listing authority exclusively",
    ],
    ans: 0,
    expl:
      "Practice guides include project cancellation topics tied to Decree 21 of 2013—not fee tables or maths alone.",
    dist: [
      "Innovation fees appear on exam e-services, not the cancellation decree.",
      "Area conversion is maths syllabus, not cancellation decree substance.",
      "Form A is brokerage contract form theme, separate from cancellation decree.",
    ],
  },
  {
    prompt:
      "Which is the strongest reason a foreign buyer checks freehold zone lists?",
    opts: [
      "To confirm the specific community allows non-GCC freehold ownership",
      "To learn broker exam exemptions for retirees only",
      "To register Ejari for a 12-month lease automatically",
      "To avoid all DLD fees forever",
    ],
    ans: 0,
    expl:
      "Zone lists answer whether foreign freehold is legally available for that asset.",
    dist: [
      "Exam exemptions are on the practice card page, not zone maps.",
      "Ejari registration is separate from foreign freehold eligibility.",
      "DLD charges may still apply on registration; zones do not abolish fees.",
    ],
  },
  {
    prompt:
      "Law No. 13 of 2008 supports market confidence because interim registration:",
    opts: [
      "Makes off-plan purchases visible on DLD's interim records before completion",
      "Hides all sales from any authority",
      "Removes escrow requirements automatically",
      "Transfers property to the broker as owner of record",
    ],
    ans: 0,
    expl:
      "Visibility on interim register reduces opaque off-plan sales and supports buyer and lender due diligence.",
    dist: [
      "The law increases transparency, not concealment.",
      "Escrow under Law No. 8 of 2007 remains applicable.",
      "Brokers are not registered as owners unless they purchase lawfully.",
    ],
  },
  {
    prompt:
      "When explaining title deed versus interim registration certificate, the broker says:",
    opts: [
      "Interim shows off-plan interest; final title deed follows completion registration",
      "They are always identical on day one of marketing",
      "Interim replaces title forever without handover",
      "Title deed applies only to brokers, not owners",
    ],
    ans: 0,
    expl:
      "Teaching distinguishes interim (Law No. 13 of 2008) from final title under completion registration (Law No. 7 of 2006 themes).",
    dist: [
      "They differ by transaction stage; they are not identical at marketing launch.",
      "Final title typically follows handover/completion processes.",
      "Title deeds evidence owner rights for purchasers, not broker licensing.",
    ],
  },
  {
    prompt:
      "Mollak and jointly owned property teaching for investors emphasises:",
    opts: [
      "Budgeting for ongoing service charges tied to common areas",
      "Ignoring elevators because they are free forever",
      "Assuming Dubai has no common-area law",
      "Paying charges only in cash to random individuals with no records",
    ],
    ans: 0,
    expl:
      "Service charges are material opex in strata assets; Mollak themes support tracking and payment integrity.",
    dist: [
      "Maintaining lifts costs money funded by charges.",
      "Jointly owned property rules expressly cover common parts.",
      "Recorded payment channels matter; random cash lacks accountability.",
    ],
  },
  {
    prompt:
      "A developer claims escrow is 'not needed for phase two.' Under Law No. 8 of 2007 teaching, the broker should:",
    opts: [
      "Verify regulatory requirements; regulated off-plan phases still need compliant escrow where applicable",
      "Accept verbal assurance without documents",
      "Tell buyers to wire to offshore shell companies",
      "Assume phase labels waive federal UAE civil code entirely",
    ],
    ans: 0,
    expl:
      "Escrow obligations attach to regulated development sales; phase marketing does not automatically waive escrow law.",
    dist: [
      "Verbal claims require documentary escrow confirmation.",
      "Offshore shells evade statutory buyer protections.",
      "Dubai property laws still apply; phases do not erase escrow framework.",
    ],
  },
  {
    prompt:
      "Registration at DLD after Law No. 7 of 2006 principles helps third parties by:",
    opts: [
      "Providing public register certainty on who holds registered real property rights",
      "Keeping ownership entirely secret with no searchable record",
      "Eliminating all mortgages globally",
      "Replacing UAE federal law with broker guidelines",
    ],
    ans: 0,
    expl:
      "Registration systems create transparency and priority themes for dealings with registered rights.",
    dist: [
      "DLD register is the official record, not a secret ledger.",
      "Mortgages may still register as encumbrances where applicable.",
      "Broker guidelines cannot replace statute.",
    ],
  },
  {
    prompt:
      "Freehold versus leasehold marketing copy must avoid:",
    opts: [
      "Calling a 99-year leasehold 'permanent freehold' to attract foreign buyers",
      "Disclosing the ownership form accurately and zone eligibility",
      "Explaining registration steps at DLD",
      "Mentioning service charges in strata projects",
    ],
    ans: 0,
    expl:
      "Mislabeling leasehold as freehold is deceptive and conflicts with property law literacy exam themes.",
    dist: [
      "Accurate disclosure is required professional conduct.",
      "Registration explanation is appropriate client education.",
      "Service charge disclosure is prudent in jointly owned property.",
    ],
  },
];

if (raw.length !== 75) {
  console.error(`expected 75 raw items, got ${raw.length}`);
  process.exit(1);
}

const items = raw.map((q, i) => {
  const n = String(i + 1).padStart(3, "0");
  const id = `dubai-rera-broker-readiness-check-property-law-${n}`;
  const correctLetter = keyFor(i + 1);
  const correctIdx = letters.indexOf(correctLetter);
  const texts = [...q.opts];
  const correctText = texts[q.ans];
  texts.splice(q.ans, 1);
  const wrongOrdered = texts;
  const options = letters.map((lid, oi) => ({
    id: lid,
    text: oi === correctIdx ? correctText : wrongOrdered[oi > correctIdx ? oi - 1 : oi],
  }));
  const distByOrigIdx = {};
  let di = 0;
  for (let j = 0; j < 4; j++) {
    if (j === q.ans) continue;
    distByOrigIdx[j] = q.dist[di++];
  }
  const dist = {};
  for (const lid of letters) {
    if (lid === correctLetter) continue;
    const text = options.find((o) => o.id === lid).text;
    const origIdx = q.opts.indexOf(text);
    dist[lid] = distByOrigIdx[origIdx] ?? q.dist[0];
  }
  return {
    id,
    topicId: "property-law",
    prompt: q.prompt,
    options,
    correctOptionId: correctLetter,
    explanation: q.expl,
    distractorExplanations: dist,
  };
});

const outPath = path.join(dir, "chunk-property-law.json");
fs.writeFileSync(outPath, `${JSON.stringify(items, null, 2)}\n`);
console.log(`Wrote ${items.length} → ${outPath}`);