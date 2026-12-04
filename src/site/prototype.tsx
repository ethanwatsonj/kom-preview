import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CommunityColor } from "@malo/core";
import { FeedView } from "@/feed-view";
import { SetupView, type SetupGuide } from "@/setup-view";
import { appendLibrary, malo, resetStore, seedCommunity, seedLibrary, snapshot, subscribe } from "@/api";
import { demoLibrary, mixCommunityPreview } from "@/demo-library";
import { LANDSCAPE_NAME, landscapeCommunity, landscapeItems, landscapeProfile } from "@/data";
import type { CommunityView, FeedItem } from "@/types";
import { cn } from "@/lib/utils";
import { AppWindow } from "./frame";
import { ArticleHeader } from "./article-header";
import { MET_OXBOW_URL, OxbowPage } from "./oxbow-page";

const STEPS = [
  {
    id: "create",
    title: "Create a community and watch it flourish.",
  },
  {
    id: "search",
    title: "A personal community agent searches the internet. Daily, weekly, whenever.",
  },
  {
    id: "tailor",
    title: "Tailor your page by hearting, skipping, or browsing to capture.",
  },
  {
    id: "communities",
    title: "The communities you keep, previewed in one place.",
  },
] as const;

type StepId = (typeof STEPS)[number]["id"];
type WalkStep = StepId;

const SEARCH_LOAD_MS = 4000;
const SEARCH_BATCH = 2;
const LIKE_CUE_MS = 1200;
const OXBOW_URL = "https://en.wikipedia.org/wiki/The_Oxbow";

type BrowserTab = {
  id: string;
  title: string;
  url: string;
};

type TailorPhase = "pick" | "return" | "revisit" | "like" | "done";

function searchItems(items: FeedItem[], revealed: number | null): FeedItem[] {
  if (revealed === null) return items;
  const lead = items.find((item) => item.url === OXBOW_URL);
  if (!lead) return items.slice(0, revealed).reverse();
  const rest = items.filter((item) => item.id !== lead.id);
  const shown = rest.slice(0, Math.min(revealed, rest.length)).reverse();
  if (revealed >= items.length) return [lead, ...shown];
  return shown;
}

function withoutPainter(items: FeedItem[]): FeedItem[] {
  return items.map((item) => (item.venue && item.venue === item.summary ? { ...item, summary: "", venue: null } : item));
}

const CREATE_GUIDE: SetupGuide = {
  name: LANDSCAPE_NAME,
  emoji: "🎨",
  color: "pool",
  profile: landscapeProfile,
};

