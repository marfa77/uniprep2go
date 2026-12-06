"use client";

import { useRef, useState } from "react";
import type { StudyCard } from "@/lib/study/deck-store";
import type { Grade } from "@/lib/study/scheduler";
import { SwipeCard } from "../tg/study-app";
import "../tg/tg.css";
import { MiniAppFrame } from "./mini-app-frame";

/** Three real cards from the CFA Level 1 deck in the Mini App. */
const cards: StudyCard[] = [
  {
    id: "demo-ethics",
    topic: "Ethics",
    front:
      "A boutique asset manager wants to claim GIPS compliance for its flagship strategy only. Can it?",
    back: "No. GIPS compliance is claimed by an investment firm, not by a single strategy, product or composite. The firm must comply with all applicable GIPS requirements firm-wide. The standards are voluntary, but once a firm claims compliance it must meet every requirement.",
    example:
      "'XYZ Capital claims compliance with the Global Investment Performance Standards' is acceptable; 'Our Value Fund is GIPS compliant' is not.",
    mistake:
      "Thinking GIPS can be applied product by product, or that it is a legal requirement in most countries.",
  },
  {
    id: "demo-quant",
    topic: "Quantitative Methods",
    front:
      "A project costs $1,000 today and pays $400, $500 and $400 at the ends of years 1–3. At a 10% cost of capital, do you accept it on an NPV rule?",
    back: "NPV = −1,000 + 400/1.10 + 500/1.10² + 400/1.10³ = +$77.39. Positive NPV adds value at 10%, so accept.",
    formula: "NPV = \\sum_{t=0}^{n} \\frac{CF_t}{(1+r)^t}",
    mistake: "Accepting because undiscounted inflows ($1,300) exceed $1,000.",
  },
  {
    id: "demo-pm",
    topic: "Portfolio Management",
    front:
      "Weights 0.60/0.40, volatilities 20% and 10%, correlation 0.30. What is the two-asset portfolio volatility?",
    back: "σp² = 0.0144 + 0.0016 + 0.00288 = 0.01888, so σp ≈ 13.7%. That is below the 16% weighted-average volatility because the correlation is below 1.",
    formula:
      "\\sigma_p^2 = w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2",
    mistake: "Averaging the two sigmas (16%) and skipping the covariance term.",
  },
];

const nextLabel: Record<Grade, string> = {
  know: "back tomorrow",
  again: "back in 10 minutes",
};

export function MiniAppDemo() {
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [log, setLog] = useState<Grade[]>([]);
  const stage = useRef<HTMLDivElement>(null);

  const card = cards[pos];
  const after = cards[pos + 1];

  const grade = (g: Grade) => {
    setLog((l) => [...l, g]);
    setFlipped(false);
    setPos((p) => p + 1);
  };
  const press = (g: Grade) => {
    const el = stage.current?.querySelector("[data-swipe-card]");
    if (el) el.dispatchEvent(new CustomEvent("sa-grade", { detail: g }));
    else grade(g);
  };
  const restart = () => {
    setPos(0);
    setFlipped(false);
    setLog([]);
  };

  return (
    <MiniAppFrame>
      {card ? (
        <>
          <div className="sa-top">
            <div className="sa-progress" aria-hidden>
              <i style={{ width: `${(pos / cards.length) * 100}%` }} />
            </div>
            <span className="sa-left">
              {pos + 1} / {cards.length}
            </span>
          </div>
          <div className="sa-stage" ref={stage}>
            {after ? (
              <div className="sa-card behind" aria-hidden>
                <div className="sa-card-head">
                  <span>{after.topic}</span>
                </div>
              </div>
            ) : null}
            <SwipeCard
              key={card.id}
              card={card}
              isNew
              flipped={flipped}
              onFlip={() => setFlipped(true)}
              onGrade={grade}
            />
          </div>
          {flipped ? (
            <div className="sa-actions">
              <button
                type="button"
                className="sa-act again"
                onClick={() => press("again")}
              >
                Again
              </button>
              <button
                type="button"
                className="sa-act know"
                onClick={() => press("know")}
              >
                Know
              </button>
            </div>
          ) : (
            <div className="sa-actions one">
              <button
                type="button"
                className="sa-btn"
                onClick={() => setFlipped(true)}
              >
                Show answer
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="sa-center">
            <h2>Session done</h2>
            <div className="ma-log">
              {cards.map((c, i) => (
                <div key={c.id}>
                  <span>{c.topic}</span>
                  <span className={log[i] === "know" ? "know" : "again"}>
                    {nextLabel[log[i] ?? "again"]}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="sa-cta">
            <button type="button" className="sa-btn" onClick={restart}>
              Try again
            </button>
          </div>
        </>
      )}
    </MiniAppFrame>
  );
}
