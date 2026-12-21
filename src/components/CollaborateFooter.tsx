import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CONTACT_CONFIG, SOCIAL_LINKS } from '../data/contact'
import { smoothScrollTo } from '../hooks/useSmoothScroll'
import { gsap, useGSAP } from '../lib/gsap'

interface CursorPillProps {
  label: string
  dotColor: string
}

function CursorPill({ label, dotColor }: CursorPillProps) {
  return (
    <span className="relative inline-flex items-center">
      {/* Crisp Figma-style pointer arrow at top-left corner */}
      <svg
        aria-hidden="true"
        width="14"
        height="16"
        viewBox="0 0 16 18"
        fill="none"
        className="absolute -top-3.5 -left-2.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
      >
        <path
          d="M1.5 1.5L6.2 15.2L8.7 9.6L14.5 7.4L1.5 1.5Z"
          fill="#FAFAFA"
          stroke="#0A0A0A"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Sleek white pill badge with collaborator accent dot */}
      <span className="flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAFAFA] px-3 py-1 font-mono text-[11px] leading-none font-medium tracking-normal whitespace-nowrap text-[#0A0A0A] shadow-[0_10px_28px_rgba(0,0,0,0.65)] md:px-3.5 md:py-1.5 md:text-xs">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: dotColor }}
        />
        <span>{label}</span>
      </span>
    </span>
  )
}

interface RollingLetterSlotProps {
  reelKey: string
  char: string
  direction: 'up' | 'down'
  cursor?: {
    key: 'u' | 'r' | 's' | 'a'
    label: string
    dotColor: string
    positionClass: string
  }
}

