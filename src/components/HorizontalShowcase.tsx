import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { AboutPanel } from './AboutPanel'
import { CURVED_LINE_SEAM_X, CurvedLine } from './CurvedLine'
import { HeroPanel } from './HeroPanel'

function getSeamLength(path: SVGPathElement, totalLength: number): number {
  const samples = 48
  let low = 0
  let high = totalLength

  for (let i = 1; i <= samples; i++) {
    const len = (totalLength * i) / samples
    if (path.getPointAtLength(len).x >= CURVED_LINE_SEAM_X) {
      low = (totalLength * (i - 1)) / samples
      high = len
      break
    }
  }

  for (let i = 0; i < 16; i++) {
    const mid = (low + high) / 2
    if (path.getPointAtLength(mid).x < CURVED_LINE_SEAM_X) {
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
  const pathRef = useRef<SVGPathElement | null>(null)

  useGSAP(
    () => {
      const container = containerRef.current
      const track = trackRef.current
      const path = pathRef.current

      if (!container || !track) return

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

          const statElements = gsap.utils.toArray<HTMLElement>(
            '[data-stat-value]',
            container,
          )

          const setFinalStats = () => {
            statElements.forEach((el) => {
              const target = Number(el.dataset.statValue ?? 0)
              const suffix = el.dataset.statSuffix ?? '+'
              el.textContent = `${target}${suffix}`
            })
          }

          if (reduceMotion) {
            setFinalStats()

            if (isDesktop) {
              const getScrollAmount = () =>
                Math.max(0, track.scrollWidth - window.innerWidth)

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
                  trigger: container,
                  start: 'top top',
                  end: () => `+=${getScrollAmount()}`,
                  pin: true,
                  scrub: true,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
              })
            }

            return
          }

          // Prepare SVG curve dash measurements on desktop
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

          if (isDesktop && path) {
            totalLength = path.getTotalLength()
            seamLength = getSeamLength(path, totalLength)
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

          if (isDesktop && path && totalLength > 0 && isAtTop) {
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

          // Helper for count-up animation
          const animateStats = (
            containerAnimation?: gsap.core.Animation,
            triggerStart = 'top 85%',
          ) => {
            statElements.forEach((el) => {
              const target = Number(el.dataset.statValue ?? 0)
              const suffix = el.dataset.statSuffix ?? '+'
              const proxy = { val: 0 }

              el.textContent = `0${suffix}`

              gsap.to(proxy, {
                val: target,
                duration: 1.4,
                ease: 'power2.out',
                snap: { val: 1 },
                onUpdate: () => {
                  el.textContent = `${Math.round(proxy.val)}${suffix}`
                },
                scrollTrigger: {
                  trigger: '[data-about-stats]',
                  ...(containerAnimation ? { containerAnimation } : {}),
                  start: triggerStart,
                  once: true,
                },
              })
            })
          }

          // 2. Desktop Vertical-to-Horizontal Scroll Choreography (>= 768px)
          if (isDesktop) {
            const getScrollAmount = () =>
              Math.max(0, track.scrollWidth - window.innerWidth)

            // Noticeable trailing delay so the curve unfurls slowly behind the scroll
            const animateLineScroll = gsap.quickTo(lineState, 'scroll', {
              duration: 2.4,
              ease: 'power2.out',
              onUpdate: renderLine,
            })

            const mapDelayedProgress = (progress: number) => {
              const delayOffset = 0.22
              if (progress <= delayOffset) return 0
              return Math.min(1, (progress - delayOffset) / (1 - delayOffset))
            }

            const horizontalTween = gsap.to(track, {
              x: () => -getScrollAmount(),
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top top',
                end: () => `+=${getScrollAmount()}`,
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  animateLineScroll(mapDelayedProgress(self.progress))
                },
                onRefresh: (self) => {
                  lineState.scroll = mapDelayedProgress(self.progress)
                  renderLine()
                },
              },
            })

            // 3. Panel 2 Entrance Animations via containerAnimation
            gsap.from('[data-about-portrait]', {
              y: 44,
              opacity: 0,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '#about',
                containerAnimation: horizontalTween,
                start: 'left 82%',
                once: true,
              },
            })

            gsap.from('[data-about-info]', {
              y: 28,
              opacity: 0,
              duration: 0.85,
              stagger: 0.14,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '#about',
                containerAnimation: horizontalTween,
                start: 'left 65%',
                once: true,
              },
            })

            gsap.from('[data-about-stats]', {
              y: 24,
              opacity: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '[data-about-stats]',
                containerAnimation: horizontalTween,
                start: 'left 90%',
                once: true,
              },
            })

            animateStats(horizontalTween, 'left 90%')
            return
          }

          // 4. Mobile Vertical Scroll Choreography (< 768px)
          gsap.from('[data-about-portrait]', {
            y: 36,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-about-portrait]',
              start: 'top 85%',
              once: true,
            },
          })

          gsap.from('[data-about-info]', {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-about-info]',
              start: 'top 85%',
              once: true,
            },
          })

          gsap.from('[data-about-stats]', {
            y: 20,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-about-stats]',
              start: 'top 88%',
              once: true,
            },
          })

          animateStats(undefined, 'top 88%')
        },
      )
    },
    { scope: containerRef },
  )

  return (
    <div
      ref={containerRef}
      className="relative w-full md:h-screen md:overflow-hidden"
    >
      <div
        ref={trackRef}
        className="relative flex w-full flex-col md:h-screen md:w-[200vw] md:flex-row"
      >
        <CurvedLine pathRef={pathRef} />
        <HeroPanel />
        <AboutPanel />
      </div>
    </div>
  )
}
