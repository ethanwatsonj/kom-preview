import type { Community, CommunityColor, PagePreview } from "@malo/core";
import type { FeedItem } from "./types";
import showCrowd from "./previews/show-crowd.jpg";
import showRoom from "./previews/show-room.jpg";
import popCrowd from "./previews/pop-crowd.jpg";
import neuPlayer from "./previews/neu-player.svg";
import neuWallet from "./previews/neu-wallet.svg";
import neuControls from "./previews/neu-controls.svg";
import vercelShot from "./previews/vercel.svg";
import geistShot from "./previews/geist.svg";
import ycShot from "./previews/yc.svg";

type Shot = {
  url: string;
  title: string;
  image: string;
  width: number;
  height: number;
  site: string;
  venue?: string;
  eventDate?: string;
  foundAt: string;
  kind: FeedItem["kind"];
};

const previews = new Map<string, PagePreview>();

function space(input: {
  id: string;
  name: string;
  emoji: string;
  color: CommunityColor;
  description: string;
  include: string[];
  type?: Community["type"];
}): Community {
  return {
    id: input.id,
    name: input.name,
    emoji: input.emoji,
    color: input.color,
    type: input.type ?? "project",
    description: input.description,
    taste: { about: input.description, include: input.include, exclude: [], examples: [] },
    schedule: "daily",
    captureEnabled: false,
    location: null,
    profileText: null,
    lastRunAt: "2026-10-04T14:00:00.000Z",
    createdAt: "2026-10-03T16:00:00.000Z",
  };
}

function shots(community: Community, entries: Shot[], liked: ReadonlySet<string>): FeedItem[] {
  return entries.map((entry) => {
    previews.set(entry.url, {
      title: entry.title,
      description: entry.venue ?? "",
      image: entry.image,
      imageWidth: entry.width,
      imageHeight: entry.height,
      video: "",
      icon: "",
      site: entry.site,
    });
    const id = `${community.id}:${entry.url}`;
    return {
      id,
      communityId: community.id,
      url: entry.url,
      title: entry.title,
      summary: "",
      kind: entry.kind,
      sourceId: "search",
      foundAt: entry.foundAt,
      score: 0.9,
      status: null,
      eventDate: entry.eventDate ?? null,
      venue: entry.venue ?? null,
      price: null,
      communityName: community.name,
      communityType: community.type,
      communityEmoji: community.emoji,
      communityColor: community.color,
      liked: liked.has(id),
    };
  });
}

const bedroom = space({
  id: "bedroom-artists",
  name: "Bedroom Artists",
  emoji: "🎵",
  color: "punch",
  type: "connecting",
  description: "Indie shows close by, the small rooms and the bills worth leaving the house for.",
  include: ["Bedroom-pop and indie bills", "Rooms in the city this month", "Artists who still play small"],
});

const neu = space({
  id: "neumorphism",
  name: "Neumorphism",
  emoji: "💡",
  color: "honey",
  description: "Soft interface work. Product designers still pushing light, shadow, and extruded controls.",
  include: ["Soft UI and neumorphic product work", "Interface studies with real depth", "Designers publishing the system, not a shot dump"],
});

const devTools = space({
  id: "dev-tools",
  name: "Dev Tools",
  emoji: "🔧",
  color: "neutral",
  description: "The minimal tools. Vercel, Geist, and the YC startups that look like they were set in one typeface.",
  include: ["Vercel and Geist", "Y Combinator startups with a quiet interface", "Developer tools that stay black, white, and spare"],
});

const bedroomShots: Shot[] = [
  {
    url: "https://www.websterhall.com/events/clairo",
    title: "Clairo",
    image: showCrowd,
    width: 1400,
    height: 1050,
    site: "websterhall.com",
    venue: "Webster Hall",
    eventDate: "2026-10-18",
    foundAt: "2026-10-04T13:10:00.000Z",
    kind: "event",
  },
  {
    url: "https://www.musichallofwilliamsburg.com/events/snail-mail",
    title: "Snail Mail",
    image: popCrowd,
    width: 1400,
    height: 1050,
    site: "musichallofwilliamsburg.com",
    venue: "Music Hall of Williamsburg",
    eventDate: "2026-10-24",
    foundAt: "2026-10-04T12:20:00.000Z",
    kind: "event",
  },
  {
    url: "https://www.bowerypresents.com/events/beabadoobee",
    title: "Beabadoobee",
    image: showRoom,
    width: 1400,
    height: 1750,
    site: "bowerypresents.com",
    venue: "Brooklyn Steel",
    eventDate: "2026-11-07",
    foundAt: "2026-10-03T18:00:00.000Z",
    kind: "event",
  },
];

