#!/usr/bin/env node
/** Assign Source: line from question content; return null if unsupported. */
const GUIDE = "DLD Real Estate Brokerage Practice Guide (2024)";
const LAW7 = "Law No. 7 of 2006 (UAE property registration); DLD legislation collection.";
const LAW8 = "Law No. 8 of 2007 (escrow accounts for real estate developers); DLD legislation collection.";
const LAW13 = "Law No. 13 of 2008 (interim property register / Oqood); DLD legislation collection.";
const LAW26 = "Law No. 26 of 2007 (Dubai tenancy); DLD tenancy guide.";
const LAW33 = "Law No. 33 of 2008 (amending tenancy law); DLD tenancy guide.";
const DECREE43 = "Executive Council Decree No. 43 of 2013 (Dubai rent increase caps); dubailand.gov.ae.";
const PRACTICE_CARD =
  "DLD e-service — Request for issuing a real estate activity practice card (dubailand.gov.ae).";
const EXAM_REG = "DLD e-service — Real Estate Brokerage Exam registration (dubailand.gov.ae).";
const AD_PERMIT = "DLD e-service — Real estate ad permit / Trakheesi (dubailand.gov.ae).";

export function inferSourceLine(q) {
  const blob = [q.prompt, q.explanation, ...q.options.map((o) => o.text)].join("\n");
  const topics = [];
  if (/\bDecree No\.?\s*43|Rental Index|rent increase cap|11[–-]20%|15% below the index/i.test(blob)) {
    topics.push(DECREE43);
  }
  if (/\bLaw No\.?\s*13|interim (property )?register|Oqood/i.test(blob)) topics.push(LAW13);
  if (/\bescrow|Law No\.?\s*8|off-plan payment|developer account/i.test(blob)) topics.push(LAW8);
  if (/\bLaw No\.?\s*7|Property Register|title deed|registration at DLD/i.test(blob)) topics.push(LAW7);
  if (/\bEjari|Law No\.?\s*26|tenancy|lease dispute|Rental Dispute/i.test(blob)) topics.push(LAW26);
  if (/\b90 days|Law No\.?\s*33|renewal notice/i.test(blob)) topics.push(LAW33);
  if (/\bpractice card|AED 500|e-card|Trakheesi.*card|broker card/i.test(blob)) topics.push(PRACTICE_CARD);
  if (/\bexam registration|AED 700|772\.5|annual test|Brokerage Exam/i.test(blob)) topics.push(EXAM_REG);
  if (/\bad permit|advertising permit|permit number in the listing|Madmoun/i.test(blob)) topics.push(AD_PERMIT);
  if (/\bForm A\b|\bForm B\b|\bForm F\b|smart contract|Contract [ABF]/i.test(blob)) topics.push(GUIDE);

  const uniq = [...new Set(topics)];
  if (uniq.length > 0) return `Source: ${uniq.join(" ")}`;

  const blobLower = blob.toLowerCase();
  const guideThemes =
    /\bcommission|co-brok|brokerage fee|service charge|sq\.?\s*ft|sqm|square metre|balcony|trakheesi|broker card|practice card|accredited institute|form [abfu]|contract [abfu]|off-plan|developer|buyer agent|listing agent|ejari|deposit|rental dispute|ethics|conflict of interest|misrepresent/i.test(
      blob,
    );
  if (guideThemes) return `Source: ${GUIDE}`;

  if (/\bdld\b|dubai land department|rera\b/i.test(blobLower)) {
    return `Source: DLD e-services and Real Estate Brokerage Practice Guide (2024) (dubailand.gov.ae).`;
  }

  return null;
}

export function attachSource(explanation, sourceLine) {
  if (!sourceLine) return null;
  let exp = explanation.trim();
  if (/\bSource:\b/i.test(exp)) {
    exp = exp.replace(/\s*Source:.*$/i, "").trim();
  }
  if (exp.length < 55) return null;
  return `${exp} ${sourceLine}`;
}