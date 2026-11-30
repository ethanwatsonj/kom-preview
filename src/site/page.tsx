import { useId } from "react";
import { landscapeCommunity } from "@/data";
import { InspirationScreen, LANDSCAPE_BOARD } from "./inspiration-screen";
import { Prototype } from "./prototype";
import landscape from "./mask-landscape.jpg";

function KomIcon({ size = 32 }: { size?: number }) {
  const clipId = useId().replace(/:/g, "");
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -2 24 24" fill="none" width={size} height={size} aria-hidden>
      <defs>
        <clipPath id={clipId}>
          <path d="M4.25 14.6a7.75 8.5 0 0 1 15.5 0Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`} stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4 8.538 10.78" />
        <path d="M12 4v12" />
        <path d="M12 4 15.462 10.78" />
        <path d="M2 10.78h20" />
        <path d="M8.538 10.78a3.875 8.5 0 0 1-.413 3.82" />
        <path d="M15.462 10.78a3.875 8.5 0 0 1 .413 3.82" />
      </g>
      <path
        d="M4.25 14.6a7.75 8.5 0 0 1 15.5 0"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4.25 14.6h15.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function HeroMark() {
  return (
    <p className="hero-mark">
      <KomIcon />
      <span>Kom</span>
    </p>
  );
}

function HeroCopy() {
  return (
    <div className="hero-copy">
      <div className="hero-stack">
        <HeroMark />
        <h1>The agentic browser, oriented in spaces.</h1>
        <a
          className="hero-cta"
          href="https://github.com/ethanwatsonj/kom-sunspell"
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}

export function Page() {
  return (
    <div className="min-h-screen bg-[hsl(0_0%_0%)] text-white">
      <header className="hero">
        <img src={landscape} alt="" className="hero-image" />
        <HeroCopy />
      </header>
      <div className="below-hero relative z-[1] mx-auto w-full max-w-[1200px] px-4 sm:px-6">
      <section aria-label="My Communities">
        <div className="screen-shell h-[min(760px,82vh)] min-h-[560px]">
          <svg className="screen-stroke" aria-hidden>
            <rect
              x="0.5"
              y="0.5"
              width="calc(100% - 1px)"
              height="calc(100% - 1px)"
              rx="16.5"
              fill="none"
              stroke="oklch(0.22 0 0 / 0.5)"
              strokeWidth="1"
            />
          </svg>
          {/* Light gallery — hidden. Remove `hidden` and the dark frame below to bring it back. */}
          <div className="pointer-events-none hidden h-full" aria-hidden>
            <InspirationScreen
              label="My Spaces"
              cards={LANDSCAPE_BOARD}
              communities={[landscapeCommunity]}
              columns={3}
              tabs={false}
            />
          </div>
          <div className="screen-frame pointer-events-none h-full">
            <div className="screen-stage">
              <InspirationScreen tone="dark" captions />
            </div>
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-[810px] text-center text-[14px] leading-[1.5] text-neutral-500">
          Inspired by community-driven products like Partiful, Discord, and Ando, with the browser-utilitarian side coming from startups like Aside, Anara, as well as Are.na and Vercel. Kom is a merging of these two motifs. The hero visual for Kom comes from my use of Hudson River School artwork and the typeface Digitany to signify that a Renaissance is coming.
        </p>
      </section>

      <section id="why" className="site-copy site-copy-center scroll-mt-8 pt-24 pb-16">
        <h2 className="font-heading text-[32px] tracking-tight text-neutral-100">
          The Internet is dying, and yet it has never felt this full.
        </h2>
        <p className="mt-3 text-pretty text-[1.125rem] leading-[1.6] text-neutral-500">
          My spaces are split across a mess of bookmarks, a mix of notion pages full of links, and a stack of social apps I scroll more than connect through. All when I just want to learn about persons, happenings, or passions across the digital world.
        </p>
      </section>

      <section id="home" className="site-copy site-copy-center scroll-mt-8 pt-16 pb-24">
        <h2 className="font-heading text-[32px] tracking-tight text-neutral-100">
          You can’t call chatting with an agent a home.
        </h2>
        <p className="mt-3 text-pretty text-[1.125rem] leading-[1.6] text-neutral-500">
          I always find myself using agents, but they simply don’t keep the right amount of context and landmark. Browsing can, and should be, a beautiful experience: shopping for the clothes you like, or keeping in touch with your friend’s writing, speaking, and creating across the internet.
        </p>
      </section>

      <section id="prototype" className="scroll-mt-8">
        <div className="py-24">
          <div className="site-copy">
          <h2 className="font-heading text-[32px] tracking-tight text-neutral-100">Introducing Kom</h2>
          <p className="mt-3 text-pretty text-[1.125rem] leading-[1.6] text-neutral-500">
            The browser centered around the people, interests, and passions you care about.
          </p>
          </div>
          <div className="mt-10">
            <Prototype />
          </div>
        </div>
      </section>

      </div>

      <footer className="footer-mark" aria-label="KOMMUNITY">
        <p aria-hidden>K O M M U N I T Y</p>
      </footer>
    </div>
  );
}
