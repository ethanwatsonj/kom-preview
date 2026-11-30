import type { Community, CommunityColor } from "@malo/core";
import type { CommunityView } from "@/types";
import { Globe, Heart, HeartSolid, List, NavArrowLeft, NavArrowRight, Plus, Refresh, Settings, ViewGrid } from "iconoir-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CaptureIcon, CommunitiesIcon, CommunityIcon, GlobeSpin } from "@/icons";
import { cn } from "@/lib/utils";

export function AppWindow({
  communities,
  activeId,
  wash,
  chrome = "card",
  view = "gallery",
  controls = true,
  searching = false,
  address = "",
  onBack,
  keep,
  webTabs = [],
  onSelectPage,
  onView,
  onHome,
  onOpenCommunity,
  onCreate,
  creating = false,
  homeLabel = "My Spaces",
  tone = "light",
  showNewTab = true,
  layout = "desktop",
  children,
}: {
  communities: Community[];
  activeId: string | null;
  wash: CommunityColor | null;
  chrome?: "card" | "app";
  view?: CommunityView;
  controls?: boolean;
  searching?: boolean;
  address?: string;
  onBack?: () => void;
  keep?: { liked: boolean; onLike: () => void } | null;
  webTabs?: { id: string; title: string; active: boolean; onSelect: () => void; mark?: "met"; favicon?: string }[];
  onSelectPage?: () => void;
  onView?: (view: CommunityView) => void;
  onHome: () => void;
  onOpenCommunity: (id: string) => void;
  onCreate: () => void;
  creating?: boolean;
  homeLabel?: string;
  tone?: "light" | "dark";
  showNewTab?: boolean;
  layout?: "desktop" | "phone";
  children: ReactNode;
}) {
  const liquid = tone === "dark";
  const active = communities.find((community) => community.id === activeId) ?? null;
  const webActive = webTabs.some((tab) => tab.active);
  const rail = (
    <aside className={cn("kom-rail flex w-[72px] shrink-0 flex-col", chrome === "card" && "bg-background")}>
      <div className="kom-rail-body flex min-h-0 w-full flex-1 flex-col items-center gap-2 pt-12 pb-3">
        <RailButton label={homeLabel} rail="home" active={!creating && activeId === null} onClick={onHome}>
          <CommunitiesIcon className="size-7" />
        </RailButton>
        <Separator className="w-8" />
        <div className="flex min-h-0 w-full flex-1 flex-col items-center gap-2 overflow-y-auto">
          {communities.map((community) => (
            <RailButton
              key={community.id}
              label={community.name}
              active={!creating && community.id === activeId}
              onClick={() => onOpenCommunity(community.id)}
            >
              <CommunityIcon emoji={community.emoji} color={community.color} className="size-7" />
            </RailButton>
          ))}
        </div>
        <Separator className="w-8" />
        <div className="flex flex-col items-center gap-2">
          <RailButton label="New space" active={creating} onClick={onCreate}>
            <Plus className="size-5" />
          </RailButton>
          {chrome === "app" ? (
            <RailButton label="Settings" active={false} onClick={() => undefined}>
              <Settings className="size-5" />
            </RailButton>
          ) : null}
        </div>
      </div>
    </aside>
  );

  if (layout === "phone") {
    return (
      <div
        className={cn(
          "relative flex h-full min-h-0 flex-col overflow-hidden rounded-[16px] text-left text-foreground",
          liquid ? "dark kom-liquid" : "bg-background",
        )}
      >
        <main data-community-color={wash ?? "neutral"} className="community-page flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {children}
        </main>
        <div className="kom-phone-dock flex shrink-0 items-center gap-2 px-3 pt-1 pb-3">
          <CommunitySwitcher
            label={creating ? "New space" : (active?.name ?? homeLabel)}
            active
            onClick={active ? () => onOpenCommunity(active.id) : onHome}
          >
            {creating ? (
              <Plus className="size-5" />
            ) : active ? (
              <CommunityIcon emoji={active.emoji} color={active.color} className="size-5" />
            ) : (
              <CommunitiesIcon className="size-5" />
            )}
          </CommunitySwitcher>
          <div className="kom-url-callout min-w-0 flex-1">
            <Input
              aria-label="Address"
              placeholder="Search or enter address"
              value={address}
              readOnly
              tabIndex={-1}
              className="h-10 w-full rounded-full border-transparent bg-transparent px-3.5 text-sm shadow-none dark:bg-transparent"
            />
          </div>
          <div aria-label="Tabs" className="flex shrink-0 items-center">
            {webTabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                data-tab={tab.id}
                aria-label={tab.title}
                aria-current={tab.active ? "page" : undefined}
                onClick={tab.onSelect}
                style={{ zIndex: index + 1 }}
                className={cn(
                  "relative flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-300 ring-2 ring-[hsl(0_0%_13%)]",
                  index > 0 && "-ml-2",
                  tab.active && "bg-neutral-400",
                )}
              >
                {tab.favicon ? (
                  <img src={tab.favicon} alt="" className="size-4 shrink-0 rounded-[3px] object-contain" />
                ) : tab.mark === "met" ? (
                  <MetTabMark />
                ) : (
                  <Globe className="size-4 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (chrome === "card") {
    return (
      <div className="relative flex h-full min-h-0 overflow-hidden rounded-[16px] bg-background text-left text-foreground shadow-[0_28px_80px_-36px_rgba(24,16,32,0.55)] ring-1 ring-black/10">
        <TrafficLights />
        {rail}
        <main
          data-community-color={wash ?? "neutral"}
          className="community-page flex min-h-0 min-w-0 flex-1 flex-col"
        >
          {children}
        </main>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex h-full min-h-0 overflow-hidden rounded-[16px] text-left text-foreground",
        liquid ? "dark kom-liquid" : "bg-background",
      )}
    >
      <TrafficLights />
      {rail}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="kom-toolbar-slot flex shrink-0">
          {creating ? null : <div className="kom-pages-spacer w-56 shrink-0" />}
          <div className="kom-toolbar-clip min-w-0 flex-1">
            <div className="kom-toolbar flex min-w-0">
              <BrowserBar
                view={view}
                onView={onView}
                controls={controls}
                address={address}
                onBack={onBack}
                keep={keep}
                onCommunity={!webActive}
              />
            </div>
          </div>
        </div>
        <div className="relative mr-2 mb-2 flex min-h-0 min-w-0 flex-1 overflow-hidden rounded-lg">
          <div className={cn("flex min-h-0 min-w-0 flex-1 overflow-hidden rounded-lg border", liquid && "kom-stage")}>
            {creating ? null : (
              <aside className={cn("kom-pages flex w-56 shrink-0 flex-col border-r", liquid ? "border-white/10 bg-transparent" : "bg-background")}>
                <div className="kom-pages-body flex min-h-0 w-full flex-1 flex-col">
                  <div className="flex flex-col gap-0.5 px-2 pt-2 pb-1">
                    <PageTab
                      tab="community"
                      label={active?.name ?? homeLabel}
                      active={!webActive}
                      busy={searching}
                      onSelect={onSelectPage}
                      icon={
                        searching ? (
                          <GlobeSpin className="size-4" />
                        ) : active ? (
                          <CommunityIcon emoji={active.emoji} color={active.color} className="size-4" />
                        ) : (
                          <CommunitiesIcon className="size-4" />
                        )
                      }
                    />
                    {webTabs.map((tab) => (
                      <PageTab
                        key={tab.id}
                        tab={tab.id}
                        label={tab.title}
                        active={tab.active}
                        onSelect={tab.onSelect}
                        icon={
                          tab.favicon ? (
                            <img src={tab.favicon} alt="" className="size-4 shrink-0 object-contain" />
                          ) : tab.mark === "met" ? (
                            <MetTabMark />
                          ) : (
                            <Globe className="size-4 shrink-0" />
                          )
                        }
                      />
                    ))}
                  </div>
                  {showNewTab ? (
                    <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 pb-2">
                      <Button variant="ghost" className="w-full justify-start rounded-xs font-normal text-muted-foreground">
                        <Plus data-icon="inline-start" />
                        New Tab
                      </Button>
                    </div>
                  ) : null}
                </div>
              </aside>
            )}
            <main className="community-page flex min-h-0 min-w-0 flex-1 flex-col">{children}</main>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrafficLights() {
  return (
    <div aria-hidden className="kom-traffic pointer-events-none absolute top-0 left-0 z-20 flex h-12 items-center gap-[9px] pl-3">
      <span className="traffic-light">
        <svg viewBox="0 0 28 28" className="size-full" fill="none">
          <path d="M7.6 7.6 20.4 20.4M20.4 7.6 7.6 20.4" stroke="currentColor" strokeWidth="3.15" strokeLinecap="round" />
        </svg>
      </span>
      <span className="traffic-light">
        <svg viewBox="0 0 28 28" className="size-full" fill="none">
          <path d="M7.8 14h12.4" stroke="currentColor" strokeWidth="3.7" strokeLinecap="round" />
        </svg>
      </span>
      <span className="traffic-light">
        <svg viewBox="0 0 28 28" className="size-full">
          <path fill="currentColor" d="M8.2 8.2h8.6L8.2 16.8V8.2zm11.6 11.6h-8.6l8.6-8.6v8.6z" />
        </svg>
      </span>
    </div>
  );
}

function BrowserBar({
  view,
  onView,
  controls,
  address = "",
  onBack,
  keep,
  onCommunity,
}: {
  view: CommunityView;
  onView?: (view: CommunityView) => void;
  controls: boolean;
  address?: string;
  onBack?: () => void;
  keep?: { liked: boolean; onLike: () => void } | null;
  onCommunity: boolean;
}) {
  const options = [
    { value: "gallery" as const, label: "Gallery", icon: ViewGrid },
    { value: "page" as const, label: "List", icon: List },
  ];
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex h-12 items-center gap-1.5 px-3">
        {controls ? (
          <>
        <Button variant="ghost" size="icon-sm" aria-label="Back" disabled={!onBack} onClick={onBack}>
          <NavArrowLeft />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Forward" disabled>
          <NavArrowRight />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Reload" disabled>
          <Refresh />
        </Button>
        <div className="w-[640px] min-w-0 max-w-full shrink">
          <Input
            aria-label="Address"
            placeholder="Search or enter address"
            value={address}
            readOnly
            tabIndex={-1}
            className="h-7 rounded-full border-foreground/10 bg-muted px-3 text-sm shadow-none"
          />
        </div>
        <div className="min-w-2 flex-1" />
        {onCommunity ? (
          <div role="group" aria-label="Space view" className="flex h-7 shrink-0 items-center rounded-[4px] bg-neutral-400 p-0.5">
            {options.map((option) => {
              const selected = view === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-label={option.label}
                  aria-pressed={selected}
                  className={cn(
                    "flex size-6 items-center justify-center rounded-[2px] text-muted-foreground",
                    selected ? "bg-card text-foreground shadow-sm" : "hover:text-foreground",
                  )}
                  onClick={() => onView?.(option.value)}
                >
                  <option.icon className="size-3.5" />
                </button>
              );
            })}
          </div>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              {keep ? (
                <Button variant="ghost" size="icon-sm" aria-label="More like this" aria-pressed={keep.liked} disabled={keep.liked} onClick={keep.onLike}>
                  {keep.liked ? <HeartSolid className="text-rose-600" /> : <Heart />}
                </Button>
              ) : (
                <Button variant="ghost" size="icon-sm" aria-label="Add as block" disabled>
                  <CaptureIcon className="size-3.5" />
                </Button>
              )}
            </TooltipTrigger>
            <TooltipContent side="left" sideOffset={6}>
              {keep ? "More like this" : "Add as block"}
            </TooltipContent>
          </Tooltip>
        )}
          </>
        ) : (
          <div className="min-w-2 flex-1" />
        )}
        <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-foreground">
          EW
        </span>
      </div>
    </div>
  );
}

function PageTab({
  tab,
  label,
  active,
  busy = false,
  icon,
  onSelect,
}: {
  tab: string;
  label: string;
  active: boolean;
  busy?: boolean;
  icon: ReactNode;
  onSelect?: () => void;
}) {
  return (
    <button
      type="button"
      data-tab={tab}
      aria-current={active ? "page" : undefined}
      aria-busy={busy || undefined}
      onClick={onSelect}
      className={cn(
        "flex w-full min-w-0 items-center gap-1.5 rounded-xs px-2 py-1.5 text-left text-sm font-medium",
        active ? "bg-neutral-400 text-foreground" : "text-muted-foreground hover:bg-neutral-300 hover:text-foreground",
      )}
    >
      {icon}
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </button>
  );
}

function MetTabMark() {
  return (
    <span aria-hidden className="flex size-4 shrink-0 items-center justify-center rounded-[3px] bg-[#e4002b] font-serif text-[10px] leading-none font-bold text-white">
      M
    </span>
  );
}

function CommunitySwitcher({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={`Switch space, ${label}`}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-foreground",
        active && "bg-neutral-400",
      )}
    >
      {children}
    </button>
  );
}

function RailButton({
  label,
  active,
  rail,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  rail?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          data-rail={rail}
          aria-label={label}
          aria-current={active ? "page" : undefined}
          onClick={onClick}
          className={cn(
            "group relative flex size-12 shrink-0 appearance-none items-center justify-center rounded-2xl border-0 bg-transparent text-foreground transition-[border-radius,background-color] hover:rounded-xl hover:bg-neutral-300",
            active && "rounded-xl bg-neutral-400 hover:bg-neutral-400",
          )}
        >
          <span
            className={cn(
              "pointer-events-none absolute top-1/2 -left-3 w-1 -translate-y-1/2 rounded-r-full bg-foreground transition-all",
              active ? "h-6 opacity-100" : "h-0 opacity-0 group-hover:h-4 group-hover:opacity-100",
            )}
          />
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={4}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