function RollingLetterSlot({
  reelKey,
  char,
  direction,
  cursor,
}: RollingLetterSlotProps) {
  // 4-glyph vertical drum:
  // - direction "up":   starts at yPercent 0 (dim)   -> scrolls to -75 (crisp white)
  // - direction "down": starts at yPercent -75 (dim) -> scrolls to 0 (crisp white)
  const reelItems =
    direction === 'up'
      ? [
          { color: '#2A2A2A', id: '0' },
          { color: '#FAFAFA', id: '1' },
          { color: '#2A2A2A', id: '2' },
          { color: '#FAFAFA', id: '3' },
        ]
      : [
          { color: '#FAFAFA', id: '0' },
          { color: '#2A2A2A', id: '1' },
          { color: '#FAFAFA', id: '2' },
          { color: '#2A2A2A', id: '3' },
        ]

  return (
    <span className="relative inline-flex items-center">
      {/* Clipped vertical slot window matching exact height & width of the glyph */}
      <span className="relative inline-block overflow-hidden leading-[1.04]">
        <span aria-hidden="true" className="invisible block leading-[1.04]">
          {char}
        </span>

        <span
          data-letter-reel={reelKey}
          data-reel-dir={direction}
          className="absolute top-0 left-0 flex w-full flex-col will-change-transform"
        >
          {reelItems.map((item) => (
            <span
              key={item.id}
              className="block leading-[1.04]"
              style={{ color: item.color }}
            >
              {char}
            </span>
          ))}
        </span>
      </span>

      {/* Optional collaborator cursor anchored outside overflow-hidden so never clipped */}
      {cursor && (
        <span
          data-cursor-scroll={cursor.key}
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 origin-center scale-[0.68] sm:scale-85 md:scale-95 lg:scale-100 ${cursor.positionClass}`}
        >
          <span
            data-cursor-parallax={cursor.key}
            className="block will-change-transform"
          >
            <span
              data-cursor-float={cursor.key}
              className="block will-change-transform"
            >
              <CursorPill label={cursor.label} dotColor={cursor.dotColor} />
            </span>
          </span>
        </span>
      )}
    </span>
  )
}

export function CollaborateFooter() {
  const footerRef = useRef<HTMLElement | null>(null)
  const kineticAreaRef = useRef<HTMLDivElement | null>(null)
  const [logoError, setLogoError] = useState(false)

  const mailtoHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    CONTACT_CONFIG.emailSubject,
  )}`

  useGSAP(
    () => {
      const footer = footerRef.current
      const kineticArea = kineticAreaRef.current
      if (!footer || !kineticArea) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop = false, reduceMotion = false } =
            context.conditions ?? {}

          const reelElements = gsap.utils.toArray<HTMLElement>(
            '[data-letter-reel]',
            footer,
          )

          // Reduced motion: snap every reel directly to its crisp white glyph
          if (reduceMotion) {
            reelElements.forEach((el) => {
              const dir = el.dataset.reelDir
              gsap.set(el, { yPercent: dir === 'up' ? -75 : 0 })
            })
            return
          }

          // 1. Scroll-Driven Vertical Slot-Reel Letter Swap
          const reelTimings: Record<string, { start: number; duration: number }> = {
            u: { start: 0, duration: 0.85 },
            i1: { start: 0.12, duration: 0.82 },
            r: { start: 0.05, duration: 0.86 },
            b: { start: 0.14, duration: 0.84 },
            s: { start: 0.08, duration: 0.85 },
            a: { start: 0.1, duration: 0.84 },
            l: { start: 0.16, duration: 0.82 },
          }

          const kineticTl = gsap.timeline({
            scrollTrigger: {
              trigger: footer,
              start: 'top 90%',
              end: 'bottom bottom',
              scrub: 1.35,
              invalidateOnRefresh: true,
            },
          })

          reelElements.forEach((el) => {
            const key = el.dataset.letterReel ?? ''
            const dir = el.dataset.reelDir === 'down' ? 'down' : 'up'
            const timing = reelTimings[key] ?? { start: 0, duration: 0.85 }

            const fromYPercent = dir === 'up' ? 0 : -75
            const toYPercent = dir === 'up' ? -75 : 0

            kineticTl.fromTo(
              el,
              { yPercent: fromYPercent },
              {
                yPercent: toYPercent,
                ease: 'power2.inOut',
                duration: timing.duration,
              },
              timing.start,
            )
          })

          // Pair cursor scroll nudge with the rolling letters
          const cursorScrollConfigs = [
            {
              key: 'u',
              fromX: isDesktop ? 10 : 4,
              fromY: isDesktop ? 26 : 12,
              toX: isDesktop ? -8 : -3,
              toY: isDesktop ? -6 : -3,
            },
            {
              key: 'r',
              fromX: isDesktop ? -10 : -4,
              fromY: isDesktop ? -24 : -10,
              toX: isDesktop ? -8 : -3,
              toY: isDesktop ? 6 : 3,
            },
            {
              key: 's',
              fromX: isDesktop ? 12 : 4,
              fromY: isDesktop ? -22 : -10,
              toX: isDesktop ? 10 : 4,
              toY: isDesktop ? -6 : -3,
            },
            {
              key: 'a',
              fromX: isDesktop ? -8 : -4,
              fromY: isDesktop ? 16 : 8,
              toX: isDesktop ? 4 : 2,
              toY: isDesktop ? -2 : -2,
            },
          ] as const

          cursorScrollConfigs.forEach((cfg) => {
            const el = footer.querySelector<HTMLElement>(
              `[data-cursor-scroll="${cfg.key}"]`,
            )
            if (!el) return

            kineticTl.fromTo(
              el,
              { x: cfg.fromX, y: cfg.fromY },
              {
                x: cfg.toX,
                y: cfg.toY,
                ease: 'power2.inOut',
                duration: 0.9,
              },
              0.05,
            )
          })

          // 2. Active Figma-Style Multi-Waypoint Cursor Roaming
          const roamConfigs = [
            {
              key: 'u',
              waypoints: [
                { x: 24, y: -14, duration: 1.6, pause: 0.55 },
                { x: -16, y: 12, duration: 1.9, pause: 0.45 },
                { x: 0, y: 0, duration: 1.5, pause: 0.5 },
              ],
            },
            {
              key: 'r',
              waypoints: [
                { x: -22, y: 14, duration: 1.8, pause: 0.5 },
                { x: 20, y: -10, duration: 1.7, pause: 0.6 },
                { x: 0, y: 0, duration: 1.6, pause: 0.4 },
              ],
            },
            {
              key: 's',
              waypoints: [
                { x: 26, y: 12, duration: 1.7, pause: 0.45 },
                { x: -16, y: -16, duration: 2.0, pause: 0.55 },
                { x: 0, y: 0, duration: 1.6, pause: 0.5 },
              ],
            },
            {
              key: 'a',
              waypoints: [
                { x: -20, y: -14, duration: 1.9, pause: 0.6 },
                { x: 26, y: 10, duration: 1.6, pause: 0.45 },
                { x: 0, y: 0, duration: 1.7, pause: 0.5 },
              ],
            },
          ] as const

          const scaleFactor = isDesktop ? 1 : 0.4

          roamConfigs.forEach((cfg, index) => {
            const floatEl = footer.querySelector<HTMLElement>(
              `[data-cursor-float="${cfg.key}"]`,
            )
            if (!floatEl) return

            const roamTl = gsap.timeline({
              repeat: -1,
              delay: index * 0.35,
            })

            cfg.waypoints.forEach((wp) => {
              roamTl.to(floatEl, {
                x: wp.x * scaleFactor,
                y: wp.y * scaleFactor,
                duration: wp.duration,
                ease: 'power2.inOut',
              })
              roamTl.to({}, { duration: wp.pause })
            })
          })

          // 3. CTA & Footer Bottom Bar Staggered Reveal
          gsap.from('[data-footer-reveal]', {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-footer-bottom]',
              start: 'top 90%',
              once: true,
            },
          })

          // 4. Desktop Subtle Mouse Parallax on Cursor Pills
          if (!isDesktop) return

          const parallaxSpecs = [
            { key: 'u', strengthX: -22, strengthY: -16 },
            { key: 'r', strengthX: 20, strengthY: -14 },
            { key: 's', strengthX: -18, strengthY: 18 },
            { key: 'a', strengthX: 24, strengthY: 16 },
          ] as const

          const quickSetters = parallaxSpecs
            .map((spec) => {
              const el = footer.querySelector<HTMLElement>(
                `[data-cursor-parallax="${spec.key}"]`,
              )
              if (!el) return null
              return {
                strengthX: spec.strengthX,
                strengthY: spec.strengthY,
                setX: gsap.quickTo(el, 'x', {
                  duration: 0.65,
                  ease: 'power3.out',
                }),
                setY: gsap.quickTo(el, 'y', {
                  duration: 0.65,
                  ease: 'power3.out',
                }),
              }
            })
            .filter((item): item is NonNullable<typeof item> => item !== null)

          const handleMouseMove = (event: MouseEvent) => {
            const rect = kineticArea.getBoundingClientRect()
            const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
            const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2

            quickSetters.forEach((item) => {
              item.setX(normX * item.strengthX)
              item.setY(normY * item.strengthY)
            })
          }

          const handleMouseLeave = () => {
            quickSetters.forEach((item) => {
              item.setX(0)
              item.setY(0)
            })
          }

          kineticArea.addEventListener('mousemove', handleMouseMove)
          kineticArea.addEventListener('mouseleave', handleMouseLeave)

          return () => {
            kineticArea.removeEventListener('mousemove', handleMouseMove)
            kineticArea.removeEventListener('mouseleave', handleMouseLeave)
          }
        },
      )
    },
    { scope: footerRef },
  )

  return (
    <footer
      ref={footerRef}
      id="collaborate-section"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0A0A0A] px-5 pt-20 pb-8 text-[#FAFAFA] sm:px-8 sm:pt-24 sm:pb-10 md:px-14 lg:min-h-screen lg:px-20"
    >
      {/* Center 3-Line Monumental Kinetic Typography + Rolling Letter Reels */}
      <div
        ref={kineticAreaRef}
        className="relative my-auto flex w-full flex-col items-center justify-center py-10 md:py-12"
      >
        <div className="flex flex-col items-center gap-1 text-center font-sans text-[clamp(2.2rem,10.8vw,11.2rem)] font-medium leading-[1.12] tracking-[-0.04em] text-[#FAFAFA] select-none sm:gap-0 sm:leading-[1.06] md:leading-[1.04]">
          {/* Line 1: Visualise it. */}
          <p className="relative flex items-center justify-center whitespace-nowrap">
            <span>Vis</span>
            <RollingLetterSlot
              reelKey="u"
              char="u"
              direction="up"
              cursor={{
                key: 'u',
                label: 'UI/UX',
                dotColor: '#22C55E',
                positionClass:
                  '-top-6 -left-8 sm:top-[35%] sm:-left-14 md:top-[42%] md:-left-16',
              }}
            />
            <span>alise&nbsp;</span>
            <RollingLetterSlot reelKey="i1" char="i" direction="down" />
            <span>t.</span>
          </p>

          {/* Line 2: Verbalise it. */}
          <p className="relative flex items-center justify-center whitespace-nowrap">
            <span>Ve</span>
            <RollingLetterSlot
              reelKey="r"
              char="r"
              direction="down"
              cursor={{
                key: 'r',
                label: 'Web Dev',
                dotColor: '#3B82F6',
                positionClass:
                  'top-[78%] -left-6 sm:top-[72%] sm:-left-12 md:-left-12',
              }}
            />
            <RollingLetterSlot reelKey="b" char="b" direction="up" />
            <span>ali</span>
            <RollingLetterSlot
              reelKey="s"
              char="s"
              direction="down"
              cursor={{
                key: 's',
                label: 'System',
                dotColor: '#F59E0B',
                positionClass:
                  '-top-5 left-1 sm:-top-4 sm:left-4 md:-top-5 md:left-6',
              }}
            />
            <span>e it.</span>
          </p>

          {/* Line 3: Realise it. */}
          <p className="relative flex items-center justify-center whitespace-nowrap">
            <span>Re</span>
            <RollingLetterSlot
              reelKey="a"
              char="a"
              direction="up"
              cursor={{
                key: 'a',
                label: 'Creative',
                dotColor: '#A855F7',
                positionClass:
                  'top-[84%] left-[25%] sm:top-[62%] sm:left-[45%] md:left-[55%]',
              }}
            />
            <RollingLetterSlot reelKey="l" char="l" direction="down" />
            <span>ise it.</span>
          </p>
        </div>
      </div>

      {/* Bottom Interactive CTA + Footer Bar */}
      <div data-footer-bottom className="w-full pt-8 sm:pt-10 md:pt-14">
        {/* Interactive CTA */}
        <div data-footer-reveal className="mb-8 sm:mb-10 md:mb-14">
          <a
            href={mailtoHref}
            className="group relative inline-flex items-center gap-2.5 pb-2 font-sans text-[clamp(1.75rem,7.2vw,3rem)] font-normal tracking-tight text-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] sm:gap-3"
          >
            <span>Let&rsquo;s Collaborate</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-6 w-6 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-8 sm:w-8 md:h-10 md:w-10"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[#FAFAFA] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
          </a>
        </div>

        {/* Footer Bottom Bar */}
        <div
          data-footer-reveal
          className="flex flex-col gap-5 border-t border-white/10 pt-5 sm:gap-6 sm:pt-6 md:flex-row md:items-center md:justify-between"
        >
          {/* Left: Monogram AY + Copyright */}
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              aria-label="Back to top"
              onClick={() => smoothScrollTo(0)}
              className="inline-flex min-h-9 cursor-pointer items-center text-[#FAFAFA] opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA]"
            >
              {logoError ? (
                <span className="font-serif text-base font-bold leading-none tracking-[-0.08em] select-none">
                  AY
                </span>
              ) : (
                <img
                  src="/logo putih.webp"
                  alt="AY Logo"
                  onError={() => setLogoError(true)}
                  className="h-5 w-auto object-contain"
                />
              )}
            </button>

            <p className="font-mono text-[11px] text-[#A3A3A3] md:text-xs">
              {CONTACT_CONFIG.copyright}
            </p>
          </div>

          {/* Right: Get in Touch + Social Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[11px] text-[#525252] md:text-xs">
              Get in Touch:
            </span>

            <nav
              aria-label="Social links"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="font-mono text-[11px] text-[#FAFAFA]/85 underline-offset-4 transition-colors duration-200 hover:text-[#FAFAFA] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] md:text-xs"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
