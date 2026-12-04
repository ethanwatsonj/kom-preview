import { useEffect, useState } from "react";
import { plainProfile, type CommunityColor } from "@malo/core";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { malo } from "./api";
import { IconMenu } from "./emoji-picker";
import { CommunityMark } from "./icons";

const DEFAULT_EMOJI = "🧑";

export type SetupGuide = {
  name: string;
  emoji: string;
  color: CommunityColor;
  profile: string;
};

export function SetupView({
  initialName = "",
  initialEmoji,
  initialColor,
  initialProfile,
  guide,
  onFields,
  onCreated,
  onCancel,
  onColorChange,
}: {
  initialName?: string;
  initialEmoji?: string;
  initialColor?: CommunityColor;
  initialProfile?: string;
  guide?: SetupGuide;
  onFields?: (fields: { name: string; profile: string }) => void;
  onCreated: (id: string) => Promise<void>;
  onCancel: () => void;
  onColorChange: (color: CommunityColor) => void;
}) {
  const [name, setName] = useState(initialName);
  const [emoji, setEmoji] = useState(initialEmoji || DEFAULT_EMOJI);
  const [emojiChosen, setEmojiChosen] = useState(Boolean(initialEmoji));
  const [color, setColor] = useState<CommunityColor>(initialColor ?? "neutral");
  const [profile, setProfile] = useState(initialProfile ?? "");
  const [busy, setBusy] = useState(false);
  const ready = Boolean(name.trim()) && (!guide || Boolean(profile.trim()));
  const iconPending = Boolean(guide) && !emojiChosen;

  function fillGuidedName() {
    if (!guide || name.trim()) return;
    setName(guide.name);
  }

  function fillGuidedProfile() {
    if (!guide || profile.trim()) return;
    setProfile(guide.profile);
  }

  useEffect(() => {
    onColorChange(color);
  }, [color, onColorChange]);

  useEffect(() => {
    onFields?.({ name, profile });
  }, [name, profile, onFields]);

  function chooseEmoji(next: string) {
    setEmoji(next);
    setEmojiChosen(true);
    if (!guide || next !== guide.emoji) return;
    setColor(guide.color);
    onColorChange(guide.color);
  }

  function draft() {
    return {
      name: name || "Untitled",
      emoji,
      color,
      type: "project" as const,
      description: profile,
      profileText: "",
      taste: {
        about: plainProfile(profile),
        include: [],
        exclude: [],
        examples: [],
      },
    };
  }

  async function create() {
    setBusy(true);
    try {
      const community = await malo().saveCommunity({
        ...draft(),
        name: name.trim(),
        schedule: "daily",
        captureEnabled: false,
      });
      const refreshed = await malo().refresh(community.id);
      if (refreshed.errors[0]) toast.error(refreshed.errors[0]);
      await onCreated(community.id);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create the community.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollArea className="min-h-0 flex-1">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-8 py-8">
        <div className="flex min-w-0 items-center gap-4">
          <IconMenu
            value={emoji}
            color={color}
            pending={iconPending}
            walkTo={guide?.emoji}
            onChange={chooseEmoji}
          >
            <CommunityMark emoji={emoji} color={color} className="size-14" emojiClassName="size-8" />
          </IconMenu>
          <h1 data-highlight-bounds className="min-w-0 flex-1 rounded-lg">
            <Input
              id="name"
              aria-label="Name"
              value={name}
              onClick={fillGuidedName}
              onChange={(event) => setName(event.target.value)}
              placeholder="New community"
              className="h-auto border-transparent bg-transparent px-0 py-0 font-heading text-2xl tracking-tight text-neutral-1000 shadow-none placeholder:text-neutral-600 focus-visible:border-transparent focus-visible:ring-0 md:text-2xl dark:bg-transparent"
            />
          </h1>
        </div>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="community-profile">Community profile</FieldLabel>
            <div data-highlight-bounds className="rounded-lg">
              <Textarea id="community-profile" value={profile} onClick={fillGuidedProfile} onChange={(event) => setProfile(event.target.value)} rows={5} placeholder="What this page should look for on the internet." />
            </div>
            <FieldDescription>Refresh uses this to find new pages. You can edit it, and it updates as the page fills in.</FieldDescription>
          </Field>
        </FieldGroup>
        <div className="flex gap-2">
          <Button className="bg-neutral-700 text-background hover:bg-neutral-800" disabled={busy || !ready} onClick={() => void create()}>
            {busy ? <Spinner data-icon="inline-start" /> : null}
            Form Community
          </Button>
          <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </div>
    </ScrollArea>
  );
}
