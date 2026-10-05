import { Heart, HeartSolid, NavArrowLeft } from "iconoir-react";
import { Button } from "@/components/ui/button";
import type { FeedItem } from "@/types";

export function ReadPane({
  item,
  liked,
  onBack,
  onLike,
}: {
  item: FeedItem;
  liked: boolean;
  onBack: () => void;
  onLike: () => void;
}) {
  return (
    <div data-read className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-8 py-8">
        <button
          type="button"
          onClick={onBack}
          className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <NavArrowLeft className="size-4" />
          {item.communityName}
        </button>
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">{host(item.url)}</p>
          <h1 className="font-heading text-3xl tracking-tight text-balance">{item.title}</h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed">{item.summary}</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <Button variant="ghost" aria-label="More like this" aria-pressed={liked} disabled={liked} onClick={onLike}>
            {liked ? <HeartSolid className="text-rose-600" /> : <Heart />}
            {liked ? "Kept" : "More like this"}
          </Button>
          {liked ? <p className="text-sm text-muted-foreground">The heart stays on. The next sweep leans this way.</p> : null}
        </div>
      </div>
    </div>
  );
}

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
