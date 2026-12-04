import type { Community, CommunityColor } from "@malo/core";
import { Globe } from "iconoir-react";
import { Children, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { landscapeCommunity, landscapeItems, previewFor } from "@/data";
import { CommunitiesMark } from "@/icons";
import { AppWindow } from "./frame";
import tasteProfile from "./boards/taste-profile.jpg";
import memory from "./boards/memory.jpg";
import digitany from "./boards/digitany.png";
import maps from "./boards/maps.jpg";
import horses from "./boards/horses.jpg";
import mars from "./boards/mars.jpg";
import tableTennis from "./boards/table-tennis.jpg";
import typePoster from "./boards/type.png";
import aside from "./boards/aside.png";
import asideBrowser from "./boards/aside-browser.png";
import anara from "./boards/anara.png";
import arcWindows from "./boards/arc-windows.png";
import air from "./boards/air.png";
import kassian from "./boards/kassian.png";
import landscape from "./boards/landscape.jpg";
import autumn from "./boards/autumn.png";
import sunspellIcon from "./favicons/sunspell.svg";
import cursorIcon from "./favicons/cursor.svg";
import metIcon from "./favicons/met.png";
import aitherLightIcon from "./favicons/aither-light.svg";
import aitherDarkIcon from "./favicons/aither-dark.svg";

const INSPIRATION = "My Communities";

const OPEN_TABS = [
  { id: "sunspell", title: "Sunspell", favicon: sunspellIcon },
  { id: "challenge", title: "Challenge · Sunspell", favicon: sunspellIcon },
  { id: "agents", title: "Agents", favicon: cursorIcon },
  { id: "met", title: 'Results for "blue landscape" - The Metropolitan Museum of Art', favicon: metIcon },
  { id: "sentropy", title: "Aither ︱ Design & Technology Studio", favicon: aitherLightIcon },
] as const;

type BoardCard = {
  src: string;
  alt: string;
  label: string;
  date: string;
  site: string;
  lead?: boolean;
};

type BoardRoom = {
  id: string;
  name: string;
  emoji: string;
  color: CommunityColor;
  images: BoardCard[];
};

const ROOMS: BoardRoom[] = [
  {
    id: "neo-future",
    name: "Neo future",
    emoji: "✨",
    color: "grape",
    images: [
      {
        src: tasteProfile,
        alt: "Spotify Taste Profile, a dark grid with artist portraits, album covers, and a music taste card",
        label: "Taste Profile",
        date: "Oct 4",
        site: "spotify.com",
        lead: true,
      },
      {
        src: memory,
        alt: "An Are.na channel, memory what:block, a dark grid of memory images and quotes",
        label: "memory what:block",
        date: "Oct 4",
        site: "are.na",
        lead: true,
      },
      { src: digitany, alt: "Social Distance, a Digitany poster with a pixel compass", label: "Digitany", date: "Oct 4", site: "bagerich.com" },
      { src: maps, alt: "A collage of game and city maps", label: "Game and city maps", date: "Oct 4", site: "are.na" },
      { src: horses, alt: "Horses in a field, broken into pixel tiles", label: "Horses in a field", date: "Oct 3", site: "are.na" },
    ],
  },
  {
    id: "space",
    name: "Space",
    emoji: "🌙",
    color: "mango",
    images: [{ src: mars, alt: "Surviving Mars, a colony under an orange sky", label: "Surviving Mars", date: "Oct 2", site: "paradoxinteractive.com" }],
  },
  {
    id: "b2b-saas",
    name: "B2B SaaS",
    emoji: "💼",
    color: "pool",
    images: [
      {
        src: asideBrowser,
        alt: "Aside: anything you do in a browser, above a row of app icons",
        label: "Aside",
        date: "Oct 4",
        site: "aside.com",
        lead: true,
      },
      {
        src: anara,
        alt: "Anara, how it works: a research library for the KRAS G12C program",
        label: "Anara",
        date: "Oct 4",
        site: "anara.com",
        lead: true,
      },
      {
        src: arcWindows,
        alt: "Arc is on Windows, a blue desktop with a beta tester counter",
        label: "Arc on Windows",
        date: "Oct 4",
        site: "arc.net",
        lead: true,
      },
      {
        src: air,
        alt: "Air, your agent for creative tasks, open in a browser",
        label: "Air",
        date: "Oct 4",
        site: "air.inc",
        lead: true,
      },
      { src: tableTennis, alt: "A poster for tiny table tennis in Brooklyn", label: "Tiny table tennis", date: "Oct 1", site: "itsnicethat.com" },
      { src: typePoster, alt: "Overlapping translucent letterforms", label: "Overlapping letterforms", date: "Sep 30", site: "gurafiku.com" },
      { src: aside, alt: "Aside, a browser with an assistant on a cloud homepage", label: "Aside", date: "Sep 29", site: "aside.com" },
    ],
  },
  {
    id: "nature",
    name: "Nature",
    emoji: "🌱",
    color: "lime",
    images: [
      { src: kassian, alt: "Alex Kassian tour poster", label: "Alex Kassian tour", date: "Sep 28", site: "ra.co" },
      { src: landscape, alt: "An autumn mountain landscape with a cabin", label: "Autumn mountain landscape", date: "Sep 27", site: "wikiart.org" },
      { src: autumn, alt: "Finding a bit of autumn, a painted leaf and berries", label: "Finding a bit of autumn", date: "Sep 26", site: "itsnicethat.com" },
    ],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function cardStamp(date: string) {
  const [month, day] = date.split(" ");
  const monthIndex = MONTHS.indexOf(month ?? "");
  const dayNumber = Number(day);
  if (monthIndex < 0 || !Number.isFinite(dayNumber)) return 0;
  return monthIndex * 100 + dayNumber;
}

const CARDS = ROOMS.flatMap((room) => room.images.map((image) => ({ ...image, community: room.name }))).sort(
  (a, b) => cardStamp(b.date) - cardStamp(a.date) || Number(Boolean(b.lead)) - Number(Boolean(a.lead)),
);

export type InspirationCard = BoardCard & { community: string };

export const LANDSCAPE_BOARD: InspirationCard[] = landscapeItems.map((item) => {
  const preview = previewFor(item.url);
  const found = new Date(item.foundAt);
  return {
    src: preview.image,
    alt: item.summary ? `${item.title} by ${item.summary}` : item.title,
    label: item.title,
    date: `${MONTHS[found.getUTCMonth()]} ${found.getUTCDate()}`,
    site: preview.site,
    community: landscapeCommunity.name,
  };
});

function roomCommunity(room: BoardRoom): Community {
  return {
    id: room.id,
    name: room.name,
    emoji: room.emoji,
    color: room.color,
    type: "project",
    description: "",
    taste: { about: "", include: [], exclude: [], examples: [] },
    schedule: "daily",
    captureEnabled: false,
    location: null,
    profileText: null,
    lastRunAt: null,
    createdAt: "2026-10-04T16:00:00.000Z",
  };
}

export function InspirationScreen({
  tone = "light",
  label = INSPIRATION,
  cards = CARDS,
  communities = ROOMS.map(roomCommunity),
  columns,
  tabs = true,
  captions = false,
}: {
  tone?: "light" | "dark";
  label?: string;
  cards?: InspirationCard[];
  communities?: Community[];
  columns?: number;
  tabs?: boolean;
  captions?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phone, setPhone] = useState(false);
  const aitherIcon = tone === "dark" ? aitherDarkIcon : aitherLightIcon;

  useLayoutEffect(() => {
    const frame = rootRef.current?.closest(".screen-frame");
    if (!(frame instanceof HTMLElement)) return;
    const apply = () => {
      const narrow = frame.clientWidth < 720;
      frame.classList.toggle("screen-phone", narrow);
      setPhone(narrow);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(frame);
    return () => {
      observer.disconnect();
      frame.classList.remove("screen-phone");
    };
  }, []);

  return (
    <div ref={rootRef} className="inspiration-screen">
      <AppWindow
        communities={communities}
        activeId={null}
        wash="neutral"
        chrome="app"
        view="gallery"
        onView={() => undefined}
        homeLabel={label}
        tone={tone}
        showNewTab={tabs}
        layout={phone ? "phone" : "desktop"}
        webTabs={
          tabs
            ? OPEN_TABS.map((tab) => ({
                id: tab.id,
                title: tab.title,
                favicon: tab.id === "sentropy" ? aitherIcon : tab.favicon,
                active: false,
                onSelect: () => undefined,
              }))
            : []
        }
        onHome={() => undefined}
        onOpenCommunity={() => undefined}
        onCreate={() => undefined}
      >
        <div className={phone ? "flex min-h-0 flex-1 flex-col overflow-hidden px-4 pt-5 pb-3" : "flex min-h-0 flex-1 flex-col overflow-hidden p-6"}>
          <div className="flex min-w-0 items-center gap-2 pb-2">
            <CommunitiesMark className="size-14 rounded-2xl" iconClassName="size-8" />
            <h1 className="min-w-0 font-heading text-2xl tracking-tight">{label}</h1>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            <InspirationBoard label={label} columns={phone ? 2 : columns}>
              {cards.map((card) => (
                <BoardTile key={card.src} card={card} caption={captions} />
              ))}
            </InspirationBoard>
          </div>
        </div>
      </AppWindow>
    </div>
  );
}

function InspirationBoard({ children, label, columns: fixedColumns }: { children: ReactNode; label: string; columns?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(fixedColumns ?? 3);

  useLayoutEffect(() => {
    if (fixedColumns) {
      setColumns(fixedColumns);
      return;
    }
    const screen = ref.current?.closest(".inspiration-screen");
    if (!screen) return;
    const apply = () => setColumns(screen.clientWidth > 1440 ? 5 : 3);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(screen);
    return () => observer.disconnect();
  }, [fixedColumns]);

  const lanes = Array.from({ length: columns }, () => [] as ReactNode[]);
  Children.toArray(children).forEach((child, index) => {
    lanes[index % columns]!.push(child);
  });

  return (
    <div ref={ref} className="flex items-start gap-x-3" aria-label={label}>
      {lanes.map((lane, index) => (
        <div key={index} className="flex min-w-0 flex-1 flex-col gap-5">
          {lane}
        </div>
      ))}
    </div>
  );
}

function BoardTile({ card, caption }: { card: (typeof CARDS)[number]; caption: boolean }) {
  const [iconOk, setIconOk] = useState(true);
  const favicon = siteFavicon(card.site);
  return (
    <figure className="overflow-hidden rounded-md bg-card ring-1 ring-foreground/10">
      <img src={card.src} alt={card.alt} referrerPolicy="no-referrer" className="block h-auto w-full" />
      {caption ? (
        <figcaption className="block px-3 py-2.5">
          <span className="mb-1 block truncate text-xs text-muted-foreground">{card.community}</span>
          <span className="flex items-start gap-2">
            <span className="line-clamp-2 min-w-0 flex-1 text-sm font-medium">{card.label}</span>
            <time className="shrink-0 pt-0.5 text-xs text-muted-foreground">{card.date}</time>
          </span>
          <span className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
            {favicon && iconOk ? (
              <img
                src={favicon}
                alt=""
                referrerPolicy="no-referrer"
                className="size-3.5 shrink-0 rounded-sm"
                onError={() => setIconOk(false)}
              />
            ) : (
              <Globe className="size-3.5 shrink-0" />
            )}
            <span className="min-w-0 truncate">{card.site}</span>
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}

function siteFavicon(site: string): string {
  const host = site.replace(/^https?:\/\//, "").split("/")[0];
  if (!host) return "";
  return `https://${host}/favicon.ico`;
}
