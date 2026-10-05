import { useState } from "react";
import { FeedView } from "@/feed-view";
import { landscapeCommunity, landscapeItems, portfolioCommunity, portfolioItems } from "@/data";
import type { CommunityView, FeedItem } from "@/types";
import { AppWindow } from "./frame";
import { ReadPane } from "./read-pane";

export function PortfolioScreen({
  interactive = false,
  subject = "portfolio",
}: {
  interactive?: boolean;
  subject?: "portfolio" | "landscape";
}) {
  const community = subject === "landscape" ? landscapeCommunity : portfolioCommunity;
  const items = subject === "landscape" ? landscapeItems : portfolioItems;
  const [reading, setReading] = useState<FeedItem | null>(null);
  const [view, setView] = useState<CommunityView>("gallery");
  const open = interactive && reading;

  return (
    <AppWindow
      communities={[community]}
      activeId={community.id}
      wash={community.color}
      chrome="app"
      view={view}
      onView={setView}
      onHome={() => setReading(null)}
      onOpenCommunity={() => setReading(null)}
      onCreate={() => undefined}
    >
      {open ? (
        <ReadPane item={reading} liked={reading.liked} onBack={() => setReading(null)} onLike={() => setReading({ ...reading, liked: true })} />
      ) : (
        <FeedView
          community={community}
          communities={[community]}
          items={items}
          digest={[]}
          onOpen={(item) => {
            if (interactive) setReading(item);
          }}
          onOpenUrl={() => undefined}
          onChanged={() => undefined}
          onRefresh={async () => undefined}
          onManage={() => undefined}
          onCreate={() => undefined}
          onOpenCommunity={() => undefined}
          itemsReady
          view={view}
        />
      )}
    </AppWindow>
  );
}
