import { HERO_DATA } from '../data/portfolio'

export function HeroPanel() {
  return (
    <section
      id="hero"
      className="relative flex h-full w-screen shrink-0 flex-col px-5 pt-20 pb-8 sm:px-8 sm:pt-24 sm:pb-10 md:px-14 md:pt-28 lg:px-[7vw] lg:pt-[13.5vh] lg:pb-12"
    >
      {/* Top Center Availability Badge */}
      <div className="relative z-30 flex justify-center">
        <div
          data-hero-badge
          className="inline-flex items-center gap-2 rounded-full bg-[#DCDCD9] px-4 py-1.5 lg:px-4.5 lg:py-1.5"
        >
          <span
            aria-hidden="true"
            className="relative flex h-2 w-2 items-center justify-center"
          >
            <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E]" />
            <span className="animate-status-blink relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
          </span>
          <span className="font-sans text-[9.5px] font-medium tracking-[0.12em] text-[#1A1A1A] uppercase sm:text-[10.5px]">
            {HERO_DATA.availability}
          </span>
        </div>
      </div>

      {/* Main Editorial Typography Composition */}
      <div className="flex flex-1 flex-col justify-between py-8 sm:py-12 md:py-16 lg:flex-row lg:items-start lg:justify-between lg:gap-8 lg:py-0 lg:pt-[13.5vh]">
        {/* Left: Greeting & Name */}
        <div className="relative z-30 shrink-0 self-start text-left">
          <p className="overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <span
              data-hero-line
              className="block font-serif text-[clamp(1.1rem,4.4vw,1.65rem)] font-normal leading-[1.25] text-[#0A0A0A] lg:whitespace-nowrap lg:text-[clamp(1.25rem,1.55vw,1.85rem)]"
            >
              {HERO_DATA.greeting}
            </span>
          </p>
          <h1 className="mt-1 overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span
              data-hero-line
              className="block font-serif text-[clamp(2.25rem,9.8vw,3.9rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#0A0A0A] lg:whitespace-nowrap lg:text-[clamp(2.45rem,3.65vw,4.35rem)]"
            >
              {HERO_DATA.name}
            </span>
          </h1>
        </div>

        {/* Right: Focal Role & Quote */}
        <div className="relative z-30 mt-auto self-end text-right lg:mt-[2.5vh] lg:self-start">
          <div className="overflow-hidden pt-2 pr-2 pb-2 -mt-2 -mr-2 -mb-2 lg:pr-3 lg:-mr-3">
            <p
              data-hero-line
              className="font-serif text-[clamp(1.75rem,7.6vw,3.25rem)] font-black leading-[1.08] tracking-[-0.02em] text-[#0A0A0A] lg:whitespace-nowrap lg:text-[clamp(1.95rem,2.75vw,3.35rem)]"
            >
              {HERO_DATA.rolePrimary}
            </p>
          </div>
          <div className="mt-1 overflow-hidden pt-2 pr-2 pb-3 -mt-2 -mr-2 -mb-3 sm:mt-1.5 lg:pr-3 lg:-mr-3">
            <p
              data-hero-line
              className="font-serif text-[clamp(2.25rem,10.2vw,4.75rem)] font-black leading-[1.02] tracking-[-0.025em] text-[#0A0A0A] lg:whitespace-nowrap lg:text-[clamp(3.15rem,5.4vw,6.6rem)]"
            >
              {HERO_DATA.roleSecondary}
            </p>
          </div>
          <div className="mt-2.5 ml-auto max-w-[28ch] overflow-hidden pr-1 pb-1.5 -mr-1 -mb-1.5 sm:mt-3 sm:max-w-[34ch] lg:mt-4 lg:max-w-none lg:pr-2 lg:-mr-2">
            <p
              data-hero-line
              className="font-serif text-xs font-normal leading-relaxed text-[#1A1A1A] sm:text-sm md:text-base lg:whitespace-nowrap lg:text-[clamp(0.78rem,0.95vw,1.02rem)]"
            >
              {HERO_DATA.quote}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Scroll Hint */}
      <div
        aria-hidden="true"
        className="relative z-30 flex items-center justify-center gap-2 pt-1 lg:hidden"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] text-[#737373] uppercase">
          Scroll
        </span>
        <span className="block h-px w-6 bg-[#737373]/60" />
      </div>
    </section>
  )
}
