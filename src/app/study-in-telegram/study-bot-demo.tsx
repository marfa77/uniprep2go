"use client";

import { useState } from "react";

type DemoCard = {
  topic: string;
  front: string;
  back: string;
  note?: string;
};

const cards: DemoCard[] = [
  {
    topic: "Fixed Income",
    front: "What does a bond’s modified duration estimate?",
    back: "The approximate percentage change in the bond’s price for a 1% (100 bp) change in yield.",
    note: "Higher duration means more price sensitivity.",
  },
  {
    topic: "Portfolio Management",
    front: "How is the Sharpe ratio calculated?",
    back: "(Portfolio return − risk-free rate) ÷ standard deviation of portfolio returns.",
    note: "It measures excess return per unit of total risk.",
  },
  {
    topic: "Financial Reporting",
    front: "Can an inventory write-down be reversed?",
    back: "Under IFRS, yes, up to the amount of the original write-down. Under US GAAP, no.",
  },
];

const grades = [
  { label: "Again", next: "in 10 minutes" },
  { label: "Hard", next: "tomorrow" },
  { label: "Good", next: "in 3 days" },
  { label: "Easy", next: "in 7 days" },
] as const;

type Done = { card: DemoCard; grade: (typeof grades)[number] };

export function StudyBotDemo() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState<Done[]>([]);

  const finished = index >= cards.length;
  const card = cards[index];

  function grade(g: (typeof grades)[number]) {
    setDone((d) => [...d, { card, grade: g }]);
    setRevealed(false);
    setIndex((i) => i + 1);
  }

  function restart() {
    setDone([]);
    setRevealed(false);
    setIndex(0);
  }

  return (
    <div className="tg-phone" aria-label="Interactive demo of a flashcard session in the UniPrep2Go Telegram bot">
      <div className="tg-screen">
        <div className="tg-status">
          <span>8:02</span>
          <span className="tg-status-icons" aria-hidden="true">
            <i className="tg-sig"><b /><b /><b /><b /></i>
            <i className="tg-bat" />
          </span>
        </div>
        <div className="tg-head">
          <span className="tg-back" aria-hidden="true" />
          <span className="tg-ava" aria-hidden="true">U</span>
          <span>
            <span className="tg-name">UniPrep2Go</span>
            <span className="tg-sub">bot</span>
          </span>
        </div>

        <div className="tg-chat" aria-live="polite">
          <div className="tg-msg in">
            Good morning. <strong>CFA Level 1</strong>: 3 cards due today, about 2 minutes.
            <span className="tg-time">8:00</span>
          </div>

          {done.map((d) => (
            <div className="tg-done" key={d.card.front}>
              <span className="tg-done-q">{d.card.front}</span>
              <span className="tg-done-g">
                {d.grade.label}, next review {d.grade.next}
              </span>
            </div>
          ))}

          {!finished && card ? (
            <div className="tg-card-wrap">
              <div className="tg-msg in tg-card">
                <span className="tg-topic">
                  <span>{card.topic}</span>
                  <span>
                    {index + 1} of {cards.length}
                  </span>
                </span>
                <span className="tg-front">{card.front}</span>
                {revealed ? (
                  <span className="tg-back-side">
                    {card.back}
                    {card.note ? <span className="tg-note">{card.note}</span> : null}
                  </span>
                ) : null}
                <span className="tg-time">8:02</span>
              </div>
              {revealed ? (
                <div className="tg-kb tg-kb-4">
                  {grades.map((g) => (
                    <button key={g.label} type="button" onClick={() => grade(g)}>
                      {g.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="tg-kb">
                  <button type="button" className="tg-primary" onClick={() => setRevealed(true)}>
                    Show answer
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="tg-card-wrap">
              <div className="tg-msg in">
                Done for today. 3 of 3 reviewed. Next session tomorrow at 8:00, with 2 new cards from Ethics.
                <span className="tg-time">8:04</span>
              </div>
              <div className="tg-kb">
                <button type="button" onClick={restart}>
                  Try the demo again
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="tg-input" aria-hidden="true">
          <span className="tg-circle" />
          <span className="tg-field">Message</span>
          <span className="tg-circle" />
        </div>
      </div>
    </div>
  );
}
