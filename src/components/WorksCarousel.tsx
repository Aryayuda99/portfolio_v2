import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type TouchEvent,
} from 'react'
import { ALL_WORKS, type WorkItem } from '../data/allProjects'
import { gsap, useGSAP } from '../lib/gsap'

type BreakpointMode = 'desktop' | 'tablet' | 'mobile'

interface CardPose {
  x: number
  z: number
  rotateY: number
  scale: number
  opacity: number
  zIndex: number
  visible: boolean
}

function getBreakpointMode(width: number): BreakpointMode {
  if (width >= 1024) return 'desktop'
  if (width >= 768) return 'tablet'
  return 'mobile'
}

function getCircularOffset(
  index: number,
  activeIndex: number,
  total: number,
): number {
  let diff = (index - activeIndex) % total
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

function getCardWidth(viewportWidth: number, mode: BreakpointMode): number {
  if (mode === 'desktop') {
    return Math.min(340, Math.max(250, viewportWidth * 0.21))
  }
  if (mode === 'tablet') {
    return Math.min(320, viewportWidth * 0.42)
  }
  return Math.min(330, viewportWidth * 0.78)
}

function computePose(
  offset: number,
  cardWidth: number,
  mode: BreakpointMode,
  direction: number,
): CardPose {
  if (mode === 'desktop') {
    if (offset === 0) {
      return {
        x: 0,
        z: -60,
        rotateY: 0,
        scale: 0.92,
        opacity: 1,
        zIndex: 30,
        visible: true,
      }
    }
    if (offset === -1) {
      return {
        x: -cardWidth * 0.99,
        z: -15,
        rotateY: 16,
        scale: 0.98,
        opacity: 1,
        zIndex: 20,
        visible: true,
      }
    }
    if (offset === 1) {
      return {
        x: cardWidth * 0.99,
        z: -15,
        rotateY: -16,
        scale: 0.98,
        opacity: 1,
        zIndex: 20,
        visible: true,
      }
    }
    if (offset === -2) {
      return {
        x: -cardWidth * 2.02,
        z: 65,
        rotateY: 28,
        scale: 1.08,
        opacity: 1,
        zIndex: 10,
        visible: true,
      }
    }
    if (offset === 2) {
      return {
        x: cardWidth * 2.02,
        z: 65,
        rotateY: -28,
        scale: 1.08,
        opacity: 1,
        zIndex: 10,
        visible: true,
      }
    }
    // Hidden slot (offset === ±3): tuck offstage on the exit side
    const side = direction >= 0 ? -1 : 1
    return {
      x: side * cardWidth * 3.15,
      z: 140,
      rotateY: -side * 36,
      scale: 1.14,
      opacity: 0,
      zIndex: 1,
      visible: false,
    }
  }

  if (mode === 'tablet') {
    if (offset === 0) {
      return {
        x: 0,
        z: -40,
        rotateY: 0,
        scale: 0.94,
        opacity: 1,
        zIndex: 30,
        visible: true,
      }
    }
    if (offset === -1 || offset === 1) {
      const sign = Math.sign(offset)
      return {
        x: sign * cardWidth * 1.02,
        z: 20,
        rotateY: -sign * 14,
        scale: 1.02,
        opacity: 0.95,
        zIndex: 20,
        visible: true,
      }
    }
    const sign = offset === 3 || offset === -3 ? (direction >= 0 ? -1 : 1) : Math.sign(offset)
    return {
      x: sign * cardWidth * 2.15,
      z: 90,
      rotateY: -sign * 26,
      scale: 1.08,
      opacity: 0,
      zIndex: 5,
      visible: false,
    }
  }

  // Mobile (< 768px): 1 main focus card + subtle left/right peek
  if (offset === 0) {
    return {
      x: 0,
      z: 0,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: 30,
      visible: true,
    }
  }
  if (offset === -1 || offset === 1) {
    const sign = Math.sign(offset)
    return {
      x: sign * cardWidth * 0.96,
      z: -40,
      rotateY: -sign * 10,
      scale: 0.88,
      opacity: 0.42,
      zIndex: 20,
      visible: true,
    }
  }
  const sign = offset === 3 || offset === -3 ? (direction >= 0 ? -1 : 1) : Math.sign(offset)
  return {
    x: sign * cardWidth * 1.9,
    z: -80,
    rotateY: -sign * 16,
    scale: 0.8,
    opacity: 0,
    zIndex: 5,
    visible: false,
  }
}

interface WorkCardSurfaceProps {
  item: WorkItem
  isActive: boolean
}

function WorkCardSurface({ item, isActive }: WorkCardSurfaceProps) {
  const [imgError, setImgError] = useState(false)
  const hasImage = Boolean(item.image && item.image.trim().length > 0) && !imgError

  return (
    <div
      className={`rounded-2xl bg-[#FAFAFA] p-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out hover:-translate-y-2 ${
        isActive ? 'ring-1 ring-white/25' : ''
      }`}
    >
      {/* Top Visual Area (~16/11 aspect ratio) */}
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#1E1E1E]">
        {hasImage ? (
          <img
            src={item.image}
            alt={item.title}
            draggable={false}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#1E1E1E] px-4 text-center">
            <span className="font-mono text-2xl font-medium tracking-tight text-white/25 select-none">
              {item.indexLabel}
            </span>
            <span className="mt-1.5 font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase select-none">
              PROJECT SLOT
            </span>
          </div>
        )}
      </div>

      {/* Bottom White Footer Bar */}
      <div className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-1">
        <span className="min-w-0 truncate font-sans text-xs font-medium text-[#0A0A0A] sm:text-sm">
          {item.title}
        </span>

        <div className="flex shrink-0 items-center gap-1">
          {item.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#0A0A0A]/40 px-2 py-0.5 font-sans text-[10px] leading-tight text-[#0A0A0A] whitespace-nowrap sm:px-2.5 sm:text-[11px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function WorksCarousel() {
  const total = ALL_WORKS.length
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  )

  const containerRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const prevOffsetsRef = useRef<number[]>([])
  const directionRef = useRef<number>(1)
  const hasMountedRef = useRef(false)
  const dragStartXRef = useRef<number | null>(null)
  const didDragRef = useRef(false)

  const mode = getBreakpointMode(viewportWidth)
  const cardWidth = getCardWidth(viewportWidth, mode)

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const navigateBy = useCallback(
    (delta: number) => {
      directionRef.current = delta >= 0 ? 1 : -1
      setActiveIndex((prev) => (prev + delta + total) % total)
    },
    [total],
  )

  const goToIndex = useCallback(
    (targetIndex: number) => {
      setActiveIndex((prev) => {
        if (prev === targetIndex) return prev
        const diff = getCircularOffset(targetIndex, prev, total)
        directionRef.current = diff >= 0 ? 1 : -1
        return targetIndex
      })
    },
    [total],
  )

  // Keyboard navigation (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        navigateBy(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        navigateBy(-1)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigateBy])

  // Animate 3D concave card positions with GSAP
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      const isInitialMount = !hasMountedRef.current
      const dir = directionRef.current

      ALL_WORKS.forEach((_, index) => {
        const el = cardRefs.current[index]
        if (!el) return

        const offset = getCircularOffset(index, activeIndex, total)
        const prevOffset = prevOffsetsRef.current[index]
        const pose = computePose(offset, cardWidth, mode, dir)

        el.style.zIndex = `${pose.zIndex}`
        el.style.pointerEvents = pose.visible ? 'auto' : 'none'

        if (isInitialMount) {
          if (prefersReducedMotion) {
            gsap.set(el, {
              xPercent: -50,
              yPercent: -50,
              x: pose.x,
              y: 0,
              z: pose.z,
              rotateY: pose.rotateY,
              scale: pose.scale,
              opacity: pose.opacity,
            })
          } else {
            gsap.fromTo(
              el,
              {
                xPercent: -50,
                yPercent: -50,
                x: pose.x,
                y: 34,
                z: pose.z - 50,
                rotateY: pose.rotateY,
                scale: pose.scale * 0.94,
                opacity: 0,
              },
              {
                x: pose.x,
                y: 0,
                z: pose.z,
                rotateY: pose.rotateY,
                scale: pose.scale,
                opacity: pose.opacity,
                duration: 0.85,
                delay: 0.18 + Math.abs(offset) * 0.06,
                ease: 'power3.out',
                overwrite: 'auto',
              },
            )
          }
        } else {
          // If wrapping from hidden slot into visible outer edge, snap silently to entry side first
          const maxVisible = mode === 'desktop' ? 2 : 1
          const wasHidden =
            prevOffset !== undefined && Math.abs(prevOffset) > maxVisible
          const isNowEdge = Math.abs(offset) === maxVisible

          if (wasHidden && isNowEdge && !prefersReducedMotion) {
            const entrySign = Math.sign(offset)
            gsap.set(el, {
              x: entrySign * cardWidth * (mode === 'desktop' ? 3.15 : 2.15),
              z: mode === 'mobile' ? -80 : 130,
              rotateY: -entrySign * (mode === 'desktop' ? 36 : 24),
              scale: mode === 'mobile' ? 0.82 : 1.14,
              opacity: 0,
            })
          }

          gsap.to(el, {
            xPercent: -50,
            yPercent: -50,
            x: pose.x,
            y: 0,
            z: pose.z,
            rotateY: pose.rotateY,
            scale: pose.scale,
            opacity: pose.opacity,
            duration: prefersReducedMotion ? 0 : 0.75,
            ease: 'power3.out',
            overwrite: 'auto',
          })
        }

        prevOffsetsRef.current[index] = offset
      })

      hasMountedRef.current = true
    },
    { scope: containerRef, dependencies: [activeIndex, cardWidth, mode] },
  )

  // Pointer drag (desktop/tablet) + Touch swipe (mobile)
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    dragStartXRef.current = event.clientX
    didDragRef.current = false
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || dragStartXRef.current === null) return
    const deltaX = event.clientX - dragStartXRef.current
    dragStartXRef.current = null
    if (Math.abs(deltaX) > 45) {
      didDragRef.current = true
      navigateBy(deltaX < 0 ? 1 : -1)
    }
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    dragStartXRef.current = event.touches[0]?.clientX ?? null
    didDragRef.current = false
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return
    const endX = event.changedTouches[0]?.clientX ?? dragStartXRef.current
    const deltaX = endX - dragStartXRef.current
    dragStartXRef.current = null
    if (Math.abs(deltaX) > 40) {
      didDragRef.current = true
      navigateBy(deltaX < 0 ? 1 : -1)
    }
  }

  return (
    <div ref={containerRef} className="flex w-full flex-col items-center">
      {/* 3D Concave Perspective Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="All portfolio works"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartXRef.current = null
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative h-[265px] w-full cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing sm:h-[330px] md:h-[360px] lg:h-[390px]"
        style={{
          perspective: '1400px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {ALL_WORKS.map((item, index) => {
            const isActive = index === activeIndex

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                onClick={() => {
                  if (didDragRef.current) {
                    didDragRef.current = false
                    return
                  }
                  if (!isActive) {
                    goToIndex(index)
                  }
                }}
                style={{
                  width: `${cardWidth}px`,
                  transformStyle: 'preserve-3d',
                }}
                className={`absolute top-1/2 left-1/2 will-change-transform ${
                  isActive ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <WorkCardSurface item={item} isActive={isActive} />
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Carousel Navigation Controls */}
      <div className="mt-6 flex items-center justify-center gap-3 px-4 sm:mt-8 sm:gap-7 sm:px-6 md:mt-10">
        <button
          type="button"
          onClick={() => navigateBy(-1)}
          aria-label="Previous project"
          className="min-h-10 cursor-pointer rounded-full bg-[#E5E5E5] px-4 py-1.5 font-sans text-xs font-medium text-[#0A0A0A] transition-colors duration-200 ease-out hover:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] sm:px-5"
        >
          Prev
        </button>

        {/* 6 Horizontal Line Indicators */}
        <div
          role="tablist"
          aria-label="Project slides"
          className="flex items-center gap-1.5 sm:gap-2.5"
        >
          {ALL_WORKS.map((item, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to ${item.title}`}
                onClick={() => goToIndex(index)}
                className="group flex h-8 cursor-pointer items-center justify-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAFAFA]"
              >
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? 'w-6 bg-[#FAFAFA] sm:w-8'
                      : 'w-3 bg-[#444444] group-hover:bg-[#777777] sm:w-5'
                  }`}
                />
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => navigateBy(1)}
          aria-label="Next project"
          className="min-h-10 cursor-pointer rounded-full bg-[#FAFAFA] px-4 py-1.5 font-sans text-xs font-medium text-[#0A0A0A] transition-colors duration-200 ease-out hover:bg-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] sm:px-5"
        >
          Next
        </button>
      </div>
    </div>
  )
}
