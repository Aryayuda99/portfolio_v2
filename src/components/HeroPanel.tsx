import { HERO_DATA } from '../data/portfolio'

export function HeroPanel() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col px-6 pt-24 pb-16 sm:px-10 md:h-screen md:min-h-0 md:w-screen md:shrink-0 md:px-[7vw] md:pt-[13.5vh] md:pb-12"
    >
      {/* Top Center Availability Badge */}
      <div className="relative z-30 flex justify-center">
        <div
          data-hero-badge
          className="inline-flex items-center gap-2 rounded-full bg-[#DCDCD9] px-4 py-1.5 md:px-4.5 md:py-1.5"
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
      <div className="flex flex-1 flex-col justify-center py-12 md:flex-row md:items-start md:justify-between md:gap-8 md:py-0 md:pt-[13.5vh]">
        {/* Middle Left: Greeting & Name */}
        <div className="relative z-30 shrink-0 self-start text-left">
          <p className="overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <span
              data-hero-line
              className="block font-serif text-xl font-normal leading-[1.25] text-[#0A0A0A] sm:text-2xl md:whitespace-nowrap md:text-[clamp(1.25rem,1.55vw,1.85rem)]"
            >
              {HERO_DATA.greeting}
            </span>
          </p>
          <h1 className="mt-1 overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span
              data-hero-line
              className="block font-serif text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#0A0A0A] sm:text-5xl md:whitespace-nowrap md:text-[clamp(2.45rem,3.65vw,4.35rem)]"
            >
              {HERO_DATA.name}
            </span>
          </h1>
        </div>

        {/* Middle-Right: Focal Role & Quote */}
        <div className="relative z-30 mt-14 shrink-0 self-end text-right md:mt-[2.5vh] md:self-start">
          <div className="overflow-hidden pt-2 pr-3 pb-2 -mt-2 -mr-3 -mb-2">
            <p
              data-hero-line
              className="font-serif text-3xl font-black leading-[1.08] tracking-[-0.02em] text-[#0A0A0A] sm:text-4xl md:whitespace-nowrap md:text-[clamp(1.95rem,2.75vw,3.35rem)]"
            >
              {HERO_DATA.rolePrimary}
            </p>
          </div>
          <div className="mt-1.5 overflow-hidden pt-2 pr-3 pb-3 -mt-2 -mr-3 -mb-3">
            <p
              data-hero-line
              className="font-serif text-[2.5rem] font-black leading-[1.02] tracking-[-0.025em] text-[#0A0A0A] sm:text-6xl md:whitespace-nowrap md:text-[clamp(3.15rem,5.4vw,6.6rem)]"
            >
              {HERO_DATA.roleSecondary}
            </p>
          </div>
          <div className="mt-3 overflow-hidden pr-2 pb-1.5 -mr-2 -mb-1.5 md:mt-4">
            <p
              data-hero-line
              className="font-serif text-xs font-normal leading-relaxed text-[#1A1A1A] sm:text-sm md:whitespace-nowrap md:text-[clamp(0.78rem,0.95vw,1.02rem)]"
            >
              {HERO_DATA.quote}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
