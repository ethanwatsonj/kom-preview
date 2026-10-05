import { useState } from "react";
import oxbow from "@/paintings/oxbow.jpg";

export const MET_OXBOW_URL = "https://www.metmuseum.org/art/collection/search/10497";

const FALLBACK = oxbow;

const FRAMES = [1655152, 1655153, 1655154, 1655155, 1655156, 1655157, 1655158].map(
  (id) => `https://collectionapi.metmuseum.org/api/collection/v1/iiif/10497/${id}/main-image`,
);

const DETAILS = [
  ["Title", "View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm—The Oxbow"],
  ["Artist", "Thomas Cole (American, Lancashire 1801–1848 Catskill, New York)"],
  ["Date", "1836"],
  ["Culture", "American"],
  ["Medium", "Oil on canvas"],
  ["Dimensions", "51 1/2 × 76 in. (130.8 × 193 cm)"],
  ["Credit Line", "Gift of Mrs. Russell Sage, 1908"],
  ["Object Number", "08.228"],
  ["Curatorial Department", "The American Wing"],
] as const;

const NAV = ["Visit", "Exhibitions and Events", "Art", "Learn with Us", "Research", "Shop"];

export function OxbowPage() {
  const [frame, setFrame] = useState(0);
  const [broken, setBroken] = useState<Set<number>>(() => new Set());
  const [transcript, setTranscript] = useState(false);
  const src = broken.has(frame) ? FALLBACK : (FRAMES[frame] ?? FALLBACK);

  return (
    <div data-read className="met-page @container min-h-0 flex-1 overflow-y-auto bg-white text-[#222]">
      <header className="flex items-center gap-3 border-b border-black/10 px-4 py-2.5">
        <MetMark />
        <nav aria-label="The Met" className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden text-[13px]">
          {NAV.map((item) => (
            <span key={item} className={item === "Exhibitions and Events" || item === "Learn with Us" ? "hidden shrink-0 @min-[680px]:inline" : "shrink-0"}>
              {item}
            </span>
          ))}
        </nav>
        <SearchIcon />
        <div className="flex shrink-0 items-center gap-3 text-[13px]">
          <span className="hidden items-center gap-1 sm:flex">
            <GlobeIcon />
            English
          </span>
          <span className="rounded-full border border-[#222] px-3 py-1 text-[13px] leading-none">Donate</span>
        </div>
      </header>
      <p className="truncate px-4 pt-3 text-[11px] text-[#767676]">
        <span aria-hidden className="mr-1 inline-block size-2 rounded-full border border-[#767676]" />
        / The Met Collection / Search Art / View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm—The Oxbow
      </p>
      <div className="grid items-start gap-6 px-4 pt-5 pb-8 @min-[520px]:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="min-w-0">
          <h1 className="font-serif text-[1.7rem] leading-[1.12] font-medium tracking-[-0.02em] text-balance">
            View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm—The Oxbow
          </h1>
          <p className="mt-3 text-[13px]">
            <span className="font-semibold underline decoration-1 underline-offset-[3px]">Thomas Cole</span>
            <span> American</span>
          </p>
          <p className="text-[13px]">1836</p>
          <p className="mt-4 flex items-start gap-1.5 text-[13px] font-semibold">
            <PinIcon />
            <span>
              On view at The Met Fifth Avenue in <span className="underline underline-offset-2">Gallery 759</span>
            </span>
          </p>
          <p className="mt-4 text-[13px] leading-[1.55] text-[#6b6b6b]">
            Fascinated by the winding Connecticut River, Cole made the U-shaped bend known as the “Oxbow” the subject of this painting. Beyond the tempestuous storm clouds and blasted tree lies a patchwork of farmland, sunlight illuminating private properties full of crops, hay bales, and sheep. Cole’s composition emphasizes the encroachment of Euro-American settlement into a supposed untamed “wilderness.” At the lower center, the artist depicted himself pausing from a sketch and gazing at the viewer.
          </p>
          <p className="mt-3 text-[13px] leading-[1.55] text-[#6b6b6b]">
            “I think that [Cole] is calling out the fact that our way of developing—our way of improving the land or making it profitable—was pushing nature out, Indigenous people out.” Xiye Bastida, climate activist, Audioguide 4026
          </p>
        </div>
        <div className="min-w-0">
          <div className="bg-[#f3f3f3] p-3">
            <img src={src} alt="" referrerPolicy="no-referrer" className="block w-full border border-black bg-[#ece7dc]" onError={() => setBroken((current) => new Set(current).add(frame))} />
          </div>
          <div className="mt-3 flex items-center justify-between text-[12px] text-[#222]">
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon />
              Public Domain
            </span>
            <DownloadIcon />
          </div>
          <div className="mt-3 flex gap-1.5 overflow-hidden">
            {FRAMES.map((url, index) =>
              broken.has(index) ? null : (
                <button
                  key={url}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={index === frame}
                  className="h-12 w-16 shrink-0 overflow-hidden bg-[#ece7dc] ring-1 ring-black/10"
                  onClick={() => setFrame(index)}
                >
                  <img
                    src={url}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                    onError={() => setBroken((current) => new Set(current).add(index))}
                  />
                </button>
              ),
            )}
          </div>
        </div>
      </div>
      <section className="grid gap-6 border-t border-black/10 px-4 py-8 @min-[520px]:grid-cols-[11rem_minmax(0,1fr)]">
        <div>
          <h2 className="font-serif text-[1.65rem] leading-none font-medium tracking-tight">Artwork Details</h2>
          <div className="mt-4 border-r-2 border-[#e4002b] text-[14px]">
            <p className="bg-[#f2f2f2] px-3 py-2 font-medium">Overview</p>
            <p className="px-3 py-2 text-[#8a8a8a]">Signatures, Inscriptions, and Markings</p>
            <p className="px-3 py-2 text-[#8a8a8a]">Provenance</p>
          </div>
        </div>
        <dl className="space-y-2.5 text-[13.5px] leading-snug">
          {DETAILS.map(([label, value]) => (
            <div key={label}>
              <dt className="inline font-semibold">{label}: </dt>
              <dd className={label === "Curatorial Department" ? "inline underline underline-offset-2" : "inline"}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="grid gap-6 px-4 pb-10 @min-[520px]:grid-cols-[11rem_minmax(0,1fr)]">
        <h2 className="font-serif text-[1.65rem] leading-none font-medium tracking-tight">Audio</h2>
        <div className="overflow-hidden rounded-md bg-[#1c1c1c] text-white">
          <div className="border-b border-white/15 px-4 py-3 text-[13px] font-semibold">
            4026. Thomas Cole, <span className="italic">View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm—The Oxbow</span>, 1836
          </div>
          <div className="flex items-center justify-between px-4 py-5 text-[11px] text-white/80">
            <span>0:00</span>
            <PlayIcon />
            <span>0:00</span>
          </div>
          <button
            type="button"
            className="flex w-full items-center gap-2 border-t border-white/15 px-4 py-3 text-left text-[13px]"
            aria-expanded={transcript}
            onClick={() => setTranscript((open) => !open)}
          >
            <span aria-hidden className="text-[10px]">{transcript ? "⌄" : "›"}</span>
            Show Transcript
          </button>
          {transcript ? (
            <div className="space-y-3 border-t border-white/15 px-4 py-4 text-[13px] leading-relaxed text-white/85">
              <p>On one side of Thomas Cole’s masterwork, storm clouds roll in over untamed wilderness. On the other, a pastoral landscape is bathed in sunlight.</p>
              <p>This dramatic contrast has been read as a hopeful vision for America’s future, and as a manifesto for wilderness preservation.</p>
            </div>
          ) : (
            <div className="border-t border-white/15 px-4 py-4">
              <p className="text-[15px] font-semibold">Listen to more about this artwork</p>
              <ul className="mt-3 space-y-2 text-[13px] text-white/75">
                <li className="underline underline-offset-2">4026. Thomas Cole, View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm—The Oxbow, 1836</li>
                <li>4344. View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm—The Oxbow</li>
                <li>1304: Reexamining the Wilderness Aesthetic</li>
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function MetMark() {
  return (
    <span aria-label="The Met" className="shrink-0 font-serif text-[15px] leading-[0.78] font-bold tracking-[-0.04em] text-[#e4002b]">
      <span className="block">THE</span>
      <span className="block">MET</span>
    </span>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15.5 15.5 20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 12h16M12 4c2.2 2.4 3.3 5.1 3.3 8s-1.1 5.6-3.3 8c-2.2-2.4-3.3-5.1-3.3-8s1.1-5.6 3.3-8Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-3.5 shrink-0" fill="currentColor" aria-hidden>
      <path d="M12 2.5a6 6 0 0 0-6 6c0 4.4 6 11 6 11s6-6.6 6-11a6 6 0 0 0-6-6Zm0 8.1a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Z" />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden>
      <rect x="3.5" y="5" width="17" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 15.5 10.5 12l2.2 2.2L16 11l3 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
      <path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 19.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-8" aria-hidden>
      <path fill="currentColor" d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}
