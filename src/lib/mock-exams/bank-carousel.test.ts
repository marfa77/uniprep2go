import { describe, expect, it } from "vitest";
import {
  buildFreeCardIds,
  buildPaidOrder,
  carouselWindow,
  freeIdsNeedPersist,
  issueFreeIds,
  revealAccess,
  type CarouselQuestion,
  type CarouselTopic,
} from "./bank-carousel";
import { BANK_PASS_CHECKOUT_URL, BANK_PASS_PRODUCT_ID, FREE_CAROUSEL_CARDS, bankPassProductId, isBankPaywallEnabled } from "./bank-pass";

function question(id: string, topicId: string): CarouselQuestion {
  return {
    id,
    topicId,
    prompt: `Prompt ${id}`,
    options: [
      { id: "a", text: "Alpha" },
      { id: "b", text: "Beta" },
      { id: "c", text: "Gamma" },
      { id: "d", text: "Delta" },
    ],
    correctOptionId: "b",
    explanation: `Because ${id} follows the rule.`,
    distractorExplanations: { a: "Confuses the rule.", c: "Uses the other limit.", d: "Names the wrong party." },
  };
}

const topics: CarouselTopic[] = [
  { id: "ethics", label: "Ethics", weightPercent: 40 },
  { id: "quant", label: "Quant", weightPercent: 30 },
  { id: "econ", label: "Econ", weightPercent: 20 },
  { id: "fra", label: "FRA", weightPercent: 10 },
];

function bank(): CarouselQuestion[] {
  return [
    question("e1", "ethics"),
    question("e2", "ethics"),
    question("e3", "ethics"),
    question("e4", "ethics"),
    question("q1", "quant"),
    question("q2", "quant"),
    question("q3", "quant"),
    question("c1", "econ"),
    question("c2", "econ"),
    question("c3", "econ"),
    question("f1", "fra"),
    question("f2", "fra"),
  ];
}

describe("bank carousel free set", () => {
  it("sells the published Bank Pass product", () => {
    delete process.env.GUMROAD_BANK_PASS_PRODUCT_ID;
    expect(BANK_PASS_CHECKOUT_URL).toBe("https://pixidstudio.gumroad.com/l/uniprep-bank-pass?wanted=true");
    expect(bankPassProductId()).toBe(BANK_PASS_PRODUCT_ID);
    expect(BANK_PASS_PRODUCT_ID).toBe("aKRTMGyQq85TUkcGRue1ew==");
  });

  it("takes 3 from each gap topic, then fills by weight, then from excluded ids", () => {
    const ids = buildFreeCardIds({
      questions: bank(),
      topics,
      topicIds: ["quant", "ethics", "not-a-topic"],
      excludeIds: ["q1", "missing"],
    });
    expect(ids).toEqual(["q2", "q3", "e1", "e2", "e3", "c1", "c2", "c3", "f1"]);
    expect(ids).toHaveLength(FREE_CAROUSEL_CARDS);
  });

  it("fills from excluded questions when the other topics run out", () => {
    const excludedFra = Array.from({ length: 8 }, (_, index) => question(`x${index + 1}`, "fra"));
    const thin = [
      question("q2", "quant"),
      question("q1", "quant"),
      question("e1", "ethics"),
      question("c1", "econ"),
      ...excludedFra,
    ];
    const ids = buildFreeCardIds({
      questions: thin,
      topics,
      topicIds: ["quant"],
      excludeIds: ["q1", ...excludedFra.map((item) => item.id)],
    });
    expect(ids).toEqual(["q2", "e1", "c1", "q1", "x1", "x2", "x3", "x4", "x5"]);
  });

  it("keeps a frozen set when the next request names other topics", () => {
    const first = buildFreeCardIds({ questions: bank(), topics, topicIds: ["ethics"] });
    const again = issueFreeIds(first, { questions: bank(), topics, topicIds: ["fra", "econ"] });
    expect(again).toEqual(first);
    expect(again.slice(0, 3)).toEqual(["e1", "e2", "e3"]);
    expect(freeIdsNeedPersist(first, again, bank())).toBe(false);
  });

  it("re-issues a full free set when every frozen id is stale after a bank rewrite", () => {
    const stale = buildFreeCardIds({ questions: bank(), topics, topicIds: ["ethics"] });
    const rewritten = bank().map((item, index) => question(`new-${index}`, item.topicId));
    const issued = issueFreeIds(stale, { questions: rewritten, topics, topicIds: ["ethics"] });
    expect(issued).toHaveLength(FREE_CAROUSEL_CARDS);
    expect(issued.every((id) => id.startsWith("new-"))).toBe(true);
    expect(freeIdsNeedPersist(stale, issued, rewritten)).toBe(true);
    const window = carouselWindow({
      questions: rewritten,
      topics,
      freeIds: issued,
      unlocked: false,
      paywallEnabled: true,
      offset: 0,
      limit: 20,
    });
    expect(window.orderSize).toBe(FREE_CAROUSEL_CARDS);
    expect(window.cards).toHaveLength(FREE_CAROUSEL_CARDS);
  });

  it("tops up a frozen set when only some ids still exist in the bank", () => {
    const frozen = ["e1", "e2", "e3", "q1", "q2", "q3", "c1", "c2", "c3"];
    const rewritten = [
      question("e1", "ethics"),
      question("e2", "ethics"),
      ...bank().filter((item) => !["e1", "e2"].includes(item.id)).map((item) => question(`v2-${item.id}`, item.topicId)),
    ];
    const issued = issueFreeIds(frozen, { questions: rewritten, topics, topicIds: ["ethics"] });
    expect(issued).toHaveLength(FREE_CAROUSEL_CARDS);
    expect(issued.slice(0, 2)).toEqual(["e1", "e2"]);
    expect(issued.every((id) => rewritten.some((item) => item.id === id))).toBe(true);
    expect(freeIdsNeedPersist(frozen, issued, rewritten)).toBe(true);
  });

  it("opens the whole bank when it is shorter than the free window", () => {
    const short = [question("a", "ethics"), question("b", "quant")];
    const ids = issueFreeIds(null, { questions: short, topics });
    expect(ids).toEqual(["a", "b"]);
    const window = carouselWindow({
      questions: short,
      topics,
      freeIds: ids,
      unlocked: false,
      paywallEnabled: true,
      offset: 0,
      limit: 20,
    });
    expect(window.unlocked).toBe(true);
    expect(window.orderSize).toBe(2);
    expect(window.cards.map((card) => card.id)).toEqual(["a", "b"]);
    expect(window.cards[0]).not.toHaveProperty("correctOptionId");
    expect(window.cards[0]).not.toHaveProperty("explanation");
  });
});

