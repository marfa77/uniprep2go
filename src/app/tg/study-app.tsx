"use client";

import katex from "katex";
import "katex/dist/katex.min.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { StudyCard } from "@/lib/study/deck-store";
import { EXAM_PASS_CHECKOUT_BUTTON } from "@/lib/mock-exams/exam-pass-buyer";
import {
  AGAIN_REQUEUE_OFFSET,
  NEW_CARDS_PER_DAY,
  applyGrade,
  buildSession,
  chunkProgress,
  deckStats,
  isMastered,
  joinProgress,
  nowMinutes,
  type CardState,
  type Grade,
  type Progress,
} from "@/lib/study/scheduler";

/* ---------------- Telegram WebApp (subset) ---------------- */

type TgButton = {
  setText(t: string): void;
  show(): void;
  hide(): void;
  enable(): void;
  disable(): void;
  onClick(cb: () => void): void;
  offClick(cb: () => void): void;
};
type TgWebApp = {
  initData: string;
  platform: string;
  ready(): void;
  expand(): void;
  isVersionAtLeast(v: string): boolean;
  setHeaderColor?(c: string): void;
  setBackgroundColor?(c: string): void;
  disableVerticalSwipes?(): void;
  openLink(url: string): void;
  MainButton: TgButton;
  BackButton: Omit<TgButton, "setText" | "enable" | "disable">;
  HapticFeedback?: {
    impactOccurred(s: "light" | "medium" | "rigid" | "soft" | "heavy"): void;
    notificationOccurred(t: "success" | "warning" | "error"): void;
  };
  CloudStorage?: {
    getItems(keys: string[], cb: (err: unknown, values?: Record<string, string>) => void): void;
    setItem(key: string, value: string, cb?: (err: unknown, ok?: boolean) => void): void;
    removeItems(keys: string[], cb?: (err: unknown, ok?: boolean) => void): void;
  };
};

function getTg(): TgWebApp | null {
  if (typeof window === "undefined") return null;
  const tg = (window as unknown as { Telegram?: { WebApp?: TgWebApp } }).Telegram?.WebApp;
  return tg && tg.initData ? tg : null;
}

const MAX_CHUNKS = 12;

type CatalogDeck = {
  slug: string;
  title: string;
  cardCount: number;
  access: "full" | "preview";
  previewCount: number | null;
  examPassCheckoutUrl: string | null;
};

/* ---------------- Progress storage: Telegram CloudStorage + localStorage mirror ---------------- */

function cloudKeys(slug: string) {
  const base = `p_${slug.replace(/[^A-Za-z0-9_-]/g, "")}`.slice(0, 100);
  return { count: `${base}_n`, chunk: (i: number) => `${base}_${i}` };
}

function cloudGet(tg: TgWebApp, keys: string[]): Promise<Record<string, string>> {
  return new Promise((resolve) => {
    if (!tg.CloudStorage || !tg.isVersionAtLeast("6.9")) return resolve({});
    try {
      tg.CloudStorage.getItems(keys, (err, values) => resolve(err || !values ? {} : values));
    } catch {
      resolve({});
    }
  });
}

/** Keep the state with more reviews; it is the more recent one. */
function mergeProgress(a: Progress, b: Progress): Progress {
  const out: Progress = { ...a };
  for (const [id, s] of Object.entries(b)) {
    const cur = out[id];
    if (!cur || s[2] > cur[2] || (s[2] === cur[2] && s[0] > cur[0])) out[id] = s;
  }
  return out;
}

async function loadProgress(tg: TgWebApp | null, slug: string): Promise<Progress> {
  let local: Progress = {};
  try {
    local = joinProgress([localStorage.getItem(`study:${slug}`)]);
  } catch {
    /* storage blocked */
  }
  if (!tg) return local;
  const k = cloudKeys(slug);
  const head = await cloudGet(tg, [k.count]);
  const n = Math.min(MAX_CHUNKS, Number(head[k.count]) || 0);
  if (!n) return local;
  const keys = Array.from({ length: n }, (_, i) => k.chunk(i));
  const values = await cloudGet(tg, keys);
  return mergeProgress(local, joinProgress(keys.map((key) => values[key])));
}

