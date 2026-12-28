import level1 from "../../scripts/formula-reference/cfa-level-1-2026.json";
import level2 from "../../scripts/formula-reference/cfa-level-2-2026.json";

export type SheetFormula = { id: string; name: string; latex: string; vars?: string; use: string; trap?: string };
type Reference = { topics: Record<string, { formulas?: SheetFormula[] }> };

export type FormulaSheet = {
  level: 1 | 2;
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  mockSlug: string;
  deckSlug: string;
  pdfFormulaCount: number;
  officialUrl: string;
  topics: Array<{ key: string; label: string; weight: string; formulas: SheetFormula[] }>;
};

type TopicPick = { key: string; label: string; weight: string; names: string[] };

/** Picks by exact name, and stops the build if the reference no longer has one. */
function pick(reference: Reference, topics: TopicPick[]): FormulaSheet["topics"] {
  return topics.map(({ key, label, weight, names }) => ({
    key,
    label,
    weight,
    formulas: names.map((name) => {
      const formula = reference.topics[key]?.formulas?.find((row) => row.name === name);
      if (!formula) throw new Error(`Formula not in the reference: ${key} / ${name}`);
      return formula;
    }),
  }));
}

function countFormulas(reference: Reference): number {
  return Object.values(reference.topics).reduce((sum, topic) => sum + (topic.formulas?.length ?? 0), 0);
}

const LEVEL_1_TOPICS: TopicPick[] = [
  { key: "QM", label: "Quantitative Methods", weight: "6–9%", names: ["Holding period return (HPR)", "Money-weighted return (MWR)", "Time-weighted return (TWR)", "Effective annual rate (EAR)", "Sample variance and standard deviation", "Bayes' formula", "Confidence interval for the population mean", "OLS slope and intercept"] },
  { key: "ECON", label: "Economics", weight: "6–9%", names: ["Own-price elasticity of demand", "Fiscal multiplier", "Covered interest rate parity forward rate", "Real exchange rate"] },
  { key: "CF", label: "Corporate Issuers", weight: "6–9%", names: ["Net present value (NPV) decision rule", "Weighted average cost of capital (WACC)", "MM Proposition I with taxes", "MM Proposition II: cost of equity and leverage"] },
  { key: "FRA", label: "Financial Statement Analysis", weight: "11–14%", names: ["Basic and diluted EPS", "Free cash flow to the firm (FCFF)", "Free cash flow to equity (FCFE)", "LIFO to FIFO: inventory and equity", "Cash conversion cycle", "Three-step DuPont ROE", "Five-step DuPont ROE"] },
  { key: "EQUITY", label: "Equity Investments", weight: "11–14%", names: ["Margin call price", "Gordon growth model (constant-growth DDM)", "Two-stage dividend discount model", "Sustainable growth rate", "Justified forward P/E", "Enterprise value (EV)"] },
  { key: "FI", label: "Fixed Income", weight: "11–14%", names: ["Full price and flat price between coupon dates", "Bond price with spot rates", "Implied forward rate", "Macaulay duration", "Modified duration", "Effective duration", "Price change with duration and convexity", "Expected loss"] },
  { key: "DERIV", label: "Derivatives", weight: "5–8%", names: ["Forward price with income and costs", "Forward value during its life (long)", "Put-call parity", "Risk-neutral probability"] },
  { key: "AI", label: "Alternative Investments", weight: "7–10%", names: ["Incentive fee, hard vs soft hurdle", "Net operating income (NOI)", "Direct capitalization value"] },
  { key: "PM", label: "Portfolio Management", weight: "8–12%", names: ["Two-asset portfolio variance", "Capital market line (CML)", "Beta", "CAPM required return", "Sharpe ratio", "Jensen's alpha"] },
];

