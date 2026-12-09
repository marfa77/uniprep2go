import {
  CARDS_PER_GAP_TOPIC,
  CARD_PAGE_SIZE,
  FREE_CAROUSEL_CARDS,
  MAX_EXCLUDE_IDS,
  MAX_GAP_TOPICS,
} from "./bank-pass";
import { formulaBelongsOnFront } from "./formula-placement";

export type CarouselOption = { id: string; text: string };

export type CarouselQuestion = {
  id: string;
  topicId: string;
  prompt: string;
  formula?: string;
  options: CarouselOption[];
  correctOptionId: string;
  explanation: string;
  distractorExplanations: Record<string, string>;
};

export type CarouselTopic = {
  id: string;
  label: string;
  weightPercent?: number;
};

export type PublicCarouselCard = {
  id: string;
  topicId: string;
  topicLabel: string;
  prompt: string;
  formula: string | null;
  options: CarouselOption[];
  topicIndex: number;
  topicCount: number;
};

export type CarouselWindow = {
  unlocked: boolean;
  bankSize: number;
  orderSize: number;
  offset: number;
  cards: PublicCarouselCard[];
};

function byId<T extends { id: string }>(left: T, right: T) {
  return left.id < right.id ? -1 : left.id > right.id ? 1 : 0;
}

export function usableQuestions(questions: CarouselQuestion[]) {
  return questions.filter((question) => question.prompt.trim() && question.options.length > 0);
}

function topicLabel(topics: CarouselTopic[], topicId: string) {
  return topics.find((topic) => topic.id === topicId)?.label ?? topicId;
}

export function toPublicCard(
  question: CarouselQuestion,
  topics: CarouselTopic[],
  place: { topicIndex: number; topicCount: number } = { topicIndex: 1, topicCount: 1 },
): PublicCarouselCard {
  return {
    id: question.id,
    topicId: question.topicId,
    topicLabel: topicLabel(topics, question.topicId),
    prompt: question.prompt,
    formula: question.formula?.trim() && formulaBelongsOnFront(question) ? question.formula : null,
    options: question.options.map((option) => ({ id: option.id, text: option.text })),
    topicIndex: place.topicIndex,
    topicCount: place.topicCount,
  };
}

function acceptedTopicIds(topics: CarouselTopic[], topicIds: string[] | undefined) {
  const known = new Set(topics.map((topic) => topic.id));
  const accepted: string[] = [];
  for (const id of topicIds ?? []) {
    if (!known.has(id) || accepted.includes(id)) continue;
    accepted.push(id);
    if (accepted.length >= MAX_GAP_TOPICS) break;
  }
  return accepted;
}

function acceptedExclude(questions: CarouselQuestion[], excludeIds: string[] | undefined) {
  const known = new Set(questions.map((question) => question.id));
  const accepted: string[] = [];
  for (const id of excludeIds ?? []) {
    if (!known.has(id) || accepted.includes(id)) continue;
    accepted.push(id);
    if (accepted.length >= MAX_EXCLUDE_IDS) break;
  }
  return new Set(accepted);
}

function takeFromTopic(
  questions: CarouselQuestion[],
  topicId: string,
  exclude: Set<string>,
  used: Set<string>,
  wantExcluded: boolean,
  cap: number | null,
) {
  const pool = questions
    .filter((question) => {
      if (question.topicId !== topicId || used.has(question.id)) return false;
      const isExcluded = exclude.has(question.id);
      return wantExcluded ? isExcluded : !isExcluded;
    })
    .sort(byId);
  const picked: CarouselQuestion[] = [];
  for (const question of pool) {
    if (cap !== null && picked.length >= cap) break;
    picked.push(question);
    used.add(question.id);
  }
  return picked;
}

