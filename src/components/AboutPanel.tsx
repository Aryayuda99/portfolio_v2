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
      className="relative flex h-full w-screen shrink-0 flex-col justify-between pt-16 pb-6 sm:pt-20 sm:pb-8 md:pt-24 md:pb-10 lg:flex-row lg:pt-0 lg:pb-0"
    >
      {/* Left / Top Side: 3-Layer Depth Composition (z-10 box -> z-20 CurvedLine -> z-30 portrait) */}
      <div className="relative flex h-[40%] max-h-[380px] min-h-[210px] w-full items-end justify-center px-5 sm:h-[43%] sm:max-h-[430px] sm:px-8 md:h-[46%] md:max-h-[470px] md:px-14 lg:h-full lg:max-h-none lg:min-h-0 lg:w-[45.5%] lg:justify-start lg:px-0">
        {/* Layer 1 (z-10): Solid grey backdrop aligned with AY logo (7vw left on desktop) & flush to bottom */}
        <div
          aria-hidden="true"
          className="absolute top-2 right-5 bottom-0 left-5 z-10 mx-auto max-w-[330px] bg-[#DCDCD9] sm:right-8 sm:left-8 sm:max-w-[400px] md:max-w-[460px] lg:top-[11.5%] lg:right-0 lg:left-[15.4%] lg:mx-0 lg:max-w-none"
        />

        {/* Layer 3 (z-30): Monochrome portrait cutout overlapping CurvedLine (z-20) */}
        <div
          data-about-portrait
          className="pointer-events-none relative z-30 flex h-[96%] w-full max-w-[310px] items-end justify-center select-none sm:max-w-[380px] md:max-w-[440px] lg:ml-[15.4%] lg:h-[86.5%] lg:w-[84.6%] lg:max-w-none"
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

      {/* Right / Bottom Side: Editorial Info, Breathing Space, and Stats */}
      <div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between px-5 pt-5 sm:px-8 sm:pt-7 md:px-14 md:pt-9 lg:mx-0 lg:h-full lg:w-[54.5%] lg:max-w-none lg:flex-none lg:pt-[12.5vh] lg:pr-[7vw] lg:pb-[10vh] lg:pl-10 xl:pl-11">
        {/* Top Info Columns */}
        <div className="relative z-30 grid grid-cols-2 gap-4 sm:gap-8 lg:max-w-[560px] lg:gap-8 xl:gap-12">
          <div data-about-info>
            <h2 className="mb-1.5 font-mono text-[9.5px] font-medium tracking-[0.1em] text-[#8A8A8A] uppercase sm:mb-2.5 sm:text-[10.5px] lg:mb-3.5 lg:text-[11px]">
              {WHAT_I_DO.label}
            </h2>
            <ul className="space-y-0.5 font-serif text-[12.5px] leading-[1.45] text-[#0A0A0A] sm:space-y-1 sm:text-[15px] sm:leading-[1.55] md:text-base lg:text-[1.02rem] lg:leading-[1.65] xl:text-[1.1rem]">
              {WHAT_I_DO.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div data-about-info>
            <h2 className="mb-1.5 font-mono text-[9.5px] font-medium tracking-[0.1em] text-[#8A8A8A] uppercase sm:mb-2.5 sm:text-[10.5px] lg:mb-3.5 lg:text-[11px]">
              {ABOUT_ME.label}
            </h2>
            <p className="font-serif text-[12.5px] leading-[1.45] text-[#0A0A0A] sm:text-[15px] sm:leading-[1.55] md:text-base lg:text-[1.02rem] lg:leading-[1.6] xl:text-[1.1rem]">
              {ABOUT_ME.description}
            </p>
          </div>
        </div>

        {/* Middle Breathing Space (reserved for CurvedLine wave & loops on desktop) */}
        <div aria-hidden="true" className="min-h-3 flex-1 lg:min-h-0" />

        {/* Bottom 3-Column Statistics */}
        <div
          data-about-stats
          className="relative z-30 grid max-w-[580px] grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2.5 pt-2 sm:flex sm:items-center sm:justify-start sm:gap-10 sm:pt-3 lg:gap-8 lg:pt-0 xl:gap-14"
        >
          {STATS.map((stat, index) => (
            <Fragment key={stat.id}>
              {index > 0 && (
                <div
                  aria-hidden="true"
                  className="h-11 w-px shrink-0 bg-[#1A1A1A] sm:h-14 lg:h-[4.5rem]"
                />
              )}
              <div className="min-w-0">
                <p className="font-serif text-[clamp(1.5rem,6.5vw,2.25rem)] font-bold leading-none tracking-[-0.02em] text-[#0A0A0A] tabular-nums sm:text-3xl md:text-4xl xl:text-[2.75rem]">
                  <span
                    data-stat-value={stat.value}
                    data-stat-suffix={stat.suffix}
                  >
                    0{stat.suffix}
                  </span>
                </p>
                <p className="mt-1.5 font-serif text-[10.5px] leading-tight text-[#1A1A1A] sm:mt-2 sm:text-xs md:text-sm xl:text-[0.95rem]">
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
