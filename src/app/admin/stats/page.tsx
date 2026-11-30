import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getAdminPassword, ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-auth";
import { getAdminProductStats } from "@/lib/admin-stats";
import {
  buildDeckRow,
  buildMockRow,
  splitProductKeys,
  type ProductCounts,
  type StatsRow,
} from "@/lib/admin-stats-shared";
import { getCatalogDeckBySlug, getDeckBySlug } from "@/lib/decks";
import { getMockExamConfig } from "@/lib/mock-exams/configs";
import { loginAction, logoutAction } from "./actions";
import { StatsTables } from "./stats-tables";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin stats",
  robots: { index: false, follow: false },
};

function buildRows(data: Record<string, ProductCounts>) {
  const { mocks, decks } = splitProductKeys(Object.keys(data));
  const mockRows: StatsRow[] = mocks.map((slug) =>
    buildMockRow(slug, data[`mock:${slug}`], getMockExamConfig(slug)?.title),
  );
  const deckRows: StatsRow[] = decks.map((slug) =>
    buildDeckRow(slug, data[slug], (getDeckBySlug(slug) ?? getCatalogDeckBySlug(slug))?.title),
  );
  return { mockRows, deckRows };
}

export default async function AdminStatsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const password = getAdminPassword();

  if (!password) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-xl font-semibold">Admin dashboard not configured</h1>
        <p className="mt-2 text-muted">Access is denied until the admin password is set on the server.</p>
      </main>
    );
  }

  const cookieStore = await cookies();
  const authed = verifyAdminToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value, password);

  if (!authed) {
    const { error } = await searchParams;
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-xl font-semibold">Admin stats</h1>
        <form action={loginAction} className="mt-6 flex flex-col gap-3">
          <label className="text-sm text-muted" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            className="border border-line bg-white px-3 py-2"
          />
          {error ? <p className="text-sm text-red-700">Wrong password.</p> : null}
          <button type="submit" className="bg-navy px-4 py-2 text-white">
            Sign in
          </button>
        </form>
      </main>
    );
  }

  const stats = await getAdminProductStats();
  const period = buildRows(stats.period);
  const lifetime = buildRows(stats.lifetime);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Admin stats</h1>
        <form action={logoutAction}>
          <button type="submit" className="border border-line px-3 py-1 text-sm">
            Log out
          </button>
        </form>
      </div>
      <p className="mt-1 text-sm text-muted">
        Storage: {stats.storage} · Updated {stats.updatedAt}
      </p>
      <StatsTables
        period={period}
        lifetime={lifetime}
        lifetimeAvailable={stats.lifetimeAvailable}
      />
    </main>
  );
}
