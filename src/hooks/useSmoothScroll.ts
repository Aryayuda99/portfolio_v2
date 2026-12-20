import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from '../lib/gsap'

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
      lenis.off('scroll', handleScroll)
      gsap.ticker.remove(updateTicker)
      lenis.destroy()
    }
  }, [])
}
