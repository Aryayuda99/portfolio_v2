import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { WorksCarousel } from '../components/WorksCarousel'
import { gsap, useGSAP } from '../lib/gsap'

export function WorksPage() {
  const pageRef = useRef<HTMLElement | null>(null)

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (prefersReducedMotion) return

      gsap.from('[data-works-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: pageRef },
  )

  return (
    <main
      ref={pageRef}
      className="flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#111111] pt-24 pb-10 text-[#FAFAFA] sm:pt-28 sm:pb-12 md:pt-32 md:pb-14"
    >
      {/* Top 2-Column Editorial Header */}
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-7 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <h1
              data-works-reveal
              className="font-serif text-[clamp(1.8rem,7.4vw,3rem)] font-normal leading-[1.15] tracking-[-0.015em] text-[#FAFAFA]"
            >
              Crafting digital works that aren&apos;t just functional, but
              memorable.
            </h1>
          </div>

          <div className="md:col-span-5 md:max-w-[360px] md:justify-self-end">
            <p
              data-works-reveal
              className="font-sans text-sm leading-relaxed text-[#A3A3A3]"
            >
              Web development, UI/UX design, and system analysis—every project
              here is built to turn ideas into clean interfaces and reliable
              systems.
            </p>

            <div data-works-reveal className="mt-5">
              <Link
                to="/"
                className="group inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#FAFAFA] px-5 py-2 font-sans text-xs font-medium text-[#0A0A0A] transition-colors duration-300 ease-out hover:bg-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA]"
              >
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-out group-hover:-translate-x-0.5"
                >
                  ←
                </span>
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Center 3D Concave Perspective Carousel + Bottom Controls */}
      <section className="my-auto w-full py-8 md:py-10">
        <WorksCarousel />
      </section>
    </main>
  )
}
