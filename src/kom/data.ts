import type { Community, ItemKind } from "@malo/core";
import type { PagePreview } from "./core/page-preview.ts";
import { demoFeed, demoPreview } from "./demo-library";
import type { FeedItem } from "./types";
import oxbow from "./paintings/oxbow.jpg";
import titansGoblet from "./paintings/titans-goblet.jpg";
import consummation from "./paintings/consummation.jpg";
import catskill from "./paintings/catskill.jpg";
import sierraNevada from "./paintings/sierra-nevada.jpg";
import kindredSpirits from "./paintings/kindred-spirits.jpg";
import kaaterskill from "./paintings/kaaterskill.jpg";
import autumnHudson from "./paintings/autumn-hudson.jpg";

export const PORTFOLIO_ID = "product-design-portfolios";

export const portfolioCommunity: Community = {
  id: PORTFOLIO_ID,
  name: "Product Design Portfolios",
  emoji: "🎨",
  color: "grape",
  type: "project",
  description:
    "Personal sites of people who design and build software interfaces, and who publish the work on their own domain.",
  taste: {
    about:
      "Personal sites of people who design and build software interfaces, and who publish the work on their own domain.",
    include: [
      "A person’s own site, or a project page on it",
      "A case study of interface work on a personal domain",
      "An essay on interface craft, motion, or design judgment",
    ],
    exclude: [
      "Dribbble, Behance, and other shot galleries",
      "Award galleries and “best portfolios” listicles",
      "Template shops, agencies, courses, and anything behind a login",
    ],
    examples: ["https://rauno.me", "https://emilkowal.ski", "https://paco.me", "https://brianlovin.com", "https://joshpuckett.me"],
  },
  schedule: "daily",
  captureEnabled: false,
  location: null,
  profileText: null,
  lastRunAt: "2026-10-04T14:00:00.000Z",
  createdAt: "2026-10-03T16:00:00.000Z",
};

const entries: { url: string; title: string; summary: string; kind: ItemKind; foundAt: string }[] = [
  {
    url: "https://rauno.me",
    title: "Rauno Freiberg",
    summary: "Craft index, projects, and notes.",
    kind: "portfolio",
    foundAt: "2026-10-04T13:10:00.000Z",
  },
  {
    url: "https://emilkowal.ski",
    title: "Emil Kowalski",
    summary: "Essays on motion and the taste behind them.",
    kind: "article",
    foundAt: "2026-10-04T12:40:00.000Z",
  },
  {
    url: "https://paco.me",
    title: "Paco Coursey",
    summary: "Interface experiments, and the writing around them.",
    kind: "portfolio",
    foundAt: "2026-10-03T18:20:00.000Z",
  },
  {
    url: "https://brianlovin.com",
    title: "Brian Lovin",
    summary: "Writing, projects, and sites worth opening.",
    kind: "portfolio",
    foundAt: "2026-10-03T15:05:00.000Z",
  },
  {
    url: "https://joshpuckett.me",
    title: "Josh Puckett",
    summary: "A practice, the tools, and the writing.",
    kind: "portfolio",
    foundAt: "2026-10-02T19:30:00.000Z",
  },
  {
    url: "https://cassie.codes",
    title: "Cassie Evans",
    summary: "Motion studies you can play with.",
    kind: "article",
    foundAt: "2026-10-02T11:15:00.000Z",
  },
  {
    url: "https://henry.codes",
    title: "Henry Heffernan",
    summary: "Interface studies and visual experiments.",
    kind: "case_study",
    foundAt: "2026-10-01T16:45:00.000Z",
  },
];

export function portfolioFeed(community: Community, liked: ReadonlySet<string> = new Set()): FeedItem[] {
  return entries.map((entry) => {
    const id = `${community.id}:${entry.url}`;
    return {
      id,
      communityId: community.id,
      url: entry.url,
      title: entry.title,
      summary: entry.summary,
      kind: entry.kind,
      sourceId: "search",
      foundAt: entry.foundAt,
      score: 0.9,
      status: null,
      eventDate: null,
      venue: null,
      price: null,
      communityName: community.name,
      communityType: community.type,
      communityEmoji: community.emoji,
      communityColor: community.color,
      liked: liked.has(id),
    };
  });
}

export const portfolioItems = portfolioFeed(portfolioCommunity);

export const LANDSCAPE_ID = "forgotten-landscape-artworks";
export const LANDSCAPE_NAME = "Forgotten Landscape Artworks";

export const landscapeProfile =
  "Paintings and studies of landscape, especially work that has slipped out of view. The Hudson River School, and the pictures around it.";

export const landscapeCommunity: Community = {
  id: LANDSCAPE_ID,
  name: LANDSCAPE_NAME,
  emoji: "🎨",
  color: "pool",
  type: "project",
  description: landscapeProfile,
  taste: {
    about: landscapeProfile,
    include: [
      "Hudson River School paintings and studies",
      "Nineteenth-century American landscape, especially the Catskills and the Hudson",
      "Museum and archive pages for Cole, Durand, Church, Bierstadt, Gifford, and Cropsey",
    ],
    exclude: [
      "Contemporary landscape photography",
      "Posters, prints for sale, and decor roundups",
      "Travel guides and hiking writeups",
    ],
    examples: [
      "https://en.wikipedia.org/wiki/The_Oxbow",
      "https://en.wikipedia.org/wiki/Kindred_Spirits_(painting)",
      "https://en.wikipedia.org/wiki/Among_the_Sierra_Nevada,_California",
    ],
  },
  schedule: "daily",
  captureEnabled: false,
  location: null,
  profileText: null,
  lastRunAt: "2026-10-04T14:00:00.000Z",
  createdAt: "2026-10-03T16:00:00.000Z",
};

