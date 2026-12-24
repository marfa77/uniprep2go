// Used by the client catalog: no catalog, config or SEO imports here.

export type MockSearchIndexItem = {
  slug: string;
  title: string;
  shortTitle: string;
  status: string;
  questionCount: number;
  durationMinutes: number;
  passPercent: number;
  examBody: string;
  verticalId: string;
  verticalLabel: string;
  familyId: string;
  familyLabel: string;
  searchAliases: string[];
  href: string;
};

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function matchesMockSearchQuery(query: string, item: MockSearchIndexItem) {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack = normalize(
    [
      item.title,
      item.shortTitle,
      item.examBody,
      item.slug,
      item.verticalLabel,
      item.familyLabel,
      ...item.searchAliases,
    ].join(" "),
  );
  return tokens.every((token) => haystack.includes(token));
}

export function filterMockSearchIndex(items: MockSearchIndexItem[], query: string) {
  return items.filter((item) => matchesMockSearchQuery(query, item));
}
