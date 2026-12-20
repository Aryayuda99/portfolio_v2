import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../lib/gsap'

export function Navbar() {
  const { pathname } = useLocation()
  const isDarkRoute = pathname === '/works' || pathname.startsWith('/works/')

  const [darkSectionPath, setDarkSectionPath] = useState<string | null>(null)
  const [failedLogoSrc, setFailedLogoSrc] = useState<string | null>(null)

  useEffect(() => {
    if (isDarkRoute) return

    let trigger: ScrollTrigger | null = null
    let innerRaf = 0

    const outerRaf = requestAnimationFrame(() => {
      innerRaf = requestAnimationFrame(() => {
        const target = document.getElementById('collaborate-section')
        if (!target) return

        trigger = ScrollTrigger.create({
          trigger: target,
          start: 'top 64px',
          end: 'bottom top',
          invalidateOnRefresh: true,
          onEnter: () => setDarkSectionPath(pathname),
          onEnterBack: () => setDarkSectionPath(pathname),
          onLeaveBack: () => setDarkSectionPath(null),
          onLeave: () => setDarkSectionPath(null),
        })
      })
    })

    return () => {
      cancelAnimationFrame(outerRaf)
      cancelAnimationFrame(innerRaf)
      trigger?.kill()
    }
  }, [isDarkRoute, pathname])

  const isLightOnDark = isDarkRoute || darkSectionPath === pathname
  const logoSrc = isLightOnDark ? '/logo putih.webp' : '/logo hitam.png'
  const showFallbackText = failedLogoSrc === logoSrc

  const textColor = isLightOnDark ? 'text-[#FAFAFA]' : 'text-[#0A0A0A]'
  const barColor = isLightOnDark ? 'bg-[#FAFAFA]' : 'bg-[#0A0A0A]'
  const outlineColor = isLightOnDark
    ? 'focus-visible:outline-[#FAFAFA]'
    : 'focus-visible:outline-[#0A0A0A]'

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-6 py-5 sm:px-10 md:px-[7vw] md:py-7">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          aria-label="Arya Yuda — Home"
          onClick={() => {
            if (pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className={`pointer-events-auto inline-flex items-center transition-colors duration-300 ${textColor} focus-visible:outline-2 focus-visible:outline-offset-4 ${outlineColor}`}
        >
          {showFallbackText ? (
            <span className="font-serif text-[1.65rem] font-bold leading-none tracking-[-0.08em] select-none">
              AY
            </span>
          ) : (
            <img
              key={logoSrc}
              src={logoSrc}
              alt="AY Logo"
              onError={() => setFailedLogoSrc(logoSrc)}
              className="h-7 w-auto object-contain md:h-8"
            />
          )}
        </Link>

        <button
          type="button"
          aria-label="Open menu"
          className={`pointer-events-auto group flex h-10 w-10 cursor-pointer flex-col items-end justify-center gap-[4.5px] focus-visible:outline-2 focus-visible:outline-offset-4 ${outlineColor}`}
        >
          <span
            className={`block h-[1.5px] w-6 ${barColor} transition-all duration-300 ease-out group-hover:-translate-x-0.5`}
          />
          <span
            className={`block h-[1.5px] w-6 ${barColor} transition-all duration-300 ease-out group-hover:w-4`}
          />
          <span
            className={`block h-[1.5px] w-6 ${barColor} transition-all duration-300 ease-out group-hover:-translate-x-0.5`}
          />
        </button>
      </div>
    </header>
  )
}