export function Prototype() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState<StepId>("create");
  const [screen, setScreen] = useState<"home" | "setup" | "feed" | "read">("setup");
  const [fields, setFields] = useState({ name: "", profile: "" });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draftColor, setDraftColor] = useState<CommunityColor>("neutral");
  const [pendingName, setPendingName] = useState("");
  const [pendingEmoji, setPendingEmoji] = useState("");
  const [pendingColor, setPendingColor] = useState<CommunityColor>("neutral");
  const [view, setView] = useState<CommunityView>("gallery");
  const [reading, setReading] = useState<FeedItem | null>(null);
  const [snap, setSnap] = useState(snapshot);
  const [revealed, setRevealed] = useState<number | null>(null);
  const [packed, setPacked] = useState(true);
  const [tabs, setTabs] = useState<BrowserTab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [tailorPhase, setTailorPhase] = useState<TailorPhase>("pick");

  useEffect(() => subscribe(() => setSnap(snapshot())), []);

  useLayoutEffect(() => {
    if (step !== "search") {
      if (step !== "tailor") {
        setRevealed(null);
        setPacked(true);
      }
      return;
    }
    const total = snapshot().items.length;
    if (total === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(total === 0 ? null : total);
      setPacked(true);
      setStep("tailor");
      return;
    }
    setRevealed(0);
    setPacked(false);
    const waves = Math.ceil(total / SEARCH_BATCH);
    const interval = SEARCH_LOAD_MS / waves;
    let shown = 0;
    let settle = 0;
    const timer = window.setInterval(() => {
      shown = Math.min(total, shown + SEARCH_BATCH);
      setRevealed(shown);
      if (shown < total) return;
      window.clearInterval(timer);
      settle = window.setTimeout(() => {
        setPacked(true);
        setStep("tailor");
      }, interval);
    }, interval);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(settle);
    };
  }, [step, run]);

  useEffect(() => {
    if (tailorPhase !== "revisit") return;
    const timer = window.setTimeout(() => setTailorPhase("like"), LIKE_CUE_MS);
    return () => window.clearTimeout(timer);
  }, [tailorPhase]);

  const community = snap.communities.find((entry) => entry.id === activeId) ?? null;
  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? null;
  const liveReading = reading ? snap.items.find((item) => item.id === reading.id) ?? reading : null;
  const readingOxbow = screen === "read" && activeTab?.url === OXBOW_URL;
  const wash = screen === "setup" ? draftColor : community && screen !== "home" ? community.color : null;

  useEffect(() => {
    const root = frameRef.current;
    if (!root) return;
    let frame = 0;
    const apply = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => placeTarget(root, step, tailorPhase));
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-icon-pending", "data-icon-open"],
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.querySelector(".kom-target")?.classList.remove("kom-target");
    };
  }, [step, screen, snap.items.length, fields.name, fields.profile, tailorPhase]);

  function beginAt(id: WalkStep) {
    setRun((value) => value + 1);
    resetStore();
    setReading(null);
    setActiveId(null);
    setDraftColor("neutral");
    setPendingName("");
    setPendingEmoji("");
    setPendingColor("neutral");
    setView("gallery");
    setTabs([]);
    setActiveTabId(null);
    setTailorPhase("pick");

    if (id === "create") {
      setFields({ name: "", profile: "" });
      setScreen("setup");
      setStep("create");
      return;
    }

    if (id === "communities") {
      seedLibrary([{ community: landscapeCommunity, items: landscapeItems }, ...demoLibrary]);
      setSnap(snapshot());
      setActiveId(null);
      setScreen("home");
      setStep("communities");
      return;
    }

    const seeded = seedCommunity({
      name: LANDSCAPE_NAME,
      emoji: "🎨",
      color: "pool",
      type: "project",
      description: landscapeProfile,
      location: "",
      profileText: "",
      taste: { about: landscapeProfile, include: [], exclude: [], examples: [] },
      schedule: "daily",
      captureEnabled: false,
    });
    setSnap(snapshot());
    setActiveId(seeded.community.id);
    setDraftColor(seeded.community.color);
    setScreen("feed");
    setStep(id);
  }

  function openSetup() {
    setPendingName("");
    setPendingEmoji("");
    setPendingColor("neutral");
    setFields({ name: "", profile: "" });
    setScreen("setup");
    setStep("create");
    setReading(null);
  }

  const onFields = useCallback((next: { name: string; profile: string }) => {
    setFields((current) => (current.name === next.name && current.profile === next.profile ? current : next));
  }, []);

  function adoptPreview(preview: { name: string; emoji: string; color: CommunityColor }) {
    setPendingName(preview.name);
    setPendingEmoji(preview.emoji);
    setPendingColor(preview.color);
    setDraftColor(preview.color);
    setScreen("setup");
    setStep("create");
  }

  function openCommunities() {
    appendLibrary(demoLibrary);
    setSnap(snapshot());
    setReading(null);
    setActiveId(null);
    setActiveTabId(null);
    setView("gallery");
    setScreen("home");
    setStep("communities");
  }

  function showCommunityPage() {
    if (screen === "setup") return;
    setActiveTabId(null);
    setScreen(community ? "feed" : "home");
    setTailorPhase((phase) => (phase === "return" ? "revisit" : phase));
  }

  function openItem(item: FeedItem) {
    const title = item.url === OXBOW_URL ? "The Met" : item.title;
    setReading(item);
    setTabs((current) => (current.some((tab) => tab.id === item.id) ? current : [...current, { id: item.id, title, url: item.url }]));
    setActiveTabId(item.id);
    setScreen("read");
    if (step !== "communities") {
      setStep("tailor");
      if (item.url === OXBOW_URL) setTailorPhase((phase) => (phase === "done" ? phase : "return"));
    }
  }

  function selectTab(tab: BrowserTab) {
    const item = snap.items.find((entry) => entry.id === tab.id);
    if (item) setReading(item);
    setActiveTabId(tab.id);
    setScreen("read");
    if (step !== "communities") {
      setStep("tailor");
      if (tab.url === OXBOW_URL) setTailorPhase((phase) => (phase === "done" ? phase : "return"));
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-6">
        <StepCopy step={step} />
        <ol className="flex shrink-0 items-center gap-2">
          {STEPS.map((entry, index) => {
            const current = step === entry.id;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  aria-current={current ? "step" : undefined}
                  aria-label={entry.title}
                  onClick={() => beginAt(entry.id)}
                  className={cn(
                    "flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-white",
                    current ? "bg-white text-black" : "bg-white/10 text-white",
                  )}
                >
                  {index + 1}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div
        ref={frameRef}
        className="h-[min(760px,82vh)] min-h-[560px]"
        onClick={(event) => {
          if (tailorPhase !== "like") return;
          const target = event.target;
          if (!(target instanceof Element)) return;
          if (target.closest('button[aria-label="More like this"]')) setTailorPhase("done");
        }}
        onInput={() => {
          if (step !== "create" || !frameRef.current) return;
          placeTarget(frameRef.current, step, tailorPhase);
        }}
      >
        <AppWindow
          key={run}
          communities={snap.communities}
          activeId={screen === "home" ? null : activeId}
          wash={wash}
          chrome="app"
          homeLabel="My Communities"
          controls={screen !== "setup"}
          creating={screen === "setup"}
          view={view}
          searching={step === "search" && !packed}
          address={screen === "read" && activeTab ? (readingOxbow ? MET_OXBOW_URL : activeTab.url) : ""}
          webTabs={tabs.map((tab) => ({
            id: tab.id,
            title: tab.title,
            active: screen === "read" && tab.id === activeTabId,
            mark: tab.url === OXBOW_URL ? ("met" as const) : undefined,
            onSelect: () => selectTab(tab),
          }))}
          onSelectPage={showCommunityPage}
          keep={
            readingOxbow && liveReading
              ? {
                  liked: liveReading.liked,
                  onLike: () => {
                    void malo().feedback({
                      communityId: liveReading.communityId,
                      itemId: liveReading.id,
                      url: liveReading.url,
                      signal: "like",
                    });
                    if (step !== "communities") setStep("tailor");
                  },
                }
              : null
          }
          onView={setView}
          onHome={() => {
            if ((step === "tailor" && tailorPhase === "done") || step === "communities") {
              openCommunities();
              return;
            }
            setReading(null);
            setActiveTabId(null);
            setScreen(community ? "feed" : "home");
            if (!community) setStep("create");
          }}
          onOpenCommunity={(id) => {
            setActiveId(id);
            setReading(null);
            setActiveTabId(null);
            setScreen("feed");
          }}
          onCreate={openSetup}
        >
          {screen === "setup" ? (
            <SetupView
              key={pendingName || "new"}
              initialName={pendingName}
              initialEmoji={pendingEmoji || undefined}
              initialColor={pendingName ? pendingColor : undefined}
              initialProfile={pendingName === LANDSCAPE_NAME ? landscapeProfile : undefined}
              guide={CREATE_GUIDE}
              onFields={onFields}
              onCancel={() => {
                setPendingName("");
                setScreen(community ? "feed" : "home");
                setStep(community ? "search" : "create");
              }}
              onColorChange={setDraftColor}
              onCreated={async (id) => {
                setActiveId(id);
                setScreen("feed");
                setStep("search");
                setSnap(snapshot());
              }}
            />
          ) : null}
          {screen === "read" && readingOxbow ? <OxbowPage /> : null}
          {screen === "read" && activeTab && !readingOxbow ? (
            <ArticleHeader title={liveReading?.title || activeTab.title} url={activeTab.url} />
          ) : null}
          {screen === "home" || screen === "feed" ? (
            <FeedView
              community={screen === "feed" ? community : null}
              communities={snap.communities}
              items={
                step === "communities" && screen === "home"
                  ? mixCommunityPreview(withoutPainter(snap.items), LANDSCAPE_NAME)
                  : screen === "feed"
                    ? withoutPainter(searchItems(snap.items, revealed))
                    : []
              }
              homeTitle="My Communities"
              digest={[]}
              itemsReady={revealed !== 0}
              view={view}
              onPreviewName={adoptPreview}
              onOpen={(item) => openItem(snap.items.find((entry) => entry.id === item.id) ?? item)}
              onOpenUrl={(url) => {
                const item = snap.items.find((entry) => entry.url === url);
                if (!item) return;
                openItem(item);
              }}
              onChanged={() => setSnap(snapshot())}
              onRefresh={async () => {
                if (activeId) await malo().refresh(activeId);
              }}
              onManage={() => undefined}
              onCreate={openSetup}
              filling={step === "search" && !packed}
              rows={step === "search" || step === "tailor"}
              onOpenCommunity={(id) => {
                setActiveId(id);
                setScreen("feed");
              }}
            />
          ) : null}
        </AppWindow>
      </div>
    </div>
  );
}

function StepCopy({ step }: { step: StepId }) {
  const shown = useRef(step);
  const [copy, setCopy] = useState(step);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (shown.current === step) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      shown.current = step;
      setCopy(step);
      setVisible(true);
      return;
    }
    setVisible(false);
    const timer = window.setTimeout(() => {
      shown.current = step;
      setCopy(step);
      setVisible(true);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [step]);

  const entry = STEPS.find((item) => item.id === copy);

  return (
    <div
      className={cn(
        "min-w-0 flex-1 transition-opacity duration-300 ease-out motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
      )}
      aria-live="polite"
    >
      {entry ? <h3 className="max-w-[810px] font-heading text-[22px] tracking-tight text-pretty text-neutral-300">{entry.title}</h3> : null}
    </div>
  );
}

function placeTarget(root: HTMLElement, step: StepId, phase: TailorPhase) {
  if (root.querySelector("[data-icon-open]")) {
    root.querySelector(".kom-target")?.classList.remove("kom-target");
    return;
  }
  const next = findTarget(root, step, phase);
  const prev = root.querySelector<HTMLElement>(".kom-target");
  if (prev === next) return;
  prev?.classList.remove("kom-target");
  next?.classList.add("kom-target");
}

function findTarget(root: HTMLElement, step: StepId, phase: TailorPhase): HTMLElement | null {
  if (step === "create") {
    const icon = root.querySelector<HTMLElement>("[data-icon-pending]");
    if (icon) return icon;
    const name = root.querySelector<HTMLInputElement>("#name");
    if (name && !name.value.trim()) return highlightBox(name);
    const profile = root.querySelector<HTMLTextAreaElement>("#community-profile");
    if (profile && !profile.value.trim()) return highlightBox(profile);
    const create = [...root.querySelectorAll("button")].find((button) => button.textContent?.includes("Form Community"));
    if (create) return create;
    return root.querySelector<HTMLElement>("[data-preview-name]");
  }
  if (step === "tailor") {
    if (phase === "done") return root.querySelector<HTMLElement>('[data-rail="home"]');
    const card = root.querySelector<HTMLElement>(`[data-tile-url="${OXBOW_URL}"]`);
    if (phase === "return") return root.querySelector<HTMLElement>('[data-tab="community"]');
    if (phase === "like") return card?.querySelector<HTMLElement>('button[aria-label="More like this"]') ?? null;
    if (phase === "pick" || phase === "revisit") return card;
    return null;
  }
  return null;
}

function highlightBox(el: HTMLElement): HTMLElement {
  return el.closest<HTMLElement>("[data-highlight-bounds]") ?? el;
}
