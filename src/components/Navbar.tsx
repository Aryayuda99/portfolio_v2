import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CONTACT_CONFIG, SOCIAL_LINKS } from '../data/contact'
import {
  setSmoothScrollLocked,
  smoothScrollTo,
} from '../hooks/useSmoothScroll'
import { ScrollTrigger } from '../lib/gsap'

interface NavDestination {
  label: string
  index: string
  type: 'section' | 'route'
  target: string
}

const NAV_ITEMS: readonly NavDestination[] = [
  { index: '01', label: 'Home', type: 'section', target: 'hero' },
  { index: '02', label: 'About', type: 'section', target: 'about' },
  { index: '03', label: 'Feature Projects', type: 'section', target: 'projects' },
  { index: '04', label: 'All Works', type: 'route', target: '/works' },
  {
    index: '05',
    label: "Let's Collaborate",
    type: 'section',
    target: 'collaborate-section',
  },
] as const

export function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isDarkRoute = pathname === '/works' || pathname.startsWith('/works/')

  const [darkSectionPath, setDarkSectionPath] = useState<string | null>(null)
  const [failedLogoSrc, setFailedLogoSrc] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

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

  // Lock background scroll & support Escape key when navigation overlay is open
  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setSmoothScrollLocked(true)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      setSmoothScrollLocked(false)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'hero') {
      smoothScrollTo(0)
      return
    }

    // #about lives inside the pinned HorizontalShowcase track on all viewports
    if (sectionId === 'about') {
      const showcaseTrigger = ScrollTrigger.getById('horizontal-showcase')
      if (showcaseTrigger) {
        // Horizontal slide finishes at 1.0 / 1.75 (~57.2%) of the pinned distance
        const aboutScrollY =
          showcaseTrigger.start +
          (showcaseTrigger.end - showcaseTrigger.start) * (1 / 1.75)
        smoothScrollTo(aboutScrollY)
        return
      }
    }

    const el = document.getElementById(sectionId)
    if (el) {
      smoothScrollTo(el)
    }
  }, [])

  const handleNavClick = (item: NavDestination) => {
    setMenuOpen(false)

    if (item.type === 'route') {
      if (pathname !== item.target) {
        navigate(item.target)
      }
      return
    }

    if (pathname === '/') {
      requestAnimationFrame(() => scrollToSection(item.target))
      return
    }

    if (item.target === 'collaborate-section') {
      const localFooter = document.getElementById('collaborate-section')
      if (localFooter) {
        requestAnimationFrame(() => scrollToSection(item.target))
        return
      }
    }

    navigate('/')
    window.setTimeout(() => {
      ScrollTrigger.refresh()
      scrollToSection(item.target)
    }, 180)
  }

  const isLightOnDark = menuOpen || isDarkRoute || darkSectionPath === pathname
  const logoSrc = isLightOnDark ? '/logo putih.webp' : '/logo hitam.png'
  const showFallbackText = failedLogoSrc === logoSrc

  const textColor = isLightOnDark ? 'text-[#FAFAFA]' : 'text-[#0A0A0A]'
  const barColor = isLightOnDark ? 'bg-[#FAFAFA]' : 'bg-[#0A0A0A]'
  const outlineColor = isLightOnDark
    ? 'focus-visible:outline-[#FAFAFA]'
    : 'focus-visible:outline-[#0A0A0A]'

  return (
    <>
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-5 py-4 sm:px-8 sm:py-5 md:px-10 lg:px-[7vw] lg:py-7">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            aria-label="Arya Yuda — Home"
            onClick={() => {
              setMenuOpen(false)
              if (pathname === '/') {
                smoothScrollTo(0)
              }
            }}
            className={`pointer-events-auto inline-flex min-h-11 items-center transition-colors duration-300 ${textColor} focus-visible:outline-2 focus-visible:outline-offset-4 ${outlineColor}`}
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
                className="h-7 w-auto object-contain lg:h-8"
              />
            )}
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`pointer-events-auto group flex h-11 w-11 cursor-pointer flex-col items-end justify-center gap-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 ${outlineColor}`}
          >
            <span
              className={`block h-[1.5px] w-6 origin-center ${barColor} transition-all duration-300 ease-out ${
                menuOpen
                  ? 'translate-y-[6.5px] rotate-45'
                  : 'group-hover:-translate-x-0.5'
              }`}
            />
            <span
              className={`block h-[1.5px] ${barColor} transition-all duration-300 ease-out ${
                menuOpen
                  ? 'w-6 scale-x-0 opacity-0'
                  : 'w-6 group-hover:w-4'
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 origin-center ${barColor} transition-all duration-300 ease-out ${
                menuOpen
                  ? '-translate-y-[6.5px] -rotate-45'
                  : 'group-hover:-translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Responsive Full-Screen Editorial Navigation Overlay */}
      <div
        id="site-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        data-lenis-prevent
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0A]/97 px-6 pt-24 pb-8 text-[#FAFAFA] backdrop-blur-md transition-all duration-400 ease-out sm:px-10 sm:pt-28 sm:pb-10 lg:px-[7vw] lg:pt-32 lg:pb-12 ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <nav aria-label="Primary" className="my-auto w-full max-w-4xl">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {NAV_ITEMS.map((item, idx) => (
              <li
                key={item.label}
                style={{
                  transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms',
                }}
                className={`transition-all duration-400 ease-out ${
                  menuOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
              >
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => handleNavClick(item)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAFAFA] sm:py-5 md:py-6"
                >
                  <span className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-[11px] tracking-widest text-[#737373] sm:text-xs">
                      {item.index}
                    </span>
                    <span className="font-serif text-2xl font-normal tracking-tight text-[#FAFAFA] transition-transform duration-300 ease-out group-hover:translate-x-2 sm:text-4xl md:text-5xl">
                      {item.label}
                    </span>
                  </span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#737373] transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAFAFA] sm:h-6 sm:w-6"
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
              CONTACT_CONFIG.emailSubject,
            )}`}
            tabIndex={menuOpen ? 0 : -1}
            className="font-mono text-xs text-[#A3A3A3] transition-colors hover:text-[#FAFAFA]"
          >
            {CONTACT_CONFIG.email}
          </a>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                tabIndex={menuOpen ? 0 : -1}
                className="font-mono text-xs text-[#FAFAFA]/80 underline-offset-4 transition-colors hover:text-[#FAFAFA] hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
