/** What a candidate sees: a question with its explanation, then the result by topic. Example content. */
const options = [
  { text: "The customer's bank", state: "" },
  { text: "The issuer of the shares", state: "correct" },
  { text: "The broker-dealer's research team", state: "" },
  { text: "Investors who already hold the shares", state: "picked" },
] as const;

const topics = [
  { label: "Capital Markets", score: 83 },
  { label: "Products and Their Risks", score: 61 },
  { label: "Trading and Customer Accounts", score: 78 },
  { label: "Regulatory Framework", score: 86 },
] as const;

const frame = "border border-line bg-white p-5 shadow-[0_18px_40px_-28px_rgba(21,34,56,0.6)] sm:p-7";

export function ProductPreview() {
  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <figure>
        <div className={frame}>
          <p className="font-serif text-lg leading-7 text-ink">
            In a primary offering, who receives the money that investors pay for new shares?
          </p>
          <ul className="mt-5 space-y-2.5">
            {options.map((option) => (
              <li
                className={`flex justify-between gap-4 rounded-[6px] border px-4 py-3 text-[15px] ${
                  option.state === "correct"
                    ? "border-[#2f6b4f] bg-[#eef5f0]"
                    : option.state === "picked"
                      ? "border-[#a34a3c] bg-[#fbf0ee]"
                      : "border-line"
                }`}
                key={option.text}
              >
                <span>{option.text}</span>
                {option.state ? (
                  <span className="shrink-0 font-semibold">{option.state === "correct" ? "Correct" : "Your answer"}</span>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[15px] leading-7 text-muted">
            New shares are sold by the company that issues them, so the company gets the money, less the underwriters&apos;
            fee. Existing holders are paid only when they sell in the secondary market.
          </p>
        </div>
        <figcaption className="mt-3 text-sm text-muted">Every answer is explained. Example from securities.</figcaption>
      </figure>
      <figure>
        <div className={frame}>
          <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
            <p>
              <span className="block font-serif text-5xl text-navy">72%</span>
              <span className="mt-1 block text-[15px] text-muted">54 of 75 correct</span>
            </p>
            <p className="font-semibold text-[#2f6b4f]">Passed. The mark is 70%.</p>
          </div>
          <ul className="mt-5 space-y-5">
            {topics.map((topic) => (
              <li key={topic.label}>
                <div className="flex justify-between gap-4 text-[15px]">
                  <span>{topic.label}</span>
                  <span className="font-semibold">{topic.score}%</span>
                </div>
                <div className="mt-2 h-2 bg-[#ece5d6]">
                  <div className={`h-2 ${topic.score < 70 ? "bg-[#a34a3c]" : "bg-navy"}`} style={{ width: `${topic.score}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] leading-7 text-muted">Study next: Products and Their Risks.</p>
        </div>
        <figcaption className="mt-3 text-sm text-muted">The result shows what to study next. Example result.</figcaption>
      </figure>
    </div>
  );
}
