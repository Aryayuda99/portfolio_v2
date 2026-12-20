import { Fragment, useState } from 'react'
import { ABOUT_ME, STATS, WHAT_I_DO } from '../data/portfolio'

function PortraitPlaceholder() {
  return (
    <svg
      role="img"
      aria-label="Portrait placeholder"
      viewBox="0 0 420 560"
      fill="none"
      className="h-[88%] w-auto max-w-full object-bottom"
    >
      <path
        d="M210 78C164 78 130 116 130 166C130 218 164 256 210 256C256 256 290 218 290 166C290 116 256 78 210 78Z"
        fill="#242424"
      />
      <path
        d="M178 242H242V292C242 308 228 320 210 320C192 320 178 308 178 292V242Z"
        fill="#1E1E1E"
      />
      <path
        d="M44 560C52 442 104 338 176 314L210 330L244 314C316 338 368 442 376 560H44Z"
        fill="#181818"
      />
    </svg>
  )
}

export function AboutPanel() {
  const [portraitError, setPortraitError] = useState(false)

  return (
    <section
      id="about"
      className="relative flex w-full flex-col pt-8 md:h-screen md:w-screen md:shrink-0 md:flex-row md:pt-0"
    >
      {/* Left Side (~45.5%): 3-Layer Depth Composition (z-10 box -> z-20 CurvedLine -> z-30 portrait) */}
      <div className="relative flex min-h-[440px] w-full items-end justify-center px-6 sm:min-h-[520px] md:h-full md:min-h-0 md:w-[45.5%] md:justify-start md:px-0">
        {/* Layer 1 (z-10): Solid grey backdrop aligned with AY logo (7vw left) & flush to bottom */}
        <div
          aria-hidden="true"
          className="absolute top-6 right-6 bottom-0 left-6 z-10 bg-[#DCDCD9] sm:right-10 sm:left-10 md:top-[11.5%] md:right-0 md:left-[15.4%]"
        />

        {/* Layer 3 (z-30): Monochrome portrait cutout overlapping CurvedLine (z-20) */}
        <div
          data-about-portrait
          className="pointer-events-none relative z-30 flex h-[410px] w-full max-w-[400px] items-end justify-center select-none sm:h-[490px] md:ml-[15.4%] md:h-[86.5%] md:w-[84.6%] md:max-w-none"
        >
          {portraitError ? (
            <PortraitPlaceholder />
          ) : (
            <img
              src="/yuda.png"
              alt="Arya Yuda monochrome portrait"
              onError={() => setPortraitError(true)}
              className="h-full w-full object-contain object-bottom grayscale contrast-[1.06]"
            />
          )}
        </div>
      </div>

      {/* Right Side (~54.5%): Editorial Info, Open Breathing Space for SVG Loop, and Stats */}
      <div className="relative flex w-full flex-col justify-between px-6 pt-12 pb-16 sm:px-10 md:h-full md:w-[54.5%] md:pt-[12.5vh] md:pr-[7vw] md:pb-[10vh] md:pl-8 lg:pl-11">
        {/* Top Right: 2 Info Columns */}
        <div className="relative z-30 grid max-w-[560px] grid-cols-1 gap-8 sm:grid-cols-2 md:gap-8 lg:gap-12">
          <div data-about-info>
            <h2 className="mb-3.5 font-mono text-[10.5px] font-medium tracking-[0.1em] text-[#8A8A8A] uppercase md:text-[11px]">
              {WHAT_I_DO.label}
            </h2>
            <ul className="space-y-1 font-serif text-base leading-[1.65] text-[#0A0A0A] md:text-[1.02rem] lg:text-[1.1rem]">
              {WHAT_I_DO.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div data-about-info>
            <h2 className="mb-3.5 font-mono text-[10.5px] font-medium tracking-[0.1em] text-[#8A8A8A] uppercase md:text-[11px]">
              {ABOUT_ME.label}
            </h2>
            <p className="font-serif text-base leading-[1.6] text-[#0A0A0A] md:text-[1.02rem] lg:text-[1.1rem]">
              {ABOUT_ME.description}
            </p>
          </div>
        </div>

        {/* Middle Right: Intentional whitespace reserved for the CurvedLine wave & loops */}
        <div aria-hidden="true" className="min-h-10 flex-1 md:min-h-0" />

        {/* Bottom Right: 3-Column Statistics */}
        <div
          data-about-stats
          className="relative z-30 flex max-w-[580px] items-center justify-between gap-4 sm:justify-start sm:gap-10 lg:gap-14"
        >
          {STATS.map((stat, index) => (
            <Fragment key={stat.id}>
              {index > 0 && (
                <div
                  aria-hidden="true"
                  className="h-16 w-px shrink-0 bg-[#1A1A1A] md:h-[4.5rem]"
                />
              )}
              <div className="min-w-0">
                <p className="font-serif text-3xl font-bold leading-none tracking-[-0.02em] text-[#0A0A0A] tabular-nums sm:text-4xl lg:text-[2.75rem]">
                  <span
                    data-stat-value={stat.value}
                    data-stat-suffix={stat.suffix}
                  >
                    0{stat.suffix}
                  </span>
                </p>
                <p className="mt-2.5 font-serif text-xs text-[#1A1A1A] sm:text-sm lg:text-[0.95rem]">
                  {stat.label}
                </p>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
