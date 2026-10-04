import { PortfolioScreen } from "./portfolio";
import { Prototype } from "./prototype";
import landscape from "./mask-landscape.jpg";
import references from "./references.jpg";

function HeroMark() {
  return (
    <p className="hero-mark">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -2 24 24" fill="none" width="32" height="32" aria-hidden>
        <defs>
          <clipPath id="hero-dome">
            <path d="M4.25 14.6a7.75 8.5 0 0 1 15.5 0Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#hero-dome)" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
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
      <span>Kom</span>
    </p>
  );
}

function HeroCopy() {
  return (
    <div className="hero-copy">
      <div className="hero-stack">
        <HeroMark />
        <h1>The agentic browser, formed around your communities.</h1>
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
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6">
      <section aria-label="Product Design Portfolios">
        <div className="h-[min(640px,72vh)] min-h-[480px] overflow-hidden rounded-[6px]">
          <div className="pointer-events-none h-full" aria-hidden>
            <PortfolioScreen />
          </div>
        </div>
      </section>

      <section id="why" className="site-copy scroll-mt-8 py-24">
        <h2 className="font-heading text-3xl tracking-tight">
          The internet is dying, and it has never been this full.
        </h2>
        <p className="mt-3 text-pretty text-[1.125rem] leading-relaxed text-white">
          Communities are split across a mess of bookmarks, a stack of social apps, and writing and presentations that never meet. You miss the latest updates and the events for the things you care about.
        </p>
      </section>

      <section id="prototype" className="scroll-mt-8">
        <div className="py-24">
          <div className="site-copy">
          <h2 className="font-heading text-3xl tracking-tight">Introducing Kom</h2>
          <p className="mt-3 text-pretty text-[1.125rem] leading-relaxed text-white">
            The browser centered around the people, interests, and passions you care about.
          </p>
          </div>
          <div className="mt-10">
            <Prototype />
          </div>
        </div>
      </section>

      <section id="screen" className="scroll-mt-8">
        <div className="py-24">
          <div className="site-copy">
          <h2 className="font-heading text-3xl tracking-tight">The screen</h2>
          <p className="mt-3 text-pretty text-[1.125rem] leading-relaxed text-white">
            The community gallery, taken to the finish. Product Design Portfolios, in grape.
          </p>
          </div>
          <div className="mt-10 h-[min(760px,82vh)] min-h-[560px] overflow-hidden rounded-[6px]">
            <PortfolioScreen interactive />
          </div>
          <img
            src={references}
            alt="Reference images around a painting that reads The Community Based Browser, the world needs kompany."
            className="mt-16 w-full rounded-[6px]"
          />
        </div>
      </section>

      </div>
      <footer className="footer-mark" aria-label="KOMMUNITY">
        <p aria-hidden>KOMMUNITY</p>
      </footer>
    </div>
  );
}
