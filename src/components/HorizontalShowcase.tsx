import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { AboutPanel } from './AboutPanel'
import {
  CURVED_LINE_SEAM_X_DESKTOP,
  CURVED_LINE_SEAM_X_MOBILE,
  CurvedLine,
} from './CurvedLine'
import { HeroPanel } from './HeroPanel'

function getSeamLength(
  path: SVGPathElement,
  totalLength: number,
  seamX: number,
): number {
  const samples = 48
  let low = 0
  let high = totalLength

  for (let i = 1; i <= samples; i++) {
    const len = (totalLength * i) / samples
    if (path.getPointAtLength(len).x >= seamX) {
      low = (totalLength * (i - 1)) / samples
      high = len
      break
    }
  }

  for (let i = 0; i < 16; i++) {
    const mid = (low + high) / 2
    if (path.getPointAtLength(mid).x < seamX) {
      low = mid
    } else {
      high = mid
    }
  }

  return (low + high) / 2
}

export function HorizontalShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const desktopPathRef = useRef<SVGPathElement | null>(null)
  const mobilePathRef = useRef<SVGPathElement | null>(null)

  useGSAP(
    () => {
      const container = containerRef.current
      const track = trackRef.current

      if (!container || !track) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isCompact: '(max-width: 1023px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop = false, reduceMotion = false } =
            context.conditions ?? {}

          const path = isDesktop
            ? desktopPathRef.current
            : mobilePathRef.current
          const seamX = isDesktop
            ? CURVED_LINE_SEAM_X_DESKTOP
            : CURVED_LINE_SEAM_X_MOBILE

          const statElements = gsap.utils.toArray<HTMLElement>(
            '[data-stat-value]',
            container,
          )

          const getScrollAmount = () =>
            Math.max(0, track.scrollWidth - window.innerWidth)

          // Ensure comfortable vertical scroll distance on narrower mobile viewports
          const getScrollUnit = () =>
            isDesktop
              ? getScrollAmount()
              : Math.max(getScrollAmount(), Math.round(window.innerHeight * 0.85))

          const setFinalStats = () => {
            statElements.forEach((el) => {
              const target = Number(el.dataset.statValue ?? 0)
              const suffix = el.dataset.statSuffix ?? '+'
              el.textContent = `${target}${suffix}`
            })
          }

          if (reduceMotion) {
            setFinalStats()

            if (path) {
              const totalLength = path.getTotalLength()
              gsap.set(path, {
                strokeDasharray: totalLength,
                strokeDashoffset: 0,
              })
            }

            gsap.to(track, {
              x: () => -getScrollAmount(),
              ease: 'none',
              scrollTrigger: {
                id: 'horizontal-showcase',
                trigger: container,
                start: 'top top',
                end: () => `+=${getScrollUnit()}`,
                pin: true,
                scrub: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })

            return
          }

          // Prepare SVG curve dash measurements for current breakpoint
          let totalLength = 0
          let seamLength = 0
          const isAtTop = window.scrollY < 10
          const lineState = {
            intro: isAtTop ? 0 : 1,
            scroll: 0,
          }

          const renderLine = () => {
            if (!path || totalLength <= 0) return
            const scrollDrawn =
              lineState.scroll > 0.001
                ? seamLength + (totalLength - seamLength) * lineState.scroll
                : 0
            const drawn = Math.max(seamLength * lineState.intro, scrollDrawn)
            path.style.strokeDashoffset = `${Math.max(0, totalLength - drawn)}`
          }

          if (path) {
            totalLength = path.getTotalLength()
            seamLength = getSeamLength(path, totalLength, seamX)
            path.style.strokeDasharray = `${totalLength}`
            renderLine()
          }

          // 1. Intro Page Load Animation (Panel 1)
          const introTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
          })

          introTl
            .from('[data-hero-badge]', {
              opacity: 0,
              y: -12,
              duration: 0.65,
            })
            .from(
              '[data-hero-line]',
              {
                yPercent: 115,
                opacity: 0,
                duration: 0.95,
                stagger: 0.09,
              },
              '-=0.35',
            )

          if (path && totalLength > 0 && isAtTop) {
            introTl.to(
              lineState,
              {
                intro: 1,
                duration: 1.35,
                ease: 'power2.inOut',
                onUpdate: renderLine,
              },
              '-=0.75',
            )
          }

          // Helper for stat count-up tweens
          const createStatCountUpTweens = () =>
            statElements.map((el) => {
              const target = Number(el.dataset.statValue ?? 0)
              const suffix = el.dataset.statSuffix ?? '+'
              const proxy = { val: 0 }

              el.textContent = `0${suffix}`

              return gsap.to(proxy, {
                val: target,
                duration: 1.4,
                ease: 'power2.out',
                snap: { val: 1 },
                paused: true,
                onUpdate: () => {
                  el.textContent = `${Math.round(proxy.val)}${suffix}`
                },
              })
            })

          // 2. Vertical-to-Horizontal Scroll Choreography (All Viewports)
          // 0.00 -> 1.00 : Horizontal slide from HeroPanel to AboutPanel
          // 0.22 -> 1.55 : CurvedLine draws across AboutPanel (keeps panel pinned until complete)
          // 1.55 -> 1.75 : Brief calm dwell with completed line before unpinning to scroll down
          const HORIZONTAL_DURATION = 1
          const LINE_START = 0.22
          const LINE_END = 1.55
          const TOTAL_DURATION = 1.75

          // 3. Panel 2 Entrance Animations (triggered by horizontal slide progress)
          const portraitTween = gsap.from('[data-about-portrait]', {
            y: isDesktop ? 44 : 28,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            paused: true,
          })

          const infoTween = gsap.from('[data-about-info]', {
            y: isDesktop ? 28 : 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            paused: true,
          })

          const statsTween = gsap.from('[data-about-stats]', {
            y: isDesktop ? 24 : 18,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            paused: true,
          })

          const statCountTweens = createStatCountUpTweens()
          const triggered = {
            portrait: false,
            info: false,
            stats: false,
          }

          const checkAboutEntrances = (horizontalProgress: number) => {
            if (!triggered.portrait && horizontalProgress >= 0.18) {
              triggered.portrait = true
              portraitTween.play()
            }
            if (!triggered.info && horizontalProgress >= 0.35) {
              triggered.info = true
              infoTween.play()
            }
            if (!triggered.stats && horizontalProgress >= 0.55) {
              triggered.stats = true
              statsTween.play()
              statCountTweens.forEach((tween) => tween.play())
            }
          }

          const horizontalTween = gsap.to(track, {
            x: () => -getScrollAmount(),
            ease: 'none',
            duration: HORIZONTAL_DURATION,
          })

          const showcaseTl = gsap.timeline({
            onUpdate: () => {
              checkAboutEntrances(horizontalTween.progress())
            },
            scrollTrigger: {
              id: 'horizontal-showcase',
              trigger: container,
              start: 'top top',
              end: () => `+=${Math.round(getScrollUnit() * TOTAL_DURATION)}`,
              pin: true,
              scrub: isDesktop ? 0.65 : 0.45,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefresh: () => {
                renderLine()
                checkAboutEntrances(horizontalTween.progress())
              },
            },
          })

          showcaseTl.add(horizontalTween, 0)

          showcaseTl.to(
            lineState,
            {
              scroll: 1,
              duration: LINE_END - LINE_START,
              ease: 'power1.out',
              onUpdate: renderLine,
            },
            LINE_START,
          )

          // Hold pinned briefly after the curved line reaches 100% before scrolling down
          showcaseTl.to({}, { duration: TOTAL_DURATION - LINE_END }, LINE_END)
        },
      )
    },
    { scope: containerRef },
  )

  return (
    <div
      ref={containerRef}
      className="relative h-[100svh] w-full overflow-hidden lg:h-screen"
    >
      <div
        ref={trackRef}
        className="relative flex h-full w-[200vw] flex-row"
      >
        <CurvedLine
          desktopPathRef={desktopPathRef}
          mobilePathRef={mobilePathRef}
        />
        <HeroPanel />
        <AboutPanel />
      </div>
    </div>
  )
}