export const landscapeWorks: {
  url: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  title: string;
  summary: string;
  foundAt: string;
}[] = [
  {
    url: "https://en.wikipedia.org/wiki/The_Oxbow",
    image: oxbow,
    imageWidth: 1280,
    imageHeight: 870,
    title: "The Oxbow",
    summary: "Thomas Cole",
    foundAt: "2026-10-04T13:10:00.000Z",
  },
  {
    url: "https://en.wikipedia.org/wiki/The_Titan%27s_Goblet",
    image: titansGoblet,
    imageWidth: 1280,
    imageHeight: 1501,
    title: "The Titan's Goblet",
    summary: "Thomas Cole",
    foundAt: "2026-10-04T12:40:00.000Z",
  },
  {
    url: "https://en.wikipedia.org/wiki/The_Course_of_Empire_(paintings)",
    image: consummation,
    imageWidth: 1280,
    imageHeight: 868,
    title: "The Consummation",
    summary: "Thomas Cole",
    foundAt: "2026-10-03T18:20:00.000Z",
  },
  {
    url: "https://commons.wikimedia.org/w/index.php?title=File:Cole_Thomas_View_on_the_Catskill_Early_Autumn_1837.jpg&uselang=en",
    image: catskill,
    imageWidth: 908,
    imageHeight: 557,
    title: "View on the Catskill",
    summary: "Thomas Cole",
    foundAt: "2026-10-03T15:05:00.000Z",
  },
  {
    url: "https://en.wikipedia.org/wiki/Among_the_Sierra_Nevada,_California",
    image: sierraNevada,
    imageWidth: 1600,
    imageHeight: 956,
    title: "Among the Sierra Nevada",
    summary: "Albert Bierstadt",
    foundAt: "2026-10-02T19:30:00.000Z",
  },
  {
    url: "https://en.wikipedia.org/wiki/Kindred_Spirits_(painting)",
    image: kindredSpirits,
    imageWidth: 1280,
    imageHeight: 1591,
    title: "Kindred Spirits",
    summary: "Asher Durand",
    foundAt: "2026-10-02T11:15:00.000Z",
  },
  {
    url: "https://commons.wikimedia.org/w/index.php?title=File:Gifford_Sanford_Robinson_A_Gorge_In_The_Mountains.jpg&uselang=en",
    image: kaaterskill,
    imageWidth: 1331,
    imageHeight: 1600,
    title: "Kaaterskill Clove",
    summary: "Sanford Gifford",
    foundAt: "2026-10-01T16:45:00.000Z",
  },
  {
    url: "https://commons.wikimedia.org/w/index.php?title=File:Autumn--On_the_Hudson_River-1860-Jasper_Francis_Cropsey.jpg&uselang=en",
    image: autumnHudson,
    imageWidth: 1280,
    imageHeight: 704,
    title: "Autumn on the Hudson River",
    summary: "Jasper Cropsey",
    foundAt: "2026-10-01T11:00:00.000Z",
  },
];

export function landscapeFeed(community: Community, liked: ReadonlySet<string> = new Set()): FeedItem[] {
  return landscapeWorks.map((entry) => {
    const id = `${community.id}:${entry.url}`;
    return {
      id,
      communityId: community.id,
      url: entry.url,
      title: entry.title,
      summary: entry.summary,
      kind: "article" as const,
      sourceId: "search",
      foundAt: entry.foundAt,
      score: 0.9,
      status: null,
      eventDate: null,
      venue: entry.summary,
      price: null,
      communityName: community.name,
      communityType: community.type,
      communityEmoji: community.emoji,
      communityColor: community.color,
      liked: liked.has(id),
    };
  });
}

export const landscapeItems = landscapeFeed(landscapeCommunity);

export function feedForCommunity(community: Community, liked: ReadonlySet<string> = new Set()): FeedItem[] {
  if (community.name === LANDSCAPE_NAME) return landscapeFeed(community, liked);
  return demoFeed(community, liked) ?? portfolioFeed(community, liked);
}

export function previewFor(url: string): PagePreview {
  const demo = demoPreview(url);
  if (demo) return demo;
  const painting = landscapeWorks.find((item) => item.url === url);
  const entry = entries.find((item) => item.url === url);
  let site = url;
  try {
    site = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    site = url;
  }
  return {
    title: painting?.title ?? entry?.title ?? "",
    description: painting ? "" : (entry?.summary ?? ""),
    image: painting?.image ?? "",
    imageWidth: painting?.imageWidth ?? 0,
    imageHeight: painting?.imageHeight ?? 0,
    video: "",
    icon: "",
    site,
  };
}