/** First free set for an exam. Caller freezes the ids after this returns. */
export function buildFreeCardIds(input: {
  questions: CarouselQuestion[];
  topics: CarouselTopic[];
  topicIds?: string[];
  excludeIds?: string[];
}): string[] {
  const questions = usableQuestions(input.questions);
  if (questions.length <= FREE_CAROUSEL_CARDS) {
    return buildPaidOrder({ questions, topics: input.topics }).map((question) => question.id);
  }

  const gaps = acceptedTopicIds(input.topics, input.topicIds);
  const exclude = acceptedExclude(questions, input.excludeIds);
  const used = new Set<string>();
  const picked: CarouselQuestion[] = [];

  for (const topicId of gaps) {
    picked.push(
      ...takeFromTopic(questions, topicId, exclude, used, false, CARDS_PER_GAP_TOPIC),
    );
  }

  const gapSet = new Set(gaps);
  const fillTopics = [...input.topics]
    .filter((topic) => !gapSet.has(topic.id))
    .sort((left, right) => (right.weightPercent ?? 0) - (left.weightPercent ?? 0) || byId(left, right));

  for (const topic of fillTopics) {
    if (picked.length >= FREE_CAROUSEL_CARDS) break;
    const room = FREE_CAROUSEL_CARDS - picked.length;
    picked.push(...takeFromTopic(questions, topic.id, exclude, used, false, room));
  }

  const excludedTopics = [
    ...gaps.map((id) => input.topics.find((topic) => topic.id === id)).filter((topic): topic is CarouselTopic => Boolean(topic)),
    ...fillTopics,
  ];
  for (const topic of excludedTopics) {
    if (picked.length >= FREE_CAROUSEL_CARDS) break;
    const room = FREE_CAROUSEL_CARDS - picked.length;
    picked.push(...takeFromTopic(questions, topic.id, exclude, used, true, room));
  }

  return picked.slice(0, FREE_CAROUSEL_CARDS).map((question) => question.id);
}

export function issueFreeIds(
  frozen: string[] | null | undefined,
  input: {
    questions: CarouselQuestion[];
    topics: CarouselTopic[];
    topicIds?: string[];
    excludeIds?: string[];
  },
): string[] {
  const questions = usableQuestions(input.questions);
  if (questions.length === 0) return [];

  const targetCount = Math.min(FREE_CAROUSEL_CARDS, questions.length);
  const known = new Set(questions.map((question) => question.id));

  if (frozen && frozen.length > 0) {
    const surviving = frozen.filter((id) => known.has(id)).slice(0, FREE_CAROUSEL_CARDS);
    if (surviving.length >= targetCount) {
      return surviving.slice(0, targetCount);
    }

    const excludeIds = [...new Set([...(input.excludeIds ?? []), ...surviving])];
    const topUp = buildFreeCardIds({ ...input, excludeIds });
    const merged: string[] = [...surviving];
    const used = new Set(surviving);
    for (const id of topUp) {
      if (merged.length >= targetCount) break;
      if (used.has(id)) continue;
      merged.push(id);
      used.add(id);
    }
    return merged.slice(0, targetCount);
  }
  return buildFreeCardIds(input);
}

/** True when a stored frozen set was trimmed or topped up and should be rewritten. */
export function freeIdsNeedPersist(
  frozen: string[] | null | undefined,
  issued: string[],
  questions: CarouselQuestion[],
): boolean {
  if (!frozen || frozen.length === 0) return false;
  const known = new Set(usableQuestions(questions).map((question) => question.id));
  const survivors = frozen.filter((id) => known.has(id)).slice(0, FREE_CAROUSEL_CARDS);
  if (survivors.length !== issued.length) return true;
  for (let index = 0; index < survivors.length; index += 1) {
    if (survivors[index] !== issued[index]) return true;
  }
  return false;
}

