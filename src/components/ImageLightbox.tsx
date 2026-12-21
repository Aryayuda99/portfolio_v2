import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ProjectGalleryItem } from '../data/projectDetails'
import { setSmoothScrollLocked } from '../hooks/useSmoothScroll'
import { gsap } from '../lib/gsap'

interface ImageLightboxProps {
  images: ProjectGalleryItem[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (nextIndex: number) => void
}

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const isClosingRef = useRef(false)
  const touchStartXRef = useRef<number | null>(null)
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({})

  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < images.length
  const total = images.length
  const currentItem = isOpen ? images[activeIndex] : null

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion || !backdropRef.current || !contentRef.current) {
      onClose()
      return
    }

    isClosingRef.current = true
    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false
        onClose()
      },
    })

    tl.to(
      contentRef.current,
      { opacity: 0, scale: 0.94, duration: 0.22, ease: 'power2.in' },
      0,
    ).to(
      backdropRef.current,
      { opacity: 0, duration: 0.24, ease: 'power2.in' },
      0,
    )
  }, [onClose])

  const handlePrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return
    onChangeIndex((activeIndex - 1 + total) % total)
  }, [activeIndex, onChangeIndex, total])

  const handleNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return
    onChangeIndex((activeIndex + 1) % total)
  }, [activeIndex, onChangeIndex, total])

  // Lock page scroll while lightbox is open
  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setSmoothScrollLocked(true)
    return () => {
      document.body.style.overflow = previousOverflow
      setSmoothScrollLocked(false)
    }
  }, [isOpen])

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        handleClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        handlePrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        handleNext()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleClose, handleNext, handlePrev, isOpen])

  // Entrance & slide-change GSAP animation
  useEffect(() => {
    if (!isOpen || !backdropRef.current || !contentRef.current) return
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      gsap.set([backdropRef.current, contentRef.current], {
        opacity: 1,
        scale: 1,
      })
      return
    }

    gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.28, ease: 'power2.out', overwrite: 'auto' },
    )

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.36,
        ease: 'power3.out',
        overwrite: 'auto',
      },
    )
  }, [isOpen, activeIndex])

  if (!isOpen || !currentItem || activeIndex === null) {
    return null
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || total <= 1) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current
    const deltaX = endX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        handleNext()
      } else {
        handlePrev()
      }
    }
  }

  const isImageBroken = Boolean(failedSrcs[currentItem.src])
  const indexLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    total,
  ).padStart(2, '0')}`

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.alt}
      data-lenis-prevent
      onClick={handleClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-8 md:p-12"
    >
      {/* Close Button */}
      <button
        type="button"
        aria-label="Close lightbox"
        onClick={(event) => {
          event.stopPropagation()
          handleClose()
        }}
        className="fixed top-4 right-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#FAFAFA] transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] sm:top-7 sm:right-7"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Previous Button (Tablet & Desktop side arrow) */}
      {total > 1 && (
        <button
          type="button"
          aria-label="Previous image"
          onClick={(event) => {
            event.stopPropagation()
            handlePrev()
          }}
          className="fixed top-1/2 left-6 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#FAFAFA] transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] sm:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {/* Next Button (Tablet & Desktop side arrow) */}
      {total > 1 && (
        <button
          type="button"
          aria-label="Next image"
          onClick={(event) => {
            event.stopPropagation()
            handleNext()
          }}
          className="fixed top-1/2 right-6 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#FAFAFA] transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] sm:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {/* Zoomed Image Container */}
      <div
        ref={contentRef}
        onClick={(event) => event.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col items-center will-change-transform"
      >
        <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-2xl sm:rounded-2xl">
          {isImageBroken ? (
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#E5E5E5] px-6 text-center">
              <span className="font-mono text-xs tracking-wider text-[#525252] uppercase">
                {currentItem.caption ?? currentItem.alt}
              </span>
            </div>
          ) : (
            <img
              key={currentItem.src}
              src={currentItem.src}
              alt={currentItem.alt}
              onError={() =>
                setFailedSrcs((prev) => ({ ...prev, [currentItem.src]: true }))
              }
              className="max-h-[70vh] w-full bg-[#111111] object-contain sm:max-h-[76vh]"
            />
          )}
        </div>

        {/* Counter & Caption */}
        <div className="mt-4 flex w-full items-center justify-between gap-4 px-1 font-mono text-xs">
          <span className="shrink-0 tracking-widest text-white/60">
            {indexLabel}
          </span>
          {currentItem.caption && (
            <span className="truncate text-right text-white/85">
              {currentItem.caption}
            </span>
          )}
        </div>

        {/* Mobile Bottom Prev/Next Controls (unobstructed image viewing) */}
        {total > 1 && (
          <div className="mt-5 flex items-center justify-center gap-4 sm:hidden">
            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation()
                handlePrev()
              }}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#FAFAFA] transition-colors duration-200 active:bg-white/25"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-mono text-[11px] tracking-widest text-white/50 uppercase">
              Swipe
            </span>
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation()
                handleNext()
              }}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#FAFAFA] transition-colors duration-200 active:bg-white/25"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