function saveProgress(tg: TgWebApp | null, slug: string, progress: Progress) {
  try {
    localStorage.setItem(`study:${slug}`, JSON.stringify(progress));
  } catch {
    /* storage full or blocked */
  }
  if (!tg?.CloudStorage || !tg.isVersionAtLeast("6.9")) return;
  const k = cloudKeys(slug);
  const chunks = chunkProgress(progress).slice(0, MAX_CHUNKS);
  chunks.forEach((c, i) => tg.CloudStorage!.setItem(k.chunk(i), c));
  tg.CloudStorage.setItem(k.count, String(chunks.length));
}

/* ---------------- Helpers ---------------- */

function Formula({ tex }: { tex: string }) {
  const html = useMemo(
    () => katex.renderToString(tex, { displayMode: true, throwOnError: false, output: "html" }),
    [tex],
  );
  return <div className="sa-formula" dangerouslySetInnerHTML={{ __html: html }} />;
}

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

function untilText(minutes: number): string {
  if (minutes < 60) return `${Math.max(1, minutes)} min`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)} h`;
  return plural(Math.round(minutes / (60 * 24)), "day", "days");
}

type Deck = { slug: string; title: string; access: "full" | "preview"; total: number; cards: StudyCard[] };
type Screen = "home" | "session" | "summary";
type Tally = { know: number; again: number; fresh: number };

const SWIPE_THRESHOLD = 90;

/* ---------------- App ---------------- */

export function StudyApp() {
  // Script loads beforeInteractive, so Telegram.WebApp exists on first client render.
  const [tg] = useState<TgWebApp | null>(getTg);
  const [catalog, setCatalog] = useState<CatalogDeck[] | null>(null);
  const [deck, setDeck] = useState<Deck | null>(null);
  const [initData, setInitData] = useState("");
  const [licenseInput, setLicenseInput] = useState("");
  const [redeemBusy, setRedeemBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<Progress>({});
  const [screen, setScreen] = useState<Screen>("home");
  const [queue, setQueue] = useState<string[]>([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tally, setTally] = useState<Tally>({ know: 0, again: 0, fresh: 0 });
  const [now, setNow] = useState(() => nowMinutes());

  const loadDeck = useCallback(
    async (slug: string, init: string, app: TgWebApp | null) => {
      const res = await fetch("/api/study/deck", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initData: init, slug }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string } & Partial<Deck>;
      if (!res.ok || !data.ok || !data.cards) throw new Error(data.message || "Could not load the deck.");
      const loaded = data as Deck;
      setProgress(await loadProgress(app, loaded.slug));
      setDeck(loaded);
    },
    [],
  );

  /* Boot: Telegram setup, catalog, deck, progress. */
  useEffect(() => {
    const app = tg;
    if (app) {
      app.ready();
      app.expand();
      app.setHeaderColor?.("secondary_bg_color");
      app.setBackgroundColor?.("secondary_bg_color");
      if (app.isVersionAtLeast("7.7")) app.disableVerticalSwipes?.();
    }
    const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    const init = app?.initData || (isLocal ? "dev" : "");
    setInitData(init);
    (async () => {
      try {
        if (!init) throw new Error("Open this page from the UniPrep2Go bot in Telegram.");
        const catRes = await fetch("/api/study/catalog", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ initData: init }),
        });
        const cat = (await catRes.json()) as { ok: boolean; decks?: CatalogDeck[]; message?: string };
        if (!catRes.ok || !cat.ok || !cat.decks?.length) {
          throw new Error(cat.message || "Could not load decks.");
        }
        setCatalog(cat.decks);
        const param = new URLSearchParams(window.location.search).get("deck");
        const preferred =
          (param && cat.decks.some((d) => d.slug === param) ? param : null) ??
          cat.decks.find((d) => d.access === "full")?.slug ??
          cat.decks[0]?.slug;
        if (!preferred) throw new Error("No study decks are available yet.");
        await loadDeck(preferred, init, app);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not load the deck.");
      }
    })();
  }, [tg, loadDeck]);

  const currentCatalog = catalog?.find((d) => d.slug === deck?.slug) ?? null;
  const examPassCheckoutUrl = currentCatalog?.examPassCheckoutUrl ?? null;

  const switchDeck = useCallback(
    async (slug: string) => {
      if (!initData || slug === deck?.slug) return;
      setError(null);
      try {
        await loadDeck(slug, initData, tg);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not switch deck.");
      }
    },
    [deck?.slug, initData, loadDeck, tg],
  );

  const redeemKey = useCallback(async () => {
    if (!initData || !licenseInput.trim()) return;
    setRedeemBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/study/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initData, licenseKey: licenseInput.trim() }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string; deckSlug?: string };
      if (!res.ok || !data.ok) throw new Error(data.message || "Could not redeem key.");
      setLicenseInput("");
      const catRes = await fetch("/api/study/catalog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initData }),
      });
      const cat = (await catRes.json()) as { ok: boolean; decks?: CatalogDeck[] };
      if (cat.ok && cat.decks) setCatalog(cat.decks);
      if (data.deckSlug) await loadDeck(data.deckSlug, initData, tg);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not redeem key.");
    } finally {
      setRedeemBusy(false);
    }
  }, [initData, licenseInput, loadDeck, tg]);

  const cardById = useMemo(() => new Map(deck?.cards.map((c) => [c.id, c]) ?? []), [deck]);
  const ids = useMemo(() => deck?.cards.map((c) => c.id) ?? [], [deck]);
  const stats = useMemo(() => deckStats(ids, progress, now), [ids, progress, now]);
  const nextSession = useMemo(() => buildSession(ids, progress, now, NEW_CARDS_PER_DAY), [ids, progress, now]);

  const topics = useMemo(() => {
    const m = new Map<string, { total: number; seen: number; mastered: number }>();
    for (const c of deck?.cards ?? []) {
      const t = m.get(c.topic) ?? { total: 0, seen: 0, mastered: 0 };
      t.total++;
      const s = progress[c.id];
      if (s) t.seen++;
      if (isMastered(s)) t.mastered++;
      m.set(c.topic, t);
    }
    return [...m.entries()];
  }, [deck, progress]);

  const nextDueIn = useMemo(() => {
    const future = Object.entries(progress)
      .filter(([id]) => cardById.has(id))
      .map(([, s]) => s[0])
      .filter((d) => d > now);
    return future.length ? Math.min(...future) - now : null;
  }, [progress, cardById, now]);

  const start = useCallback(() => {
    const t = nowMinutes();
    setNow(t);
    const q = buildSession(ids, progress, t, NEW_CARDS_PER_DAY);
    if (!q.length) return;
    setQueue(q);
    setPos(0);
    setFlipped(false);
    setTally({ know: 0, again: 0, fresh: 0 });
    setScreen("session");
  }, [ids, progress]);

  const goHome = useCallback(() => {
    setNow(nowMinutes());
    setScreen("home");
  }, []);

  /* Persist after every change, debounced so a fast run of swipes writes CloudStorage once. */
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);
  useEffect(() => {
    if (!deck) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveProgress(tg, deck.slug, progressRef.current), 800);
    const flush = () => {
      if (document.visibilityState === "hidden") saveProgress(tg, deck.slug, progressRef.current);
    };
    document.addEventListener("visibilitychange", flush);
    return () => document.removeEventListener("visibilitychange", flush);
  }, [progress, deck, tg]);

  const grade = useCallback(
    (g: Grade) => {
      const id = queue[pos];
      if (!id) return;
      const t = nowMinutes();
      const prev: CardState | undefined = progress[id];
      setProgress((p) => ({ ...p, [id]: applyGrade(p[id], g, t) }));
      setTally((s) => ({
        know: s.know + (g === "know" ? 1 : 0),
        again: s.again + (g === "again" ? 1 : 0),
        fresh: s.fresh + (prev ? 0 : 1),
      }));
      tg?.HapticFeedback?.notificationOccurred(g === "know" ? "success" : "warning");
      let q = queue;
      if (g === "again") {
        q = [...queue];
        q.splice(Math.min(q.length, pos + 1 + AGAIN_REQUEUE_OFFSET), 0, id);
        setQueue(q);
      }
      setFlipped(false);
      if (pos + 1 >= q.length) {
        setNow(t);
        setScreen("summary");
      } else setPos(pos + 1);
    },
    [queue, pos, progress, tg],
  );

  /** Buttons and arrow keys fly the card off the same way a swipe does. */
  const animatedGrade = useCallback(
    (g: Grade) => {
      const el = document.querySelector("[data-swipe-card]");
      if (el) el.dispatchEvent(new CustomEvent("sa-grade", { detail: g }));
      else grade(g);
    },
    [grade],
  );

  /* Telegram MainButton / BackButton follow the screen. */
  useEffect(() => {
    if (!tg || !deck) return;
    const main = tg.MainButton;
    const back = tg.BackButton;
    let onMain: (() => void) | null = null;
    if (screen === "home" && nextSession.length) {
      main.setText(`Start session · ${plural(nextSession.length, "card", "cards")}`);
      onMain = start;
    } else if (screen === "summary") {
      main.setText(nextSession.length ? "Continue" : "Done");
      onMain = nextSession.length ? start : goHome;
    }
    if (onMain) {
      main.onClick(onMain);
      main.enable();
      main.show();
    } else main.hide();
    if (screen === "session") {
      back.onClick(goHome);
      back.show();
    } else back.hide();
    return () => {
      if (onMain) main.offClick(onMain);
      back.offClick(goHome);
    };
  }, [tg, deck, screen, nextSession.length, start, goHome]);

  if (error) {
    return (
      <div className="sa">
        <div className="sa-center">
          <h2>Can’t open the cards</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!deck) {
    return (
      <div className="sa" aria-busy="true">
        <div className="sa-home">
          <div className="sa-skel" style={{ width: "30%" }} />
          <div className="sa-skel" style={{ width: "60%", height: 26, marginTop: 10 }} />
          <div className="sa-skel" style={{ height: 76, marginTop: 20, borderRadius: 12 }} />
          <div className="sa-skel" style={{ height: 260, marginTop: 30, borderRadius: 12 }} />
        </div>
      </div>
    );
  }

  if (screen === "session") {
    const card = cardById.get(queue[pos]);
    const after = cardById.get(queue[pos + 1]);
    if (!card) return null;
    return (
      <div className="sa">
        <div className="sa-top">
          <div className="sa-progress" aria-hidden>
            <i style={{ width: `${(pos / queue.length) * 100}%` }} />
          </div>
          <span className="sa-left">
            {pos + 1} / {queue.length}
          </span>
        </div>
        <div className="sa-stage">
          {after ? (
            <div className="sa-card behind" aria-hidden>
              <div className="sa-card-head">
                <span>{after.topic}</span>
              </div>
            </div>
          ) : null}
          <SwipeCard
            key={`${card.id}-${pos}`}
            card={card}
            isNew={!progress[card.id]}
            flipped={flipped}
            onFlip={() => {
              setFlipped(true);
              tg?.HapticFeedback?.impactOccurred("light");
            }}
            onGrade={grade}
          />
        </div>
        <SessionActions flipped={flipped} onFlip={() => setFlipped(true)} onGrade={animatedGrade} />
        {!tg ? (
          <div className="sa-how" style={{ textAlign: "center", margin: "0 0 10px" }}>
            <button type="button" className="sa-link" onClick={goHome}>
              End session
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  if (screen === "summary") {
    return (
      <div className="sa">
        <div className="sa-center">
          <h2>Session done</h2>
          <p>
            {nextSession.length
              ? `${plural(nextSession.length, "card is", "cards are")} ready if you want to keep going.`
              : nextDueIn !== null
                ? `Next review in ${untilText(nextDueIn)}. Cards you knew come back later, so short daily sessions work best.`
                : "You have seen every card in this deck."}
          </p>
          <div className="sa-sum">
            <div>
              <b>{tally.know}</b>
              <span>Knew</span>
            </div>
            <div>
              <b>{tally.again}</b>
              <span>Again</span>
            </div>
            <div>
              <b>{tally.fresh}</b>
              <span>New cards</span>
            </div>
          </div>
        </div>
        {!tg ? (
          <div className="sa-cta">
            <button type="button" className="sa-btn" onClick={nextSession.length ? start : goHome}>
              {nextSession.length ? "Continue" : "Done"}
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  /* Home */
  const preview = deck.access === "preview";
  return (
    <div className="sa">
      <div className="sa-home">
        <div className="sa-kicker">Flashcards</div>
        <h1 className="sa-title">{deck.title}</h1>

        <div className="sa-stats">
          <div>
            <b>{stats.due}</b>
            <span>Due now</span>
          </div>
          <div>
            <b>{stats.fresh}</b>
            <span>New</span>
          </div>
          <div>
            <b>{stats.mastered}</b>
            <span>Mastered</span>
          </div>
        </div>

        {catalog && catalog.length > 1 ? (
          <div className="sa-section">Your decks</div>
        ) : null}
        {catalog && catalog.length > 1 ? (
          <div className="sa-list">
            {catalog.map((d) => (
              <button
                key={d.slug}
                type="button"
                className="sa-topic sa-deck-pick"
                onClick={() => void switchDeck(d.slug)}
              >
                <div className="sa-topic-row">
                  <span>{d.title}</span>
                  <span>{d.access === "full" ? "Owned" : "Preview"}</span>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {preview ? (
          <div className="sa-note">
            <strong>
              Preview: {deck.cards.length} of {deck.total} cards.
            </strong>{" "}
            Three cards from each topic. Exam Pass unlocks all {deck.total} in Telegram and on the site.{" "}
            {examPassCheckoutUrl ? (
              <button
                type="button"
                className="sa-link"
                onClick={() =>
                  tg ? tg.openLink(examPassCheckoutUrl) : window.open(examPassCheckoutUrl, "_blank")
                }
              >
                {EXAM_PASS_CHECKOUT_BUTTON}
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="sa-note">
          <p className="sa-redeem-label">Have an Exam Pass key?</p>
          <input
            className="sa-redeem-input"
            placeholder="UNIPREP-EXAM-…"
            value={licenseInput}
            onChange={(e) => setLicenseInput(e.target.value)}
          />
          <button type="button" className="sa-link" disabled={redeemBusy} onClick={() => void redeemKey()}>
            {redeemBusy ? "Checking…" : "Link key"}
          </button>
        </div>

        {!nextSession.length ? (
          <div className="sa-note">
            <strong>All caught up.</strong>{" "}
            {nextDueIn !== null ? `Next review in ${untilText(nextDueIn)}.` : "Nothing left to study in this deck."}
          </div>
        ) : null}

        <div className="sa-section">Topics</div>
        <div className="sa-list">
          {topics.map(([name, t]) => (
            <div className="sa-topic" key={name}>
              <div className="sa-topic-row">
                <span>{name}</span>
                <span>
                  {t.seen} / {t.total}
                </span>
              </div>
              <div className="sa-bar" aria-hidden>
                <i className="seen" style={{ width: `${(t.seen / t.total) * 100}%` }} />
                <i className="mastered" style={{ width: `${(t.mastered / t.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="sa-legend">
          <span className="seen">Studied</span>
          <span>Mastered (21+ day interval)</span>
        </div>

        <p className="sa-how">
          Tap a card to see the answer. Swipe right if you knew it, left to see it again. Each session takes cards
          that are due plus up to {NEW_CARDS_PER_DAY} new ones. Progress is saved to your Telegram account.
        </p>
      </div>
      {!tg ? (
        <div className="sa-cta">
          <button type="button" className="sa-btn" disabled={!nextSession.length} onClick={start}>
            {nextSession.length ? `Start session · ${plural(nextSession.length, "card", "cards")}` : "All caught up"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- Session pieces ---------------- */

function SessionActions({
  flipped,
  onFlip,
  onGrade,
}: {
  flipped: boolean;
  onFlip: () => void;
  onGrade: (g: Grade) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!flipped && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        onFlip();
      } else if (flipped && e.key === "ArrowRight") onGrade("know");
      else if (flipped && e.key === "ArrowLeft") onGrade("again");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipped, onFlip, onGrade]);

  if (!flipped) {
    return (
      <div className="sa-actions one">
        <button type="button" className="sa-btn" onClick={onFlip}>
          Show answer
        </button>
      </div>
    );
  }
  return (
    <div className="sa-actions">
      <button type="button" className="sa-act again" onClick={() => onGrade("again")}>
        Again <small>swipe left</small>
      </button>
      <button type="button" className="sa-act know" onClick={() => onGrade("know")}>
        Know <small>swipe right</small>
      </button>
    </div>
  );
}

export function SwipeCard({
  card,
  isNew,
  flipped,
  onFlip,
  onGrade,
}: {
  card: StudyCard;
  isNew: boolean;
  flipped: boolean;
  onFlip: () => void;
  onGrade: (g: Grade) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const knowRef = useRef<HTMLDivElement>(null);
  const againRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; dx: number; id: number; horizontal: boolean | null } | null>(null);
  const flying = useRef(false);

  const paint = (dx: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = dx ? `translateX(${dx}px) rotate(${dx / 22}deg)` : "";
    if (knowRef.current) knowRef.current.style.opacity = String(Math.max(0, Math.min(1, dx / SWIPE_THRESHOLD)));
    if (againRef.current) againRef.current.style.opacity = String(Math.max(0, Math.min(1, -dx / SWIPE_THRESHOLD)));
  };

  const fly = (g: Grade) => {
    const el = ref.current;
    if (!el || flying.current) return;
    flying.current = true;
    const dir = g === "know" ? 1 : -1;
    el.classList.remove("settle");
    el.classList.add("fly");
    el.style.transform = `translateX(${dir * window.innerWidth * 1.1}px) rotate(${dir * 14}deg)`;
    el.style.opacity = "0";
    window.setTimeout(() => onGrade(g), 220);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (flying.current || e.button > 0) return;
    drag.current = { x: e.clientX, y: e.clientY, dx: 0, id: e.pointerId, horizontal: null };
    ref.current?.classList.remove("settle");
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (d.horizontal === null && Math.hypot(dx, dy) > 8) {
      d.horizontal = Math.abs(dx) > Math.abs(dy);
      if (d.horizontal) ref.current?.setPointerCapture(e.pointerId);
    }
    if (!d.horizontal || !flipped) return;
    d.dx = dx;
    paint(dx);
  };

  const end = (e: React.PointerEvent, cancelled: boolean) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    if (!cancelled && d.horizontal === null && !flipped) {
      onFlip();
      return;
    }
    if (flipped && !cancelled && Math.abs(d.dx) >= SWIPE_THRESHOLD) {
      fly(d.dx > 0 ? "know" : "again");
      return;
    }
    ref.current?.classList.add("settle");
    paint(0);
  };

  // Buttons and arrow keys animate the same way as a swipe.
  const gradeRef = useRef(fly);
  useEffect(() => {
    gradeRef.current = fly;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e: Event) => gradeRef.current((e as CustomEvent<Grade>).detail);
    el.addEventListener("sa-grade", handler);
    return () => el.removeEventListener("sa-grade", handler);
  }, []);

  return (
    <div
      ref={ref}
      className={`sa-card${flipped ? " flipped" : ""}`}
      data-swipe-card
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => end(e, false)}
      onPointerCancel={(e) => end(e, true)}
      role="group"
      aria-label={flipped ? "Card with answer. Swipe right if you knew it, left to see it again." : "Card. Tap to show the answer."}
    >
      <div ref={againRef} className="sa-stamp again" aria-hidden>
        Again
      </div>
      <div ref={knowRef} className="sa-stamp know" aria-hidden>
        Know
      </div>
      <div className="sa-card-head">
        <span>{card.topic}</span>
        <span>{isNew ? "New" : "Review"}</span>
      </div>
      <div className="sa-card-body">
        <div className="sa-front">{card.front}</div>
        {flipped ? (
          <div className="sa-answer">
            <div>{card.back}</div>
            {card.formula ? <Formula tex={card.formula} /> : null}
            {card.example ? (
              <div className="sa-extra">
                <h4>Example</h4>
                <p>{card.example}</p>
              </div>
            ) : null}
            {card.mistake ? (
              <div className="sa-extra">
                <h4>Common mistake</h4>
                <p>{card.mistake}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {!flipped ? <div className="sa-tap">Tap to show the answer</div> : null}
    </div>
  );
}