const neuShots: Shot[] = [
  {
    url: "https://neumorphism.io",
    title: "Soft UI player",
    image: neuPlayer,
    width: 1000,
    height: 1280,
    site: "neumorphism.io",
    foundAt: "2026-10-04T10:00:00.000Z",
    kind: "case_study",
  },
  {
    url: "https://uxdesign.cc/neumorphism-in-user-interfaces-b47cef3bf3a6",
    title: "Neumorphic wallet",
    image: neuWallet,
    width: 1400,
    height: 960,
    site: "uxdesign.cc",
    foundAt: "2026-10-03T14:12:00.000Z",
    kind: "case_study",
  },
  {
    url: "https://dribbble.com/tags/neumorphism",
    title: "Room controls",
    image: neuControls,
    width: 1000,
    height: 1180,
    site: "dribbble.com",
    foundAt: "2026-10-02T19:05:00.000Z",
    kind: "case_study",
  },
];

const devShots: Shot[] = [
  {
    url: "https://vercel.com",
    title: "Vercel",
    image: vercelShot,
    width: 1440,
    height: 900,
    site: "vercel.com",
    foundAt: "2026-10-04T09:40:00.000Z",
    kind: "article",
  },
  {
    url: "https://vercel.com/geist",
    title: "Geist",
    image: geistShot,
    width: 1440,
    height: 1000,
    site: "vercel.com/geist",
    foundAt: "2026-10-03T12:15:00.000Z",
    kind: "article",
  },
  {
    url: "https://www.ycombinator.com/companies",
    title: "Y Combinator",
    image: ycShot,
    width: 1100,
    height: 1400,
    site: "ycombinator.com",
    foundAt: "2026-10-02T17:30:00.000Z",
    kind: "article",
  },
];

const catalog: { community: Community; entries: Shot[] }[] = [
  { community: bedroom, entries: bedroomShots },
  { community: neu, entries: neuShots },
  { community: devTools, entries: devShots },
];

export const demoLibrary: { community: Community; items: FeedItem[] }[] = catalog.map((entry) => ({
  community: entry.community,
  items: shots(entry.community, entry.entries, new Set()),
}));

export function demoPreview(url: string): PagePreview | undefined {
  return previews.get(url);
}

export function demoFeed(community: Community, liked: ReadonlySet<string> = new Set()): FeedItem[] | null {
  const entry = catalog.find((item) => item.community.id === community.id || item.community.name === community.name);
  if (!entry) return null;
  return shots(community, entry.entries, liked);
}

export function mixCommunityPreview(items: FeedItem[], landscapeName: string): FeedItem[] {
  const groups = new Map<string, FeedItem[]>();
  const order: string[] = [];
  for (const item of items) {
    let bucket = groups.get(item.communityId);
    if (!bucket) {
      bucket = [];
      groups.set(item.communityId, bucket);
      order.push(item.communityId);
    }
    const landscape = item.communityName === landscapeName;
    const cap = landscape ? 2 : 3;
    if (bucket.length >= cap) continue;
    if (landscape && bucket.length === 1) {
      const kindred = items.find((entry) => entry.communityId === item.communityId && entry.url.includes("Kindred_Spirits"));
      bucket.push(kindred ?? item);
      continue;
    }
    bucket.push(item);
  }
  const buckets = order.map((id) => groups.get(id) ?? []);
  const mixed: FeedItem[] = [];
  const depth = Math.max(0, ...buckets.map((bucket) => bucket.length));
  for (let index = 0; index < depth; index += 1) {
    for (const bucket of buckets) {
      const item = bucket[index];
      if (item && !mixed.some((entry) => entry.id === item.id)) mixed.push(item);
    }
  }
  return mixed;
}
