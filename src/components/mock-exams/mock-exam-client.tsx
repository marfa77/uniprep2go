"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { PublicMockQuestion } from "@/lib/mock-exams/public-question";
import type { MockAccessState, MockExamConfig, MockReport } from "@/lib/mock-exams/types";
import { getMockCta } from "@/lib/mock-exams/mock-cta";
import {
  UNLIMITED_MOCK_PASS_ATTEMPTS,
  isUnlimitedMockPassBalance,
} from "@/lib/mock-exams/mock-pass-buyer";
import { fireFreeTestStartGtag } from "@/lib/gtag";
import {
  ExamPassCheckoutCta,
  type ExamPassAccessUi,
} from "@/components/checkout/exam-pass-access-cta";
import { examPassOfferFor } from "@/lib/mock-exams/exam-pass-buyer";
import { examPassCheckoutButtonLabelForMock } from "@/lib/mock-exams/checkout-cta-labels";
import { fetchClientProductAccess, notifyProductAccessRefresh } from "@/lib/mock-exams/client-access";
import type { MockExamCheckoutLinks } from "@/lib/payments-client-checkout";
import {
  browserStorage,
  freeAttemptInProgress,
  isFreeAttemptConsumed,
  markFreeAttemptCompleted,
  markFreeAttemptStarted,
  readFreeAttempt,
  writeFreeAttempt,
  type FreeAttemptDraft,
  type FreeAttemptRecord,
} from "@/lib/mock-exams/free-attempt";
import { interpretFreeStartHttp } from "@/lib/mock-exams/free-attempt-ip";
import type { MockSessionMode } from "@/lib/mock-exams/session-mode";
import { createAttemptSeed } from "@/lib/mock-exams/scoring";
import {
  freeDiagnosticConfig,
  hasShortFreeDiagnostic,
  resolveFreeQuestionCount,
} from "@/lib/mock-exams/free-diagnostic";
import { freePreviewAttemptSeed } from "@/lib/mock-exams/free-preview";
import { buildResultUpsell, type OfficialPassLine } from "@/lib/mock-exams/result-upsell";
import { writeBankHandoff, readBankHandoff } from "./bank-handoff";
import { writeBankWindow, type CachedBankWindow } from "./bank-window-cache";
import { MockPassKeyForm } from "./mock-pass-key-form";
import { MockPassPaywallModal } from "./mock-pass-paywall";
import { FullBankBuyCta } from "./full-bank-buy-cta";
import {
  DEMAND_EXAM_PASS_ACTIVE_EVENT,
  readDemandExamPassActive,
} from "@/lib/mock-exams/gulf-demand-exam-pass";
import { MockInterestCta } from "./mock-interest-cta";
import type { PassPackCheckout } from "./mock-result-upsell";
import { PostMockOfferBlock } from "./postmock-offer-block";
import type { ActivePostmockOffer } from "@/lib/postmock-offer/client";
import { isActivePostmockOffer, resultsExamPassCheckout } from "@/lib/postmock-offer/results-exam-pass-cta";
import type { LinkedDeckCheckout } from "./mock-report-handoff";
import type { MockCompanionCheckout } from "./mock-companion-decks-panel";

const MockRunner = dynamic(
  () => import("./mock-runner").then((mod) => mod.MockRunner),
  { ssr: false },
);
const MockReportPanel = dynamic(
  () => import("./mock-report").then((mod) => mod.MockReportPanel),
  { ssr: false },
);
import { MockResultUpsell } from "./mock-result-upsell";
import { PracticeStart, type PracticeIntro } from "./practice-start";
import { PracticeResults } from "./practice-results";
import { CertificateEarnedCard } from "@/components/certificates/certificate-earned-card";
import type { CertificateClaim } from "@/lib/certificates/certificate";
import { getCertificateCopy } from "@/lib/certificates/certificate-copy";
import {
  setClarityMockExamTag,
  setClarityMockState,
  trackClarityMockFunnelEvent,
} from "@/lib/clarity-mock";
import { trackMockEvent } from "./mock-analytics";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  MockFocusScrollContext,
  mockFocusScrollResetKey,
  resetMockFocusScroll,
  type MockRunnerPhase,
} from "./mock-focus-scroll";
import { createPortal } from "react-dom";
import { parseMockSessionMode } from "@/lib/mock-exams/session-mode";
import { getOrCreateVisitorId } from "@/lib/visitor-id";
import { getMockLandingCopy } from "@/lib/mock-exams/mock-landing-copy";
import { getMockResultCopy } from "@/lib/mock-exams/mock-result-copy";
import { mockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale";
import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";
import { getCivicChromeCopy } from "@/lib/mock-exams/civic-mock-chrome-copy";
import { getCivicSiteNavCopy } from "@/lib/mock-exams/civic-mock-site-nav-copy";
import { getCivicPageEnrichmentCopy } from "@/lib/mock-exams/civic-mock-page-enrichment-copy";
import { getCivicMockFlowCopy } from "@/lib/mock-exams/civic-mock-flow-copy";
import {
  civicExamPassActiveDisplayLabel,
  resolveCivicClientErrorMessage,
} from "@/lib/mock-exams/civic-mock-client-error-locale";
import { civicMockPageUiLocale } from "@/lib/mock-exams/civic-mock-ui-slugs";
import {
  civicDisplayExamBody,
  civicDisplayTopicLabel,
  civicLocalizedTopicLabels,
} from "@/lib/mock-exams/civic-mock-display-labels";
import {
  isMockStartInteractiveReady,
  resolveMockStartDecision,
  shouldLockMockStart,
} from "@/lib/mock-exams/mock-start-interactive";

type Screen = "landing" | "exam" | "results";

/** Stable placeholder while grade API runs — avoids exam UI → results layout jump. */
function MockGradingPlaceholder({ statusMessage }: { statusMessage: string }) {
  return (
    <div
      className="space-y-6 px-4 py-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-6"
      role="status"
      aria-live="polite"
    >
      <p className="text-sm font-medium text-[#5f5749]">{statusMessage}</p>
      <div className="space-y-6" aria-hidden>
        <div className="h-36 rounded-2xl border border-[#18140f]/10 bg-[#fffaf0]/90 sm:h-44" />
        <div className="h-52 rounded-2xl border border-[#18140f]/10 bg-[#fffaf0]/90 sm:h-60" />
      </div>
    </div>
  );
}

function MockFocusShell({
  children,
  scrollResetKey,
  focusTargetId,
}: {
  children: ReactNode;
  scrollResetKey: string;
  focusTargetId?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollApi = useMemo(
    () => ({
      resetScroll: (options?: { focusTargetId?: string }) => {
        resetMockFocusScroll(scrollRef.current, options);
      },
    }),
    [],
  );

  // Marks an open session so the landing and footer behind it are hidden (globals.css).
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mockSession = "active";
    return () => {
      delete root.dataset.mockSession;
    };
  }, []);

  useEffect(() => {
    scrollApi.resetScroll(focusTargetId ? { focusTargetId } : undefined);
  }, [focusTargetId, scrollApi, scrollResetKey]);

  // Portaled out of #main-content so the landing page (and its list-price deck CTAs) can be
  // display:none while the session or result is open.
  return createPortal(
    <MockFocusScrollContext.Provider value={scrollApi}>
      <div
        ref={scrollRef}
        className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[#f7f3ea]"
        data-mock-focus-scroll
      >
        <div className="mx-auto min-h-full w-full max-w-4xl">{children}</div>
      </div>
    </MockFocusScrollContext.Provider>,
    document.body,
  );
}

export type MockExamClientProps = {
  config: MockExamConfig;
  practice?: PracticeIntro;
  /** Server-side signal that a runnable bank exists — not the bank payload. */
  hasQuestionBank: boolean;
  accessState: MockAccessState;
  linkedCheckout: LinkedDeckCheckout | null;
  companionCheckouts?: MockCompanionCheckout[];
  /** Resolved on the server — avoids pulling the full deck catalog into the client bundle. */
  linkedDeckShortName?: string;
  runnable: boolean;
  /** From `?mode=learn`; default exam. */
  initialMode?: MockSessionMode;
  /** Server kill switch (MOCK_PAYWALL=off) — when false every attempt is free. */
  paywallEnabled?: boolean;
  /** Concrete published pass line from exam facts, for the result screen. */
  officialPass?: OfficialPassLine;
  linkedDeckCardCount?: number;
  linkedDeckPriceLabel?: string;
  /** Result-screen-only deck discount (promo URL + discounted price). */
  linkedDeckOffer?: { checkoutUrl: string; priceLabel: string; percentOff: number };
  /** Anki + PDF Pass Pack checkout when sold for this exam. */
  packCheckout?: PassPackCheckout | null;
  packShortName?: string;
  packPriceLabel?: string;
  packSavingsNote?: string;
} & MockExamCheckoutLinks;

function scrollWindowToTop() {
  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
}

type PassStatus = { loaded: boolean; hasPass: boolean; remaining: number; granted: number };

/** Sibling length options for the SIE pair (full vs quick). */
const mockLengthAlternates: Partial<
  Record<string, { href: string; label: string }>
> = {
  "sie-full-mock": {
    href: "/mock-exams/sie-quick-diagnostic",
    label: "Prefer 25 questions? Start the 35-minute quick diagnostic →",
  },
  "sie-quick-diagnostic": {
    href: "/mock-exams/sie-full-mock",
    label: "Want the full exam feel? Take the 75-question / 105-minute mock →",
  },
};

async function fetchSessionQuestionsOnce(
  slug: string,
  attemptSeed: string,
  free: boolean,
  uiLocale?: MockRunnerUiLocale,
): Promise<
  | { ok: true; questions: PublicMockQuestion[] }
  | { ok: false; message: string; retryable: boolean }
> {
  const res = await fetch(`/api/mock-exams/${slug}/session/questions`, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ attemptSeed, free }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    message?: string;
    code?: string;
    questions?: PublicMockQuestion[];
  };
  if (!res.ok || !data.ok || !data.questions?.length) {
    const retryable = res.status === 403 || data.code === "forbidden";
    return {
      ok: false,
      message: resolveCivicClientErrorMessage(uiLocale, {
        kind: "session_load",
        code: data.code,
        message: data.message,
      }),
      retryable,
    };
  }
  return { ok: true, questions: data.questions };
}