describe("bank carousel paid order and reveal", () => {
  it("puts unseen gap questions before seen ones, then the heavier remaining topics", () => {
    const order = buildPaidOrder({
      questions: bank(),
      topics,
      topicIds: ["quant"],
      seenIds: ["q1", "e1"],
    }).map((item) => item.id);
    expect(order.slice(0, 4)).toEqual(["q2", "q3", "q1", "e2"]);
  });

  it("returns an empty page past the free window and hides the back", () => {
    const freeIds = buildFreeCardIds({ questions: bank(), topics, topicIds: ["ethics"] });
    const page = carouselWindow({
      questions: bank(),
      topics,
      freeIds,
      unlocked: false,
      paywallEnabled: true,
      offset: 20,
      limit: 20,
    });
    expect(page.cards).toEqual([]);
    expect(page.orderSize).toBe(FREE_CAROUSEL_CARDS);
    expect(page.unlocked).toBe(false);

    const hidden = bank().find((item) => !freeIds.includes(item.id))!;
    expect(
      revealAccess({
        question: hidden,
        freeIds,
        unlocked: false,
        paywallEnabled: true,
        bankSize: bank().length,
      }),
    ).toBe("paywall");
    expect(
      revealAccess({
        question: bank()[0]!,
        freeIds,
        unlocked: false,
        paywallEnabled: true,
        bankSize: bank().length,
      }),
    ).toBe("open");
  });

  it("ignores MOCK_PAYWALL and follows BANK_PAYWALL", () => {
    const previousBank = process.env.BANK_PAYWALL;
    const previousMock = process.env.MOCK_PAYWALL;
    process.env.MOCK_PAYWALL = "off";
    process.env.BANK_PAYWALL = "on";
    expect(isBankPaywallEnabled()).toBe(true);
    process.env.BANK_PAYWALL = "off";
    expect(isBankPaywallEnabled()).toBe(false);
    const open = carouselWindow({
      questions: bank(),
      topics,
      freeIds: ["e1"],
      unlocked: false,
      paywallEnabled: false,
      offset: 0,
      limit: 20,
    });
    expect(open.unlocked).toBe(true);
    expect(open.orderSize).toBe(bank().length);
    process.env.BANK_PAYWALL = previousBank;
    process.env.MOCK_PAYWALL = previousMock;
  });
});