const LEVEL_2_TOPICS: TopicPick[] = [
  { key: "QM", label: "Quantitative Methods", weight: "5–10%", names: ["t-test and confidence interval for a coefficient", "Adjusted R²", "Overall F-statistic", "Joint F-test for q restrictions", "AR(1) mean-reverting level and chain-rule forecast", "F1 score"] },
  { key: "ECO", label: "Economics", weight: "5–10%", names: ["Bid–offer cross rate", "Covered interest rate parity forward rate", "Mark-to-market value of an FX forward", "Uncovered interest rate parity", "Growth accounting (Cobb–Douglas)"] },
  { key: "FSA", label: "Financial Statement Analysis", weight: "10–15%", names: ["Equity method investment carrying value", "Full vs partial goodwill", "Total periodic pension cost (TPPC)", "Cumulative translation adjustment (current rate)", "Accruals ratio: balance-sheet and cash-flow"] },
  { key: "CI", label: "Corporate Issuers", weight: "5–10%", names: ["EPS after a debt- or cash-funded repurchase", "Unlevering and relevering beta", "Merger gains to target and acquirer"] },
  { key: "EV", label: "Equity Valuation", weight: "10–15%", names: ["H-model", "FCFF from net income", "FCFF from EBIT and EBITDA", "FCFE from FCFF or net income", "Justified leading P/E", "Justified price-to-book ratio", "Residual income", "Residual income valuation model"] },
  { key: "FI", label: "Fixed Income", weight: "10–15%", names: ["Implied forward rate from spot rates", "Option-free bond value at a tree node", "Callable and putable bond values", "Option-adjusted spread and option cost", "Effective duration", "Credit valuation adjustment (CVA)", "CDS upfront payment and price"] },
  { key: "DI", label: "Derivatives", weight: "5–10%", names: ["Forward price, cost-of-carry model", "Swap fixed rate from discount factors", "One-period binomial value (risk-neutral)", "Put-call parity and put-call-forward parity", "Black-Scholes-Merton call and put", "Delta hedge: number of options or shares"] },
  { key: "AI", label: "Alternative Investments", weight: "5–10%", names: ["Roll return", "Direct capitalization value and cap rate", "Funds from operations (FFO)", "Adjusted funds from operations (AFFO)"] },
  { key: "PM", label: "Portfolio Management", weight: "10–15%", names: ["Information ratio (ex post)", "Fundamental law of active management", "Optimal active risk and active fund weight", "Arbitrage pricing theory (APT) expected return", "Parametric (variance-covariance) VaR"] },
];

function buildSheet(
  level: 1 | 2,
  reference: Reference,
  picks: TopicPick[],
  intro: (count: number) => string,
): FormulaSheet {
  const topics = pick(reference, picks);
  const count = topics.reduce((sum, topic) => sum + topic.formulas.length, 0);
  return {
    level,
    path: `/cfa-level-${level}-formula-sheet`,
    title: `CFA Level ${level} Formula Sheet: ${count} Key Formulas`,
    description: `Free CFA Level ${level} formula sheet: ${count} formulas by topic, with when to use each one and the mistake to avoid. No signup.`,
    heading: `CFA Level ${level} formula sheet`,
    intro: intro(count),
    mockSlug: `cfa-level-${level}-readiness-check`,
    deckSlug: `cfa-level-${level}-anki-deck`,
    pdfFormulaCount: countFormulas(reference),
    officialUrl: `https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-${level === 1 ? "i" : "ii"}-exam`,
    topics,
  };
}

export const cfaFormulaSheets: Record<1 | 2, FormulaSheet> = {
  1: buildSheet(1, level1 as Reference, LEVEL_1_TOPICS, (count) =>
    `These ${count} formulas cover the calculations you will meet most often at Level 1, from time value of money to duration and CAPM. Each one says when to use it and which mistake costs the point.`),
  2: buildSheet(2, level2 as Reference, LEVEL_2_TOPICS, (count) =>
    `These ${count} formulas are the ones to know before you open a Level 2 item set, from FCFF and residual income to OAS and swaps. Each one says when to use it and which mistake costs the point.`),
};