async function fetchSessionQuestions(
  slug: string,
  attemptSeed: string,
  free: boolean,
  uiLocale?: MockRunnerUiLocale,
): Promise<{ ok: true; questions: PublicMockQuestion[] } | { ok: false; message: string }> {
  const first = await fetchSessionQuestionsOnce(slug, attemptSeed, free, uiLocale);
  if (first.ok) return first;
  if (!first.retryable) {
    return { ok: false, message: first.message };
  }
  await new Promise((resolve) => window.setTimeout(resolve, 120));
  const second = await fetchSessionQuestionsOnce(slug, attemptSeed, free, uiLocale);
  if (second.ok) return second;
  return { ok: false, message: second.message };
}

export function MockExamClient({
  config,
  practice,
  hasQuestionBank,
  accessState,
  linkedCheckout,
  companionCheckouts = [],
  linkedDeckShortName,
  runnable,
  initialMode = "exam",
  paywallEnabled = false,
  officialPass,
  linkedDeckCardCount,
  linkedDeckPriceLabel,
  linkedDeckOffer,
  packCheckout = null,
  packShortName,
  packPriceLabel,
  packSavingsNote,
  mockPassCheckoutUrl,
  examPassCheckoutUrl,
  skuFullyOwned: initialExamPassOwned,
  useStripeCheckout,
}: MockExamClientProps) {
  const mockCheckoutLinks = {
    mockPassCheckoutUrl,
    examPassCheckoutUrl,
    skuFullyOwned: initialExamPassOwned,
    useStripeCheckout,
  };
  const civicPageLocale = civicMockPageUiLocale(config.slug);
  const civicPageEnrichment = civicPageLocale
    ? getCivicPageEnrichmentCopy(civicPageLocale)
    : null;
  const civicHaveKeySummary = civicPageEnrichment?.haveActivationKey;
  const resolvedInitialMode = initialMode === "learn" ? "learn" : "exam";
  const [screen, setScreen] = useState<Screen>("landing");
  const [runnerPhase, setRunnerPhase] = useState<MockRunnerPhase>("question");
  const [selectedMode, setSelectedMode] = useState<MockSessionMode>(resolvedInitialMode);
  const [sessionMode, setSessionMode] = useState<MockSessionMode>(resolvedInitialMode);
  const [attemptSeed, setAttemptSeed] = useState<string>("");
  const [sessionFree, setSessionFree] = useState(false);
  const [report, setReport] = useState<MockReport | null>(null);
  const [freeAttempt, setFreeAttempt] = useState<FreeAttemptRecord | null>(null);
  const [accessHydrated, setAccessHydrated] = useState(false);
  const [pass, setPass] = useState<PassStatus>({
    loaded: !paywallEnabled,
    hasPass: false,
    remaining: 0,
    granted: 0,
  });
  const [startBusy, setStartBusy] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [bankUnlocked, setBankUnlocked] = useState(false);
  const [examPassUnlocked, setExamPassUnlocked] = useState(
    () =>
      Boolean(initialExamPassOwned) ||
      (config.fullBankWaitlist === true && readDemandExamPassActive(config.slug)),
  );
  const [bankTopicLine, setBankTopicLine] = useState("");
  const [paywallPlacement, setPaywallPlacement] = useState<"landing" | "retake">("landing");
  const [pendingStartMode, setPendingStartMode] = useState<MockSessionMode | null>(null);
  const [sessionQuestions, setSessionQuestions] = useState<PublicMockQuestion[] | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [grading, setGrading] = useState(false);
  const [sessionDraft, setSessionDraft] = useState<FreeAttemptDraft | undefined>(undefined);
  const [certificateClaim, setCertificateClaim] = useState<CertificateClaim | null>(null);
  const [postmockOffer, setPostmockOffer] = useState<ActivePostmockOffer | null>(null);
  const [postmockBuyerEmail, setPostmockBuyerEmail] = useState<string | null>(null);
  const [interactiveReady, setInteractiveReady] = useState(false);
  const [pendingHeroStart, setPendingHeroStart] = useState(false);
  const startInFlightRef = useRef(false);
  const pendingHeroStartRef = useRef(false);

  const uiLocale = mockRunnerUiLocale(config.slug);
  const flowCopy = uiLocale !== "en" ? getCivicMockFlowCopy(uiLocale) : null;
  const civicChrome = uiLocale !== "en" ? getCivicChromeCopy(uiLocale) : null;
  const landingCopy = useMemo(() => getMockLandingCopy(uiLocale), [uiLocale]);

  const mockFocusScrollKey = useMemo(
    () => mockFocusScrollResetKey(screen, runnerPhase),
    [runnerPhase, screen],
  );
  const cta = getMockCta(accessState);

  const persistFreeDraft = useCallback(
    (draft: FreeAttemptDraft) => {
      if (!sessionFree || !paywallEnabled) return;
      const storage = browserStorage();
      const current = readFreeAttempt(storage);
      if (!current || current.slug !== config.slug || current.completed) return;
      const next: FreeAttemptRecord = {
        ...current,
        slug: config.slug,
        mode: sessionMode,
        attemptSeed: attemptSeed || current.attemptSeed,
        draft,
      };
      writeFreeAttempt(storage, next);
      setFreeAttempt(next);
    },
    [attemptSeed, config.slug, paywallEnabled, sessionFree, sessionMode],
  );

  const refreshPassStatus = useCallback(async () => {
    const snapshot = await fetchClientProductAccess(paywallEnabled, config.slug);
    if (paywallEnabled) {
      setPass({
        loaded: snapshot.loaded,
        hasPass: snapshot.mockPassHasSession || snapshot.examPassUnlocked,
        remaining: snapshot.examPassUnlocked
          ? UNLIMITED_MOCK_PASS_ATTEMPTS
          : snapshot.mockPassRemaining,
        granted: snapshot.examPassUnlocked
          ? UNLIMITED_MOCK_PASS_ATTEMPTS
          : snapshot.mockPassGranted,
      });
    }
    setBankUnlocked(snapshot.bankPassUnlocked);
    setExamPassUnlocked(
      snapshot.examPassUnlocked ||
        (config.fullBankWaitlist === true && readDemandExamPassActive(config.slug)),
    );
  }, [config.slug, config.fullBankWaitlist, paywallEnabled]);

  const examPassAccessUi: ExamPassAccessUi = { examPassActive: examPassUnlocked };

  useEffect(() => {
    if (config.fullBankWaitlist !== true) return;
    const syncDemandPass = () => {
      if (readDemandExamPassActive(config.slug)) setExamPassUnlocked(true);
    };
    syncDemandPass();
    window.addEventListener(DEMAND_EXAM_PASS_ACTIVE_EVENT, syncDemandPass);
    return () => window.removeEventListener(DEMAND_EXAM_PASS_ACTIVE_EVENT, syncDemandPass);
  }, [config.fullBankWaitlist, config.slug]);

  useEffect(() => {
    trackMockEvent({
      name: "mock_landing_view",
      deckSlug: config.linkedDeckSlug,
      mockSlug: config.slug,
      source: `mock:${config.slug}:landing`,
    });
  }, [config.linkedDeckSlug, config.slug]);

  useEffect(() => {
    const mode = parseMockSessionMode(new URLSearchParams(window.location.search).get("mode"));
    if (mode === "learn") {
      setSelectedMode("learn");
      setSessionMode("learn");
    }
  }, []);

  useEffect(() => {
    setFreeAttempt(readFreeAttempt(browserStorage()));
    setAccessHydrated(true);
    void refreshPassStatus();
  }, [refreshPassStatus]);

  useEffect(() => {
    if (!accessHydrated) {
      setInteractiveReady(false);
      return;
    }
    if (paywallEnabled && !pass.loaded) {
      setInteractiveReady(false);
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setInteractiveReady(true));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [accessHydrated, pass.loaded, paywallEnabled]);

  useEffect(() => {
    if (screen !== "results" && !paywallOpen) return;
    const handoff = readBankHandoff(config.slug);
    void fetch(`/api/mock-exams/${config.slug}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topicIds: handoff.repairTopicIds,
        excludeIds: handoff.questionIds,
        seenIds: handoff.questionIds,
        offset: 0,
        limit: 20,
        focusTopicId: null,
      }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          unlocked?: boolean;
          bankSize?: number;
          orderSize?: number;
          cards?: CachedBankWindow["cards"];
        };
        if (!res.ok || !data.ok || !data.cards?.length) return;
        writeBankWindow(config.slug, {
          unlocked: Boolean(data.unlocked),
          bankSize: data.bankSize ?? 0,
          orderSize: data.orderSize ?? 0,
          cards: data.cards,
        });
      })
      .catch(() => undefined);
  }, [config.slug, paywallOpen, screen]);

  useEffect(() => {
    const ids = readBankHandoff(config.slug).repairTopicIds;
    const labels = ids
      .map((id) => config.topics.find((topic) => topic.id === id)?.label)
      .filter((label): label is string => Boolean(label));
    setBankTopicLine(labels.join(", "));
  }, [config.slug, config.topics, screen, paywallOpen]);

  useEffect(() => {
    setClarityMockExamTag(config.slug);
    if (screen === "landing") {
      setClarityMockState("landing");
    } else if (screen === "exam") {
      setClarityMockState("in_test");
    } else if (screen === "results") {
      setClarityMockState("results");
    }
  }, [config.slug, screen]);

  // Focus shell covers the SEO page — lock background scroll while in session/results.
  useEffect(() => {
    if (screen === "landing") {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [screen]);

  const enterSession = useCallback(
    async (
      mode: MockSessionMode,
      source: string,
      free = false,
      options?: { seed?: string; draft?: FreeAttemptDraft; resume?: boolean },
    ) => {
      const seed = options?.seed?.trim() || createAttemptSeed();
      setSessionFree(free);
      setSessionMode(mode);
      setSelectedMode(mode);
      setAttemptSeed(seed);
      setSessionDraft(options?.draft);
      setReport(null);
      setPaywallOpen(false);
      setPendingStartMode(null);
      setSessionQuestions(null);
      setSessionLoading(true);
      setRunnerPhase("question");
      setScreen("exam");

      const loaded = await fetchSessionQuestions(config.slug, seed, free, uiLocale);
      setSessionLoading(false);
      if (!loaded.ok) {
        setStartError(loaded.message);
        setScreen("landing");
        return;
      }
      setSessionQuestions(loaded.questions);

      trackMockEvent({
        name: "mock_started",
        deckSlug: config.linkedDeckSlug,
        mockSlug: config.slug,
        source,
      });
      trackClarityMockFunnelEvent("mock_started");
      setClarityMockState("in_test");
      setClarityMockExamTag(config.slug);
      if (free && !options?.resume) {
        trackMockEvent({
          name: "free_test_start",
          deckSlug: config.linkedDeckSlug,
          mockSlug: config.slug,
          source: `mock:${config.slug}:free_test_start`,
        });
        fireFreeTestStartGtag(config.slug);
      }
    },
    [config.linkedDeckSlug, config.slug, uiLocale],
  );

  const freeIsShort = hasShortFreeDiagnostic(config);
  const freeConfig = useMemo(() => freeDiagnosticConfig(config), [config]);
  const sessionConfig = sessionFree ? freeConfig : config;

  const startDecision = resolveMockStartDecision({
    accessHydrated,
    paywallEnabled,
    passLoaded: pass.loaded,
    freeAttemptUsed: isFreeAttemptConsumed(freeAttempt),
    remaining: pass.remaining,
    hasPassSession: pass.hasPass,
    granted: pass.granted,
    examPassUnlocked,
  });
  const needsPaywall = startDecision === "paywall";
  const startInteractiveReady = isMockStartInteractiveReady({
    accessHydrated,
    paywallEnabled,
    passLoaded: pass.loaded,
  });
  const startLocked = shouldLockMockStart({
    interactiveReady,
    startBusy,
    hasQuestionBank,
  });

  function openPaywall(placement: "landing" | "retake", mode?: MockSessionMode) {
    setPaywallPlacement(placement);
    setPendingStartMode(mode ?? selectedMode);
    setPaywallOpen(true);
  }

  async function startMock(
    mode: MockSessionMode,
    placement: "landing" | "retake",
    remainingOverride?: number,
  ) {
    if (shouldLockMockStart({ interactiveReady, startBusy, hasQuestionBank })) {
      return;
    }
    startInFlightRef.current = true;
    setStartError(null);
    const storage = browserStorage();
    const recorded = readFreeAttempt(storage);
    const inProgress =
      paywallEnabled && freeAttemptInProgress(recorded, config.slug) ? recorded : null;
    const decision = resolveMockStartDecision({
      accessHydrated,
      paywallEnabled,
      passLoaded: pass.loaded,
      freeAttemptUsed: isFreeAttemptConsumed(recorded),
      remaining: remainingOverride ?? pass.remaining,
      hasPassSession: pass.hasPass,
      granted: pass.granted,
      examPassUnlocked,
    });
    if (decision === "pending") {
      startInFlightRef.current = false;
      return;
    }

    if (decision === "open") {
      try {
        await enterSession(mode, `mock:${config.slug}:start:${mode}`);
      } finally {
        startInFlightRef.current = false;
      }
      return;
    }

    if (decision === "free") {
      setStartBusy(true);
      let resume = Boolean(inProgress);
      try {
        const res = await fetch("/api/mock-exams/free-start", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mockSlug: config.slug, mode }),
        });
        const data = (await res.json().catch(() => ({}))) as { code?: string; resume?: boolean };
        if (data.resume === true) {
          resume = true;
        }
        if (interpretFreeStartHttp(res.status, data.code) === "paywall") {
          // Legacy IP gate — treat as allowed; server no longer returns free_used.
          resume = Boolean(inProgress);
        }
      } catch {
        // Store unreachable — keep the browser token. A second network still needs the server.
      } finally {
        setStartBusy(false);
      }
      const seed =
        resume && inProgress?.attemptSeed
          ? inProgress.attemptSeed
          : freePreviewAttemptSeed(config.slug);
      const startedAt = inProgress?.at ?? new Date().toISOString();
      const record: FreeAttemptRecord = {
        slug: config.slug,
        mode,
        at: startedAt,
        completed: false,
        attemptSeed: seed,
        draft: resume ? inProgress?.draft : undefined,
      };
      markFreeAttemptStarted(storage, record);
      setFreeAttempt(record);
      const source = resume
        ? `mock:${config.slug}:start:${mode}:free_resume`
        : `mock:${config.slug}:start:${mode}:free`;
      try {
        await enterSession(mode, source, true, {
          seed,
          draft: record.draft,
          resume,
        });
      } finally {
        startInFlightRef.current = false;
      }
      return;
    }

    setFreeAttempt(recorded);
    if (decision === "paywall" && pass.loaded) {
      startInFlightRef.current = false;
      openPaywall(placement, mode);
      return;
    }

    setStartBusy(true);
    try {
      const res = await fetch("/api/mock-exams/pass/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mockSlug: config.slug, mode }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        remaining?: number;
      };
      if (res.ok && data.ok) {
        const remaining = typeof data.remaining === "number" ? data.remaining : 0;
        setPass({
          loaded: true,
          hasPass: true,
          remaining,
          granted: Math.max(remaining, pass.granted),
        });
        trackMockEvent({
          name: "mock_pass_attempt_used",
          deckSlug: config.linkedDeckSlug,
          mockSlug: config.slug,
          source: `mock:${config.slug}:pass:attempt:${mode}:left:${remaining}`,
        });
        await enterSession(mode, `mock:${config.slug}:start:${mode}:paid`);
        return;
      }
      if (res.status === 402) {
        setPass((current) => ({
          loaded: true,
          hasPass: current.hasPass || data.code === "no_attempts",
          remaining: 0,
          granted: current.granted,
        }));
        openPaywall(placement, mode);
        return;
      }
      setStartError(
        resolveCivicClientErrorMessage(uiLocale, {
          kind: "start",
          code: data.code,
          message: data.message,
        }),
      );
    } catch {
      setStartError(
        flowCopy?.networkStartError || "Network error — could not start the mock. Try again.",
      );
    } finally {
      setStartBusy(false);
      startInFlightRef.current = false;
    }
  }

  // Hero and guide "Start free …" links point at #start-mock. With JS loaded they start the
  // test at once instead of scrolling to the start button; without JS they still scroll.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href="#start-mock"]');
      if (!link || screen !== "landing" || !hasQuestionBank) {
        return;
      }
      event.preventDefault();
      if (startBusy || startInFlightRef.current) {
        return;
      }
      if (!startInteractiveReady || !interactiveReady) {
        pendingHeroStartRef.current = true;
        setPendingHeroStart(true);
        return;
      }
      void startMock(selectedMode, "landing");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  useEffect(() => {
    if (!pendingHeroStartRef.current) return;
    if (screen !== "landing") {
      pendingHeroStartRef.current = false;
      setPendingHeroStart(false);
      return;
    }
    if (
      !hasQuestionBank ||
      !startInteractiveReady ||
      !interactiveReady ||
      startBusy ||
      startInFlightRef.current
    ) {
      return;
    }
    pendingHeroStartRef.current = false;
    setPendingHeroStart(false);
    void startMock(selectedMode, "landing");
  }, [
    hasQuestionBank,
    interactiveReady,
    screen,
    selectedMode,
    startBusy,
    startInteractiveReady,
  ]);

  function handleRedeemed(remaining: number) {
    const granted = Math.max(remaining, pass.granted);
    setPass({ loaded: true, hasPass: true, remaining, granted });
    notifyProductAccessRefresh();
    setStartError(null);
    setPaywallOpen(false);
    const mode = pendingStartMode ?? selectedMode;
    setPendingStartMode(null);
    if (remaining > 0) {
      // Pass remaining explicitly — React state from setPass is not updated yet.
      void startMock(mode, paywallPlacement, remaining);
    }
  }

  function exitExam() {
    setRunnerPhase("question");
    setScreen("landing");
    void refreshPassStatus();
    scrollWindowToTop();
  }

  async function completeExam(input: {
    answers: Record<string, string>;
    elapsedSeconds: number;
    startedAt: string;
  }) {
    setGrading(true);
    // The last answer may still be waiting for the runner's draft debounce.
    persistFreeDraft(input);
    const completedAt = new Date().toISOString();
    const res = await fetch(`/api/mock-exams/${config.slug}/session/grade`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        attemptSeed,
        free: sessionFree,
        answers: input.answers,
        elapsedSeconds: input.elapsedSeconds,
        startedAt: input.startedAt,
        completedAt,
        visitorId: getOrCreateVisitorId(),
      }),
    }).catch(() => null);
    if (!res) {
      setGrading(false);
      setStartError(resolveCivicClientErrorMessage(uiLocale, { kind: "score" }));
      setScreen("landing");
      return;
    }
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      report?: MockReport;
      message?: string;
      code?: string;
      postmockOffer?: ActivePostmockOffer | null;
      certificate?: CertificateClaim | null;
      buyerEmail?: string | null;
    };
    if (!res.ok || !data.ok || !data.report) {
      setGrading(false);
      setStartError(
        resolveCivicClientErrorMessage(uiLocale, {
          kind: "score",
          code: data.code,
          message: data.message,
        }),
      );
      setScreen("landing");
      return;
    }
    const nextReport = data.report;

    setCertificateClaim(data.certificate ?? null);
    setPostmockOffer(data.postmockOffer ?? null);
    setPostmockBuyerEmail(data.buyerEmail ?? null);
    setReport(nextReport);
    writeBankHandoff(config.slug, {
      questionIds: nextReport.questionReview.map((item) => item.questionId),
      repairTopicIds: nextReport.repairPlan.map((item) => item.topicId),
    });
    setRunnerPhase("question");
    setGrading(false);
    setScreen("results");
    trackClarityMockFunnelEvent("results_shown");
    setClarityMockState("results");
    scrollWindowToTop();
    void refreshPassStatus();

    if (sessionFree && paywallEnabled) {
      const storage = browserStorage();
      const prior = readFreeAttempt(storage);
      const completedRecord: FreeAttemptRecord = {
        slug: config.slug,
        mode: sessionMode,
        at: prior?.at ?? input.startedAt,
        completed: true,
        attemptSeed,
      };
      markFreeAttemptCompleted(storage, completedRecord);
      setFreeAttempt(completedRecord);
    }

    trackMockEvent({
      name: "mock_completed",
      deckSlug: config.linkedDeckSlug,
      mockSlug: config.slug,
      source: `mock:${config.slug}:complete:${sessionMode}${sessionFree ? ":free" : ""}`,
    });
    if (sessionMode === "exam") {
      void fetch("/api/mock-exams/miss-cohort", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: config.slug,
          visitorId: getOrCreateVisitorId(),
          sessionMode,
          topics: nextReport.topicResults.map((topic) => ({
            topicId: topic.topicId,
            correct: topic.correct,
            total: topic.total,
          })),
        }),
        keepalive: true,
      });
    }
    trackMockEvent({
      name: "mock_result_view",
      deckSlug: config.linkedDeckSlug,
      mockSlug: config.slug,
      source: `mock:${config.slug}:${sessionMode}:verdict:${nextReport.verdict.replace(/\s+/g, "_").toLowerCase()}`,
    });

    if (nextReport.verdict === "PASS" || nextReport.verdict === "READINESS PASS") {
      trackMockEvent({
        name: "mock_pass_verdict",
        deckSlug: config.linkedDeckSlug,
        mockSlug: config.slug,
        source: `mock:${config.slug}:${sessionMode}:pass`,
      });
    } else {
      trackMockEvent({
        name: "mock_no_pass_verdict",
        deckSlug: config.linkedDeckSlug,
        mockSlug: config.slug,
        source: `mock:${config.slug}:${sessionMode}:no_pass`,
      });
    }
  }

  if (grading) {
    return (
      <MockFocusShell scrollResetKey="grading">
        <MockGradingPlaceholder statusMessage={getMockResultCopy(uiLocale).scoringAttempt} />
      </MockFocusShell>
    );
  }

  if (screen === "exam" && attemptSeed) {
    return (
      <MockFocusShell scrollResetKey={mockFocusScrollKey}>
        {sessionLoading || !sessionQuestions ? (
          <p className="px-6 py-10 text-sm text-[#5f5749]" role="status">
            {civicChrome?.sessionLoading ?? "Loading your session…"}
          </p>
        ) : (
          <MockRunner
            config={sessionConfig}
            practiceTitle={practice?.title}
            examSlug={config.slug}
            freeSession={sessionFree}
            attemptSeed={attemptSeed}
            initialDraft={sessionDraft}
            mode={sessionMode}
            questions={sessionQuestions}
            onDraftChange={sessionFree && paywallEnabled ? persistFreeDraft : undefined}
            onComplete={(input) => void completeExam(input)}
            onExit={exitExam}
            onRunnerPhaseChange={setRunnerPhase}
          />
        )}
      </MockFocusShell>
    );
  }

  if (screen === "results" && report) {
    const hideInterestCta = Boolean(linkedCheckout?.checkoutUrl);
    const isFreeDiagnostic = sessionFree && freeIsShort;
    const resultsLocale = mockRunnerUiLocale(config.slug);
    const upsell = buildResultUpsell({
      mockSlug: config.slug,
      report,
      isFreeDiagnostic,
      locale: resultsLocale,
      fullQuestionCount: config.questionCount,
      examBody: civicDisplayExamBody(config.slug, config.examBody),
      officialPass,
      deck: {
        available: Boolean(linkedCheckout?.checkoutUrl),
        cardCount: linkedDeckCardCount,
        priceLabel: linkedDeckOffer?.priceLabel ?? linkedDeckPriceLabel,
        fullPriceLabel: linkedDeckOffer ? linkedDeckPriceLabel : undefined,
        percentOff: linkedDeckOffer?.percentOff,
      },
      pack:
        packCheckout && packShortName
          ? {
              available: true,
              shortName: packShortName,
              priceLabel: packPriceLabel,
              savingsNote: packSavingsNote,
            }
          : undefined,
      passRemaining: startDecision === "paid" ? pass.remaining : 0,
      paywallEnabled: paywallEnabled && startDecision !== "open",
      demandTestOnly: config.fullBankWaitlist === true,
    });

    // One deck, one price on the result screen: every link to the linked deck carries the offer code.
    const resultCheckout =
      linkedCheckout && linkedDeckOffer
        ? { ...linkedCheckout, checkoutUrl: linkedDeckOffer.checkoutUrl }
        : linkedCheckout;

    const activePostmockOffer = isActivePostmockOffer(postmockOffer) ? postmockOffer : null;
    const showPostmockOffer = Boolean(activePostmockOffer);
    const resultExamPassCheckout = resultsExamPassCheckout(
      startDecision,
      showPostmockOffer,
      mockPassCheckoutUrl,
    );

    if (practice && sessionFree && resultExamPassCheckout) {
      return (
        <MockFocusShell focusTargetId="mock-results-heading" scrollResetKey={mockFocusScrollKey}>
          <PracticeResults
            config={config}
            title={practice.title}
            report={report}
            cardCount={linkedDeckCardCount}
            hasDeck={practice.hasDeck}
            checkoutUrl={resultExamPassCheckout}
            onRetake={() => void startMock(sessionMode, "retake")}
            startBusy={startBusy}
            startError={startError}
          />
        </MockFocusShell>
      );
    }

    return (
      <MockFocusShell
        focusTargetId="mock-results-heading"
        scrollResetKey={mockFocusScrollKey}
      >
        <div className="space-y-6 px-4 py-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:space-y-8 sm:px-6 sm:py-6">
          {certificateClaim ? (
            <CertificateEarnedCard
              claim={certificateClaim}
              examSlug={config.slug}
              key={certificateClaim.id}
              locale={resultsLocale}
            />
          ) : !sessionFree && report.scorePercent < report.passThresholdPercent ? (
            <p className="text-sm leading-6 text-muted">
              {getCertificateCopy(resultsLocale).notYet(report.passThresholdPercent)}
            </p>
          ) : null}
          {activePostmockOffer ? (
            <PostMockOfferBlock
              attemptSeed={attemptSeed}
              deckSlug={config.linkedDeckSlug}
              mockSlug={config.slug}
              offer={activePostmockOffer}
              placement="results"
              prefilledEmail={postmockBuyerEmail}
            />
          ) : null}
          <MockResultUpsell
            activePostmockOffer={activePostmockOffer}
            attemptSeed={attemptSeed}
            deckCardCount={linkedDeckCardCount}
            deckPageUrl={report.linkedDeckUrl}
            deckSlug={config.linkedDeckSlug}
            fullQuestionCount={config.questionCount}
            includesAnkiDeck={Boolean(linkedCheckout?.checkoutUrl)}
            isFreeDiagnostic={isFreeDiagnostic}
            linkedCheckout={resultCheckout}
            packCheckout={packCheckout}
            mockPassCheckoutUrl={resultExamPassCheckout}
            mockSlug={config.slug}
            onMockCta={() => void startMock(sessionMode, "retake")}
            startBusy={startBusy}
            uiLocale={resultsLocale}
            upsell={upsell}
            hideExamPassWhatsInside={config.fullBankWaitlist === true}
            bankCarousel={
              hasQuestionBank
                ? {
                    href: `/mock-exams/${config.slug}/cards`,
                    unlocked: bankUnlocked,
                    topicLine: civicLocalizedTopicLabels(config.slug, report.repairPlan).filter(Boolean).join(", "),
                  }
                : null
            }
          />
          {startError ? (
            <p className="text-sm text-[#7a2e2e]" role="alert">
              {startError}
            </p>
          ) : null}
          <MockReportPanel
            activePostmockOffer={activePostmockOffer}
            attemptSeed={attemptSeed}
            companionCheckouts={companionCheckouts}
            config={sessionConfig}
            examPassUnlocked={examPassUnlocked}
            isFreeDiagnostic={isFreeDiagnostic}
            fullQuestionCount={config.questionCount}
            linkedCheckout={resultCheckout}
            mockPassCheckoutUrl={resultExamPassCheckout}
            paywallEnabled={paywallEnabled}
            checkoutPrice={
              linkedDeckPriceLabel
                ? {
                    priceLabel: linkedDeckOffer?.priceLabel ?? linkedDeckPriceLabel,
                    fullPriceLabel: linkedDeckOffer ? linkedDeckPriceLabel : undefined,
                  }
                : undefined
            }
            linkedDeckShortName={linkedDeckShortName}
            onRetake={() => void startMock(sessionMode, "retake")}
            report={report}
            sessionMode={sessionMode}
            sessionWasFree={sessionFree}
            uiLocale={mockRunnerUiLocale(config.slug)}
          />
          {config.fullBankWaitlist && !hideInterestCta && !examPassUnlocked ? (
            <FullBankBuyCta
              compact
              deckSlug={config.linkedDeckSlug}
              mockSlug={config.slug}
              onDemandActivated={() => setExamPassUnlocked(true)}
            />
          ) : cta?.interestCaptureEnabled && !hideInterestCta ? (
            <MockInterestCta config={config} cta={cta} report={report} />
          ) : null}
          {paywallEnabled &&
          startDecision !== "open" &&
          startDecision !== "paid" &&
          !showPostmockOffer ? (
            <p className="text-sm leading-6 text-[#5f5749]">
              {freeIsShort
                ? getMockResultCopy(resultsLocale).freeFinishedShort(
                    resolveFreeQuestionCount(config),
                    config.questionCount,
                    examPassOfferFor({ examSlug: config.slug }),
                  )
                : getMockResultCopy(resultsLocale).freeFinishedFull(
                    examPassOfferFor({ examSlug: config.slug }),
                  )}
            </p>
          ) : null}
          {paywallOpen ? (
            <MockPassPaywallModal
              {...mockCheckoutLinks}
              activePostmockOffer={activePostmockOffer}
              attemptSeed={attemptSeed}
              bankCarouselHref={hasQuestionBank ? `/mock-exams/${config.slug}/cards` : null}
              bankTopicLine={civicLocalizedTopicLabels(config.slug, report.repairPlan).filter(Boolean).join(", ")}
              deckCardCount={linkedDeckCardCount}
              deckSlug={config.linkedDeckSlug}
              includesAnkiDeck={Boolean(linkedCheckout?.checkoutUrl)}
              deckOffer={null}
              freeAttempt={freeAttempt}
              mockSlug={config.slug}
              onClose={() => {
                setPaywallOpen(false);
                setPendingStartMode(null);
              }}
              onRedeemed={handleRedeemed}
              passExhausted={pass.hasPass}
              placement={paywallPlacement}
              questionCount={config.questionCount}
              freeQuestionCount={resolveFreeQuestionCount(config)}
            />
          ) : null}
        </div>
      </MockFocusShell>
    );
  }

  const brief = selectedMode === "learn" ? landingCopy.learnBrief : landingCopy.examBrief;
  const showFreeDiagnostic = startDecision === "free" && freeIsShort;
  const landingConfig = showFreeDiagnostic ? freeConfig : config;
  const timingLabel =
    selectedMode === "learn"
      ? landingCopy.untimedInstantFeedback
      : landingCopy.minutesDuration(landingConfig.durationMinutes);
  const lengthAlternate = mockLengthAlternates[config.slug];
  const sellDeckFirst =
    Boolean(linkedCheckout?.checkoutUrl) &&
    (config.slug === "sie-full-mock" || config.slug === "sie-quick-diagnostic");
  const unlimitedMockPass =
    pass.loaded &&
    (isUnlimitedMockPassBalance(pass.remaining) ||
      (pass.hasPass && isUnlimitedMockPassBalance(pass.granted)));
  const startBase = unlimitedMockPass
    ? landingCopy.startFullMock(config.questionCount)
    : showFreeDiagnostic
      ? landingCopy.startFreeDiagnostic(landingConfig.questionCount)
      : selectedMode === "learn"
        ? landingCopy.startLearnMode
        : config.questionCount <= 30
          ? landingCopy.startDiagnostic(config.questionCount)
          : landingCopy.startTimedExam;
  const startSuffix =
    unlimitedMockPass || !accessHydrated || showFreeDiagnostic || startDecision === "paid"
      ? ""
      : startDecision === "free"
        ? ""
        : "";
  const startCtaLabel =
    pendingHeroStart || !startInteractiveReady || startBusy
      ? landingCopy.startingLabel
      : `${startBase}${startSuffix}`;
  const accessNote =
    !paywallEnabled
      ? null
      : examPassUnlocked
        ? civicExamPassActiveDisplayLabel(uiLocale, true, examPassAccessUi)
        : unlimitedMockPass
          ? (flowCopy?.unlimitedAccessActive ?? "Unlimited access active.")
          : startDecision === "paid"
            ? isUnlimitedMockPassBalance(pass.remaining)
              ? (flowCopy?.unlimitedAccessActive ?? "Unlimited access active.")
              : (flowCopy?.passAttemptsLeft(pass.remaining) ??
                `Pass active: ${pass.remaining} attempt${pass.remaining === 1 ? "" : "s"} left.`)
            : needsPaywall
              ? (flowCopy?.freeDiagnosticNeedsExamPass(
                  examPassOfferFor({ examSlug: config.slug }),
                ) ??
                `Free diagnostic used on this browser. Full mocks need ${examPassOfferFor({ examSlug: config.slug })}.`)
              : null;
  if (practice && !paywallOpen) {
    return (
      <PracticeStart
        config={config}
        practice={practice}
        cardCount={linkedDeckCardCount}
        mode={selectedMode}
        setMode={setSelectedMode}
        onStart={() => {
          if (startLocked) {
            // The pass check is still running: remember the click and start as soon as it is done.
            pendingHeroStartRef.current = true;
            setPendingHeroStart(true);
            return;
          }
          void startMock(selectedMode, "landing");
        }}
        onRedeemed={handleRedeemed}
        disabled={!accessHydrated || !hasQuestionBank}
        starting={startBusy || pendingHeroStart}
        resume={freeAttemptInProgress(freeAttempt, config.slug)}
        fullAccess={examPassUnlocked || startDecision === "paid"}
        accessNote={accessNote}
        error={startError}
        checkoutUrl={mockPassCheckoutUrl}
        alternate={lengthAlternate}
      />
    );
  }
  const startButtonClass = (primary: boolean) =>
    primary
      ? "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#18140f] px-6 text-sm font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] disabled:opacity-50 sm:w-auto"
      : "inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#18140f]/20 px-6 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] disabled:opacity-50 sm:w-auto";
  const deckButtonClass = (primary: boolean) =>
    primary
      ? "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#18140f] px-6 text-sm font-semibold text-[#fffaf0] transition hover:bg-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] sm:w-auto"
      : "inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#18140f]/20 px-6 text-sm font-semibold text-[#18140f] transition hover:border-[#18140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] sm:w-auto";

  return (
    <div className="mt-6 space-y-6" id="start-mock">
      {config.status === "preview" ? (
        <p className="rounded-2xl border border-[#1f3a5f]/15 bg-[#fffaf0] px-4 py-3 text-sm text-[#4f493e]">
          Preview readiness check — question bank may still be loading.
        </p>
      ) : null}

      <section
        aria-label={landingCopy.startPanelAria}
        className="rounded-3xl border border-[#18140f]/10 bg-[#fffaf0] p-5 sm:p-6"
      >
        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">
              {landingCopy.questionsLabel}
            </dt>
            <dd className="mt-1 text-lg font-semibold">
              {showFreeDiagnostic
                ? civicPageEnrichment
                  ? civicPageEnrichment.questionsShortFree(
                      landingConfig.questionCount,
                      config.questionCount,
                    )
                  : `${landingConfig.questionCount} free · ${config.questionCount} full`
                : config.questionCount}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">
              {selectedMode === "learn" ? landingCopy.learnModeLabel : landingCopy.timingLabel}
            </dt>
            <dd className="mt-1 text-lg font-semibold">{timingLabel}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] text-[#1f3a5f]">
              {landingCopy.readinessTargetLabel}
            </dt>
            <dd className="mt-1 text-lg font-semibold">{config.passRule.passPercent}%</dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-[#18140f]/10 pt-5">
          {runnable ? (
            <div className="space-y-4">
              <div
                aria-label={landingCopy.practiceModeAria}
                className="grid gap-2 rounded-2xl border border-[#18140f]/10 bg-[#f7f3ea] p-1.5 sm:grid-cols-2"
                role="radiogroup"
              >
                <button
                  aria-checked={selectedMode === "exam"}
                  className={`min-h-14 rounded-xl px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] ${
                    selectedMode === "exam"
                      ? "bg-[#18140f] text-[#fffaf0]"
                      : "text-[#18140f] hover:bg-[#fffaf0]"
                  }`}
                  onClick={() => setSelectedMode("exam")}
                  role="radio"
                  type="button"
                >
                  <span className="block text-sm font-semibold">{landingCopy.examModeTitle}</span>
                  <span
                    className={`mt-1 block text-xs leading-5 ${
                      selectedMode === "exam" ? "text-[#fffaf0]/80" : "text-[#5f5749]"
                    }`}
                  >
                    {landingCopy.examModeSubtitle}
                  </span>
                </button>
                <button
                  aria-checked={selectedMode === "learn"}
                  className={`min-h-14 rounded-xl px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] ${
                    selectedMode === "learn"
                      ? "bg-[#18140f] text-[#fffaf0]"
                      : "text-[#18140f] hover:bg-[#fffaf0]"
                  }`}
                  onClick={() => setSelectedMode("learn")}
                  role="radio"
                  type="button"
                >
                  <span className="block text-sm font-semibold">{landingCopy.learnModeTitle}</span>
                  <span
                    className={`mt-1 block text-xs leading-5 ${
                      selectedMode === "learn" ? "text-[#fffaf0]/80" : "text-[#5f5749]"
                    }`}
                  >
                    {landingCopy.learnModeSubtitle}
                  </span>
                </button>
              </div>

              <ul className="space-y-1.5 text-sm leading-6 text-[#5f5749]">
                {brief.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>

              {accessNote ? (
                <p
                  aria-live="polite"
                  className="rounded-xl border border-[#1f3d28]/15 bg-[#1f3d28]/[0.05] px-3 py-2 text-sm leading-6 text-[#1f3d28]"
                >
                  {accessNote}
                </p>
              ) : null}

              {paywallEnabled && startDecision === "free" && !unlimitedMockPass ? (
                <MockPassKeyForm
                  deckSlug={config.linkedDeckSlug}
                  haveKeySummary={civicHaveKeySummary}
                  mockSlug={config.slug}
                  onRedeemed={handleRedeemed}
                  placement="start"
                  uiLocale={uiLocale !== "en" ? uiLocale : undefined}
                  useStripeCheckout={useStripeCheckout}
                />
              ) : null}

              {sellDeckFirst ? (
                <div className="flex gap-3 rounded-2xl border border-[#1f3a5f]/15 bg-[#1f3a5f]/[0.04] p-3">
                  <img
                    alt="SIE Anki flashcard sample"
                    className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-xl object-cover"
                    height={72}
                    src="/samples/sie-exam-anki-deck-sample-1.webp"
                    width={72}
                  />
                  <p className="text-sm leading-6 text-[#4f493e]">
                    {config.slug === "sie-full-mock"
                      ? "Skip the 105-minute sitting if you want — 300 SIE Anki cards cover the same FINRA topics for daily recall."
                      : "Use the 25-question check if you have 35 minutes. Repair the same topics daily with the 300-card Anki deck."}
                  </p>
                </div>
              ) : null}

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <button
                  aria-busy={startBusy || pendingHeroStart || !interactiveReady}
                  className={startButtonClass(true)}
                  disabled={startLocked}
                  onClick={() => void startMock(selectedMode, "landing")}
                  type="button"
                >
                  {startCtaLabel}
                </button>
                {hasQuestionBank ? (
                  // With the paywall on, the landing hero already links the question bank; a second
                  // button here competes with Start at the moment of starting.
                  paywallEnabled ? null : (
                    <Link className={deckButtonClass(false)} href={`/mock-exams/${config.slug}/cards`}>
                      Flip the question bank
                    </Link>
                  )
                ) : linkedCheckout?.checkoutUrl ? (
                  <Link className={deckButtonClass(false)} href={`/decks/${linkedCheckout.deckSlug}`}>
                    {linkedCheckout.ctaLabel}
                  </Link>
                ) : null}
                {examPassUnlocked ? (
                  <span className={`${deckButtonClass(false)} pointer-events-none opacity-90`} role="status">
                    {civicExamPassActiveDisplayLabel(uiLocale, true, examPassAccessUi)}
                  </span>
                ) : paywallEnabled && mockPassCheckoutUrl && startDecision === "paywall" ? (
                  <ExamPassCheckoutCta
                    access={examPassAccessUi}
                    checkoutLabel={examPassCheckoutButtonLabelForMock(config.slug)}
                    checkoutPath={mockPassCheckoutUrl}
                    className={deckButtonClass(false)}
                  />
                ) : null}
              </div>
              {lengthAlternate ? (
                <p className="text-sm leading-6 text-[#5f5749]">
                  <Link
                    className="font-medium text-[#1f3a5f] underline decoration-[#1f3a5f]/30 underline-offset-4 transition hover:decoration-[#1f3a5f]"
                    href={lengthAlternate.href}
                  >
                    {lengthAlternate.label}
                  </Link>
                </p>
              ) : null}

              {startError ? (
                <p className="text-sm text-[#7a2e2e]" role="alert">
                  {startError}
                </p>
              ) : null}

              {config.fullBankWaitlist && !examPassUnlocked ? (
                <FullBankBuyCta
                  compact
                  deckSlug={config.linkedDeckSlug}
                  mockSlug={config.slug}
                  onDemandActivated={() => setExamPassUnlocked(true)}
                />
              ) : null}
            </div>
          ) : config.fullBankWaitlist && !examPassUnlocked ? (
            <FullBankBuyCta
              compact
              deckSlug={config.linkedDeckSlug}
              mockSlug={config.slug}
              onDemandActivated={() => setExamPassUnlocked(true)}
            />
          ) : cta?.interestCaptureEnabled ? (
            <MockInterestCta compact config={config} cta={cta} />
          ) : (
            <p className="text-sm font-medium text-[#5f5749]" role="status">
              {uiLocale && uiLocale !== "en"
                ? getCivicSiteNavCopy(uiLocale).practiceTestUnavailable
                : "This practice test is temporarily unavailable."}
            </p>
          )}
        </div>

        <details className="group mt-4">
          <summary className="cursor-pointer list-none text-sm font-medium text-[#1f3a5f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a5f] [&::-webkit-details-marker]:hidden">
            {civicChrome?.topicBreakdownSummary ?? "Topic breakdown ▾"}
          </summary>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-[#4f493e]">
            {config.topics.map((topic) => (
              <li key={topic.id}>
                <span className="font-medium text-[#18140f]">
                  {civicDisplayTopicLabel(config.slug, topic.id, topic.label)}
                </span>
                {typeof topic.questionCount === "number"
                  ? (civicChrome?.topicQuestionSuffix(topic.questionCount) ??
                    ` — ${topic.questionCount} questions`)
                  : typeof topic.weightPercent === "number"
                    ? (civicChrome?.topicWeightSuffix(topic.weightPercent) ??
                      ` — ${topic.weightPercent}%`)
                    : ""}
              </li>
            ))}
          </ul>
        </details>
      </section>

      <p className="text-xs leading-6 text-[#7a6e5a]">
        {uiLocale !== "en"
          ? civicMockPageUiLocale(config.slug) === uiLocale
            ? getMockResultCopy(uiLocale).resultsFooterDisclaimer
            : config.disclaimer || getMockResultCopy(uiLocale).resultsFooterDisclaimer
          : config.disclaimer}
      </p>

      {paywallOpen ? (
        <MockPassPaywallModal
          {...mockCheckoutLinks}
          bankCarouselHref={hasQuestionBank ? `/mock-exams/${config.slug}/cards` : null}
          bankTopicLine={bankTopicLine}
          deckCardCount={linkedDeckCardCount}
          deckOffer={null}
          deckSlug={config.linkedDeckSlug}
          includesAnkiDeck={Boolean(linkedCheckout?.checkoutUrl)}
          freeAttempt={freeAttempt}
          mockSlug={config.slug}
          onClose={() => {
            setPaywallOpen(false);
            setPendingStartMode(null);
          }}
          onRedeemed={handleRedeemed}
          passExhausted={pass.hasPass}
          placement={paywallPlacement}
          questionCount={config.questionCount}
          freeQuestionCount={resolveFreeQuestionCount(config)}
        />
      ) : null}
    </div>
  );
}
