import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from '../lib/gsap'

let activeLenis: Lenis | null = null

export function resetSmoothScroll() {
  ScrollTrigger.clearScrollMemory('manual')
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true, force: true })
    activeLenis.resize()
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  document.documentElement.scrollTop = 0
}

export function smoothScrollTo(target: number | HTMLElement | string) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { duration: 1.1 })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }
  const el =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  el?.scrollIntoView({ behavior: 'smooth' })
}

export function setSmoothScrollLocked(locked: boolean) {
  if (!activeLenis) return
  if (locked) {
    activeLenis.stop()
  } else {
    activeLenis.start()
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let isMounted = true

    const refreshAfterFonts = () => {
      if (isMounted) {
        ScrollTrigger.refresh()
      }
    }

    if (prefersReducedMotion) {
      document.fonts.ready.then(refreshAfterFonts)
      return () => {
        isMounted = false
      }
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    activeLenis = lenis

    const handleScroll = () => {
      ScrollTrigger.update()
    }

    lenis.on('scroll', handleScroll)

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateTicker)
    gsap.ticker.lagSmoothing(0)

    document.fonts.ready.then(refreshAfterFonts)

    return () => {
      isMounted = false
      if (activeLenis === lenis) {
        activeLenis = null
      }
      lenis.off('scroll', handleScroll)
      gsap.ticker.remove(updateTicker)
      lenis.destroy()
    }
  }, [])
}
