import type { Block, Community, CommunityColor, PageLayout, TasteProfile } from "@malo/core";
import { feedForCommunity, previewFor } from "./data";
import type { FeedItem, Settings } from "./types";

type SaveInput = {
  name?: string;
  emoji?: string;
  color?: CommunityColor;
  type?: Community["type"];
  description?: string;
  location?: string;
  profileText?: string;
  taste?: TasteProfile;
  schedule?: Community["schedule"];
  captureEnabled?: boolean;
};

const listeners = new Set<() => void>();

let communities: Community[] = [];
let items: FeedItem[] = [];
const liked = new Set<string>();

function emit() {
  for (const listener of listeners) listener();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function snapshot() {
  return { communities: communities.slice(), items: items.slice() };
}

export function resetStore() {
  communities = [];
  items = [];
  liked.clear();
  emit();
}

export function seedCommunity(input: SaveInput) {
  liked.clear();
  const community = communityFrom(input);
  communities = [community];
  items = feedForCommunity(community, liked);
  emit();
  return { community, items: items.slice() };
}

export function seedLibrary(entries: { community: Community; items: FeedItem[] }[]) {
  liked.clear();
  communities = entries.map((entry) => entry.community);
  items = entries.flatMap((entry) => entry.items);
  emit();
}

export function appendLibrary(entries: { community: Community; items: FeedItem[] }[]) {
  const ids = new Set(communities.map((entry) => entry.id));
  let changed = false;
  for (const entry of entries) {
    if (ids.has(entry.community.id)) continue;
    communities = [...communities, entry.community];
    items = [...items, ...entry.items];
    ids.add(entry.community.id);
    changed = true;
  }
  if (changed) emit();
}

const settings: Settings = {
  perRunUsd: "0.50",
  monthlyUsd: "10",
  spentThisMonth: 0,
  location: "",
  modelProvider: "",
  modelName: "",
  homeBackdrop: false,
  secrets: {},
  version: "0.1.0",
};

function communityFrom(input: SaveInput): Community {
  return {
    id: crypto.randomUUID(),
    name: (input.name || "Untitled").trim() || "Untitled",
    emoji: input.emoji || "🧑",
    color: input.color || "neutral",
    type: input.type || "people",
    description: input.description || "",
    taste: input.taste || { about: "", include: [], exclude: [], examples: [] },
    schedule: input.schedule || "daily",
    captureEnabled: Boolean(input.captureEnabled),
    location: input.location ? input.location : null,
    profileText: input.profileText ? input.profileText : null,
    lastRunAt: null,
    createdAt: new Date().toISOString(),
  };
}

function feedFor(communityId: string | null) {
  const list = communityId ? items.filter((item) => item.communityId === communityId) : items;
  return { items: list, digest: [] as FeedItem[] };
}

export function malo() {
  return {
    async state() {
      return { communities: communities.slice(), settings, feed: feedFor(null) };
    },
    async feed(communityId: string | null) {
      return feedFor(communityId);
    },
    async saveCommunity(input: SaveInput) {
      const community = communityFrom(input);
      communities = [...communities, community];
      emit();
      return community;
    },
    async refresh(id: string) {
      const community = communities.find((entry) => entry.id === id);
      if (!community) return { itemsFound: 0, costUsd: 0, errors: ["That community is missing."], stopped: false };
      const next = feedForCommunity(community, liked);
      items = [...items.filter((item) => item.communityId !== id), ...next];
      emit();
      return { itemsFound: next.length, costUsd: 0, errors: [], stopped: false };
    },
    async blocks(_communityId: string): Promise<Block[]> {
      return [];
    },
    async layout(_communityId: string): Promise<PageLayout | null> {
      return null;
    },
    async previewPage(url: string) {
      return previewFor(url);
    },
    async feedback(input: { communityId?: string; itemId?: string | null; url?: string; signal?: string }) {
      if (!input.itemId) return;
      if (input.signal === "like") {
        liked.add(input.itemId);
        items = items.map((item) => (item.id === input.itemId ? { ...item, liked: true } : item));
        emit();
      }
      if (input.signal === "skip") {
        items = items.filter((item) => item.id !== input.itemId);
        emit();
      }
    },
    async saveBlock(input: {
      id?: string;
      communityId: string;
      kind: Block["kind"];
      text?: string;
      url?: string;
      title?: string;
      afterId?: string | null;
    }) {
      const block: Block = {
        id: input.id || crypto.randomUUID(),
        communityId: input.communityId,
        position: 0,
        kind: input.kind,
        text: input.text ?? "",
        url: input.url ?? "",
        title: input.title ?? "",
      };
      return block;
    },
    async deleteBlock(_id: string) {},
    async saveLayout(input: { communityId: string; pinned: string[]; order: string[] }) {
      return { pinned: input.pinned, order: input.order };
    },
    async pickImage() {
      return null;
    },
  };
}
