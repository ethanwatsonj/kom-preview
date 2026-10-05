import { useEffect, useState, type ReactNode } from "react";
import type { CommunityColor } from "@malo/core";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { COMMUNITY_ICONS, CommunityIcon } from "./icons";

export function IconMenu({
  value,
  color,
  onChange,
  pending,
  walkTo,
  children,
}: {
  value: string;
  color?: CommunityColor;
  onChange: (emoji: string) => void;
  pending?: boolean;
  walkTo?: string;
  children: ReactNode;
}) {
  const guided = Boolean(pending && walkTo);
  const [open, setOpen] = useState(false);
  const targetIndex = walkTo ? COMMUNITY_ICONS.findIndex((choice) => choice.emoji === walkTo) : -1;

  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    let attempts = 0;
    const clear = () => {
      document.querySelectorAll("[data-icon-choice].kom-target").forEach((el) => el.classList.remove("kom-target"));
    };
    const mark = () => {
      if (cancelled) return;
      clear();
      if (!open || !guided || targetIndex < 0) return;
      const item = document.querySelector<HTMLElement>(`[data-icon-choice="${targetIndex}"]`);
      if (!item && attempts < 8) {
        attempts += 1;
        frame = requestAnimationFrame(mark);
        return;
      }
      item?.classList.add("kom-target");
    };
    frame = requestAnimationFrame(mark);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      clear();
    };
  }, [open, guided, targetIndex]);

  return (
    <DropdownMenu
      modal={false}
      open={walkTo ? open : undefined}
      onOpenChange={(next) => {
        if (walkTo) setOpen(next);
      }}
    >
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Choose icon"
          data-icon-pending={pending ? "" : undefined}
          data-icon-open={open && guided ? "" : undefined}
          className="rounded-2xl outline-none hover:bg-neutral-200 focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:bg-neutral-200"
        >
          {children}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-52 overflow-x-visible overflow-y-visible p-2"
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <DropdownMenuGroup className="grid grid-cols-4 gap-1">
          {COMMUNITY_ICONS.map((choice, index) => (
            <DropdownMenuItem
              key={choice.emoji}
              aria-label={choice.label}
              data-icon-choice={index}
              className={cn("size-10 justify-center p-0", value === choice.emoji && "bg-neutral-300 focus:bg-neutral-300")}
              onSelect={() => onChange(choice.emoji)}
            >
              <CommunityIcon emoji={choice.emoji} color={color} className="size-6" />
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function EmojiPicker({
  value,
  color,
  onChange,
}: {
  value: string;
  color?: CommunityColor;
  onChange: (emoji: string) => void;
}) {
  return (
    <Field>
      <FieldLabel>Icon</FieldLabel>
      <div className="flex flex-wrap items-center gap-2">
        {COMMUNITY_ICONS.map((choice) => (
          <button
            key={choice.emoji}
            type="button"
            aria-label={choice.label}
            aria-pressed={value === choice.emoji}
            className={cn(
              "flex size-10 items-center justify-center rounded-xl",
              value === choice.emoji && "bg-neutral-300 ring-2 ring-ring",
            )}
            onClick={() => onChange(choice.emoji)}
          >
            <CommunityIcon emoji={choice.emoji} color={color} className="size-6" />
          </button>
        ))}
      </div>
    </Field>
  );
}