/** Paid reading order: gap topics, unseen then seen, then other topics by weight. */
export function buildPaidOrder(input: {
  questions: CarouselQuestion[];
  topics: CarouselTopic[];
  topicIds?: string[];
  seenIds?: string[];
  focusTopicId?: string | null;
}): CarouselQuestion[] {
  const questions = usableQuestions(input.questions);
  const seen = new Set(input.seenIds ?? []);
  const gaps = acceptedTopicIds(input.topics, input.topicIds);
  const gapSet = new Set(gaps);
  const rest = [...input.topics]
    .filter((topic) => !gapSet.has(topic.id))
    .sort((left, right) => (right.weightPercent ?? 0) - (left.weightPercent ?? 0) || byId(left, right));
  const knownTopics = new Set(input.topics.map((topic) => topic.id));

  const ordered: CarouselQuestion[] = [];
  function pushTopic(topicId: string) {
    const inTopic = questions.filter((question) => question.topicId === topicId).sort(byId);
    ordered.push(...inTopic.filter((question) => !seen.has(question.id)));
    ordered.push(...inTopic.filter((question) => seen.has(question.id)));
  }

  for (const topicId of gaps) pushTopic(topicId);
  for (const topic of rest) pushTopic(topic.id);

  const orphans = questions.filter((question) => !knownTopics.has(question.topicId)).sort(byId);
  ordered.push(...orphans.filter((question) => !seen.has(question.id)));
  ordered.push(...orphans.filter((question) => seen.has(question.id)));

  const focus = input.focusTopicId?.trim();
  if (focus && knownTopics.has(focus)) {
    return ordered.filter((question) => question.topicId === focus);
  }
  return ordered;
}

export function carouselWindow(input: {
  questions: CarouselQuestion[];
  topics: CarouselTopic[];
  freeIds: string[];
  unlocked: boolean;
  paywallEnabled: boolean;
  offset: number;
  limit: number;
  topicIds?: string[];
  seenIds?: string[];
  focusTopicId?: string | null;
}): CarouselWindow {
  const questions = usableQuestions(input.questions);
  const bankSize = questions.length;
  const readingOpen = !input.paywallEnabled || input.unlocked || bankSize <= FREE_CAROUSEL_CARDS;
  const byQuestionId = new Map(questions.map((question) => [question.id, question]));
  const offset = Number.isFinite(input.offset) ? Math.max(0, Math.floor(input.offset)) : 0;
  const limit = Math.min(CARD_PAGE_SIZE, Math.max(0, Math.floor(input.limit) || CARD_PAGE_SIZE));

  const order = readingOpen
    ? buildPaidOrder({
        questions,
        topics: input.topics,
        topicIds: input.topicIds,
        seenIds: input.seenIds,
        focusTopicId: input.focusTopicId,
      })
    : input.freeIds.map((id) => byQuestionId.get(id)).filter((question): question is CarouselQuestion => Boolean(question));

  const topicCount = new Map<string, number>();
  for (const question of order) topicCount.set(question.topicId, (topicCount.get(question.topicId) ?? 0) + 1);
  const topicCursor = new Map<string, number>();
  const placed = order.map((question) => {
    const topicIndex = (topicCursor.get(question.topicId) ?? 0) + 1;
    topicCursor.set(question.topicId, topicIndex);
    return toPublicCard(question, input.topics, {
      topicIndex,
      topicCount: topicCount.get(question.topicId) ?? topicIndex,
    });
  });
  const page = !readingOpen && offset > 0 ? [] : placed.slice(offset, offset + limit);
  return {
    unlocked: readingOpen,
    bankSize,
    orderSize: order.length,
    offset,
    cards: page,
  };
}

export function revealAccess(input: {
  question: CarouselQuestion | null;
  freeIds: string[];
  unlocked: boolean;
  paywallEnabled: boolean;
  bankSize: number;
}): "missing" | "paywall" | "open" {
  if (!input.question) return "missing";
  const readingOpen = !input.paywallEnabled || input.unlocked || input.bankSize <= FREE_CAROUSEL_CARDS;
  if (readingOpen || input.freeIds.includes(input.question.id)) return "open";
  return "paywall";
}
