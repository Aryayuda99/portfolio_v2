import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  FEATURE_PROJECTS,
  FEATURE_PROJECTS_HEADING,
  type ProjectItem,
} from '../data/projects'
import { gsap, useGSAP } from '../lib/gsap'
import { OrbitLines } from './OrbitLines'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

interface ProjectCircleCardProps {
  project: ProjectItem
  sizeClassName?: string
}

function ProjectCircleCard({
  project,
  sizeClassName = 'h-[min(46vw,64vh)] w-[min(46vw,64vh)] xl:h-[min(52vw,70vh)] xl:w-[min(52vw,70vh)]',
}: ProjectCircleCardProps) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className={`relative flex items-center justify-center ${sizeClassName}`}
    >
      {/* Thin outer circle framing the project card */}
      <div
        data-project-ring
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-[#0A0A0A]/80"
      />

      {/* Rounded rectangular project card centered inside the circle */}
      <div className="group relative z-10 aspect-video w-[80%] overflow-hidden rounded-xl border border-[#0A0A0A]/10 bg-[#D8D8D6] shadow-[0_12px_32px_-14px_rgba(10,10,10,0.14)]">
        {imgError ? (
          <div
            role="img"
            aria-label={`${project.title} preview`}
            className="h-full w-full bg-[#D8D8D6] transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}
      </div>
    </div>
  )
}

interface OpenAllWorksLinkProps {
  className?: string
  animatedItem?: boolean
}

function OpenAllWorksLink({
  className = '',
  animatedItem = false,
}: OpenAllWorksLinkProps) {
  return (
    <div
      {...(animatedItem ? { 'data-project-text-item': true } : {})}
      className={className}
    >
      <Link
        to="/works"
        className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-sm text-[#0A0A0A] underline underline-offset-4 transition-opacity duration-300 ease-out hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] md:text-[0.95rem]"
      >
        <span>Open All Works</span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </div>
  )
}

interface ProjectInfoBlockProps {
  project: ProjectItem
  showOpenAllWorks?: boolean
  animatedItems?: boolean
}

function ProjectInfoBlock({
  project,
  showOpenAllWorks = false,
  animatedItems = false,
}: ProjectInfoBlockProps) {
  const itemAttr = animatedItems ? { 'data-project-text-item': true } : {}

  return (
    <div className="flex flex-col items-start text-left font-sans text-[#0A0A0A]">
      <h3
        {...itemAttr}
        className="text-3xl font-medium tracking-tight text-[#0A0A0A] lg:text-5xl"
      >
        {project.title}
      </h3>

      <div {...itemAttr} className="mt-5 lg:mt-6">
        <p className="text-xs text-[#4A4A4A] lg:text-sm">Year</p>
        <p className="mt-0.5 text-xl font-medium text-[#0A0A0A] lg:text-2xl">
          {project.year}
        </p>
      </div>

      <div {...itemAttr} className="mt-6 lg:mt-7">
        <Link
          to={`/work/${project.slug}`}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-[#0A0A0A] bg-transparent px-6 py-2.5 font-sans text-sm text-[#0A0A0A] transition-colors duration-300 ease-out hover:bg-[#0A0A0A] hover:text-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
        >
          View Work
        </Link>
      </div>

      {showOpenAllWorks && (
        <OpenAllWorksLink
          animatedItem={animatedItems}
          className="mt-14 lg:mt-20"
        />
      )}
    </div>
  )
}

export function FeatureProjects() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const desktopStageRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section || prefersReducedMotion) return

      const mm = gsap.matchMedia()

      // A. Desktop (>= 1024px): Pinned 3D Spatial Fly-Through Timeline
      mm.add('(min-width: 1024px)', () => {
        const stage = desktopStageRef.current
        if (!stage) return

        const heading = stage.querySelector<HTMLElement>('[data-fp-heading]')
        const visual0 = stage.querySelector<HTMLElement>(
          '[data-project-visual="0"]',
        )
        const visual1 = stage.querySelector<HTMLElement>(
          '[data-project-visual="1"]',
        )
        const visual2 = stage.querySelector<HTMLElement>(
          '[data-project-visual="2"]',
        )

        const ring1 = visual1?.querySelector<HTMLElement>('[data-project-ring]')
        const ring2 = visual2?.querySelector<HTMLElement>('[data-project-ring]')

        const textWrap0 = stage.querySelector<HTMLElement>(
          '[data-project-text-wrap="0"]',
        )
        const textWrap1 = stage.querySelector<HTMLElement>(
          '[data-project-text-wrap="1"]',
        )
        const textWrap2 = stage.querySelector<HTMLElement>(
          '[data-project-text-wrap="2"]',
        )

        const textItems0 = gsap.utils.toArray<HTMLElement>(
          '[data-project-text-wrap="0"] [data-project-text-item]',
          stage,
        )
        const textItems1 = gsap.utils.toArray<HTMLElement>(
          '[data-project-text-wrap="1"] [data-project-text-item]',
          stage,
        )
        const textItems2 = gsap.utils.toArray<HTMLElement>(
          '[data-project-text-wrap="2"] [data-project-text-item]',
          stage,
        )

        const orbitGroup =
          stage.querySelector<SVGGElement>('[data-orbit-group]')
        const orbitForward = gsap.utils.toArray<SVGPathElement>(
          '[data-orbit-path="forward"]',
          stage,
        )
        const orbitReverse = gsap.utils.toArray<SVGPathElement>(
          '[data-orbit-path="reverse"]',
          stage,
        )

        if (
          !visual0 ||
          !visual1 ||
          !visual2 ||
          !textWrap0 ||
          !textWrap1 ||
          !textWrap2
        ) {
          return
        }

        // Initial spatial states (Progress 0% — Project 1 active)
        gsap.set(visual0, {
          xPercent: -50,
          yPercent: -50,
          x: '16vw',
          y: '0vh',
          scale: 1,
          rotation: 0,
          opacity: 1,
          filter: 'blur(0px)',
        })

        // Depth peek Project 2 in upper-left distance (tilted & softly blurred)
        gsap.set(visual1, {
          xPercent: -50,
          yPercent: -50,
          x: '-48vw',
          y: '-10vh',
          scale: 0.38,
          rotation: -5,
          opacity: 0.42,
          filter: 'blur(2px)',
        })
        if (ring1) {
          gsap.set(ring1, { scale: 0.68, opacity: 0 })
        }

        // Project 3 far away in upper-right Z-depth
        gsap.set(visual2, {
          xPercent: -50,
          yPercent: -50,
          x: '64vw',
          y: '-18vh',
          scale: 0.24,
          rotation: 7,
          opacity: 0,
          filter: 'blur(5px)',
        })
        if (ring2) {
          gsap.set(ring2, { scale: 0.68, opacity: 0 })
        }

        gsap.set(textWrap0, { autoAlpha: 1 })
        gsap.set(textWrap1, { autoAlpha: 0 })
        gsap.set(textWrap2, { autoAlpha: 0 })
        gsap.set(textItems0, { y: 0, opacity: 1, filter: 'blur(0px)' })
        gsap.set(textItems1, { y: 30, opacity: 0, filter: 'blur(6px)' })
        gsap.set(textItems2, { y: 30, opacity: 0, filter: 'blur(6px)' })

        const TOTAL_TIMELINE_DURATION = 5.6

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=510%',
            pin: true,
            scrub: 1.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        // Synchronized 3D celestial drift on OrbitLines across full timeline (0 -> 5.6)
        if (orbitGroup) {
          gsap.set(orbitGroup, { scale: 1, rotation: -1.5, x: 20, y: -14 })
          tl.to(
            orbitGroup,
            {
              scale: 1.22,
              rotation: 3.5,
              x: -68,
              y: 44,
              ease: 'none',
              duration: TOTAL_TIMELINE_DURATION,
            },
            0,
          )
        }
        if (orbitForward.length > 0) {
          tl.to(
            orbitForward,
            {
              strokeDashoffset: -340,
              ease: 'none',
              duration: TOTAL_TIMELINE_DURATION,
            },
            0,
          )
        }
        if (orbitReverse.length > 0) {
          tl.to(
            orbitReverse,
            {
              strokeDashoffset: 275,
              ease: 'none',
              duration: TOTAL_TIMELINE_DURATION,
            },
            0,
          )
        }

        // --- Transition 1 (0.35 -> 1.85): Project 1 (Bali Sunaran) -> Project 2 (Ani's Collection) ---
        if (heading) {
          tl.to(
            heading,
            {
              y: -36,
              opacity: 0,
              filter: 'blur(4px)',
              duration: 0.65,
              ease: 'power2.inOut',
            },
            0.35,
          )
        }

        tl.to(
          textItems0,
          {
            y: -26,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.6,
            stagger: 0.05,
            ease: 'power2.inOut',
          },
          0.35,
        )
        tl.set(textWrap0, { autoAlpha: 0 }, 1.05)

        // Project 1 flies past the camera toward bottom-right (scale up + tilt + depth blur)
        tl.to(
          visual0,
          {
            scale: 1.8,
            x: '62vw',
            y: '22vh',
            rotation: 7,
            opacity: 0,
            filter: 'blur(10px)',
            duration: 1.15,
            ease: 'power2.inOut',
          },
          0.35,
        )

        // Project 2 glides forward from upper-left distance along a curved arc into sharp focus-left
        tl.to(
          visual1,
          {
            x: '-16vw',
            y: '0vh',
            scale: 1,
            rotation: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.25,
            ease: 'power2.inOut',
          },
          0.45,
        )
        if (ring1) {
          tl.to(
            ring1,
            { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.78,
          )
        }

        // Project 3 drifts forward into upper-right distance peek
        tl.to(
          visual2,
          {
            x: '48vw',
            y: '-10vh',
            scale: 0.38,
            rotation: 5,
            opacity: 0.42,
            filter: 'blur(2px)',
            duration: 0.95,
            ease: 'power2.out',
          },
          0.9,
        )

        // Project 2 text materializes smoothly on the right
        tl.set(textWrap1, { autoAlpha: 1 }, 1.15)
        tl.to(
          textItems1,
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
          },
          1.2,
        )

        // --- Transition 2 (2.30 -> 3.80): Project 2 (Ani's Collection) -> Project 3 (Sortify) ---
        tl.to(
          textItems1,
          {
            y: -26,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.6,
            stagger: 0.05,
            ease: 'power2.inOut',
          },
          2.3,
        )
        tl.set(textWrap1, { autoAlpha: 0 }, 3.0)

        // Project 2 flies past the camera toward bottom-left (exact reference motion!)
        tl.to(
          visual1,
          {
            scale: 1.8,
            x: '-62vw',
            y: '22vh',
            rotation: -7,
            opacity: 0,
            filter: 'blur(10px)',
            duration: 1.15,
            ease: 'power2.inOut',
          },
          2.3,
        )

        // Project 3 glides forward from upper-right distance into sharp focus-right
        tl.to(
          visual2,
          {
            x: '16vw',
            y: '0vh',
            scale: 1,
            rotation: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.25,
            ease: 'power2.inOut',
          },
          2.4,
        )
        if (ring2) {
          tl.to(
            ring2,
            { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
            2.72,
          )
        }

        // Project 3 text + Open All Works link materialize smoothly on the left
        tl.set(textWrap2, { autoAlpha: 1 }, 3.1)
        tl.to(
          textItems2,
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
          },
          3.15,
        )

        // Heavy final dwell on Project 3 (Sortify) before unpinning into CollaborateFooter
        tl.to({}, { duration: TOTAL_TIMELINE_DURATION - 3.8 }, 3.8)
      })

      // B. Mobile & Tablet (< 1024px): Vertical Editorial Reveals (no pinning)
      mm.add('(max-width: 1023px)', () => {
        const mobileCards = gsap.utils.toArray<HTMLElement>(
          '[data-mobile-project-card]',
          section,
        )

        mobileCards.forEach((card) => {
          gsap.from(card, {
            y: 36,
            scale: 0.96,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          })
        })
      })
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  // Reduced-motion fallback: accessible static vertical editorial showcase
  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="projects"
        className="relative w-full overflow-x-clip bg-[#FAFAFA] px-6 py-24 text-[#0A0A0A] sm:px-10 md:px-[7vw] md:py-28"
      >
        <OrbitLines />
        <div className="relative z-10">
          <h2 className="text-center font-serif text-5xl font-normal leading-none tracking-[-0.02em] text-[#0A0A0A] md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
            {FEATURE_PROJECTS_HEADING}
          </h2>

          <div className="mt-16 space-y-24">
            {FEATURE_PROJECTS.map((project, index) => {
              const isLeftVisual = project.align === 'left'
              const isLast = index === FEATURE_PROJECTS.length - 1

              return (
                <article
                  key={project.id}
                  className={`flex flex-col items-center gap-10 md:flex-row md:justify-between md:gap-16 ${
                    isLeftVisual ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <ProjectCircleCard
                    project={project}
                    sizeClassName="h-[min(82vw,340px)] w-[min(82vw,340px)] md:h-[min(44vw,520px)] md:w-[min(44vw,520px)]"
                  />
                  <div className="w-full max-w-sm">
                    <ProjectInfoBlock
                      project={project}
                      showOpenAllWorks={isLast}
                    />
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-x-clip bg-[#FAFAFA] text-[#0A0A0A]"
    >
      {/* Subtle editorial breathing space between AboutPanel and FeatureProjects */}
      <div aria-hidden="true" className="hidden h-[16vh] w-full lg:block" />

      {/* Desktop Pinned Spatial Depth Stage (>= 1024px) */}
      <div
        ref={desktopStageRef}
        className="relative hidden h-screen w-full overflow-hidden lg:block"
      >
        <OrbitLines />

        {/* Top-Center Editorial Section Heading */}
        <h2
          data-fp-heading
          className="pointer-events-none absolute inset-x-0 top-[4vh] z-30 text-center font-serif text-5xl font-normal leading-none tracking-[-0.02em] text-[#0A0A0A] lg:text-[4.25rem] xl:text-[4.75rem]"
        >
          {FEATURE_PROJECTS_HEADING}
        </h2>

        {/* Spatial Project Circle + Card Layers */}
        {FEATURE_PROJECTS.map((project, index) => (
          <div
            key={project.id}
            data-project-visual={index}
            className="absolute top-[57%] left-1/2 z-20 will-change-transform"
          >
            <ProjectCircleCard project={project} />
          </div>
        ))}

        {/* Project Text Overlay Blocks */}
        {FEATURE_PROJECTS.map((project, index) => {
          const isTextLeft = project.align === 'right'
          const isSortify = index === FEATURE_PROJECTS.length - 1

          return (
            <div
              key={`${project.id}-info`}
              data-project-text-wrap={index}
              className={`absolute top-[57%] z-30 -translate-y-1/2 ${
                isTextLeft
                  ? 'left-[9vw] w-[30vw] max-w-[380px] xl:left-[11vw] xl:w-[28vw]'
                  : 'left-[62vw] w-[30vw] max-w-[380px] xl:w-[28vw]'
              }`}
            >
              <ProjectInfoBlock
                project={project}
                showOpenAllWorks={isSortify}
                animatedItems
              />
            </div>
          )
        })}
      </div>

      {/* Mobile & Tablet Vertical Editorial Stack (< 1024px) */}
      <div className="relative block w-full overflow-x-clip px-5 py-20 sm:px-8 sm:py-24 md:px-14 md:py-28 lg:hidden">
        <OrbitLines />

        <div className="relative z-10 mx-auto max-w-4xl">
          <h2 className="text-center font-serif text-[clamp(2.35rem,9vw,3.75rem)] font-normal leading-none tracking-[-0.02em] text-[#0A0A0A]">
            {FEATURE_PROJECTS_HEADING}
          </h2>

          <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-24 md:mt-20 md:space-y-28">
            {FEATURE_PROJECTS.map((project, index) => {
              const isVisualRight = project.align === 'right'

              return (
                <article
                  key={project.id}
                  data-mobile-project-card
                  className={`flex flex-col items-center gap-7 sm:gap-9 md:items-center md:justify-between md:gap-12 ${
                    isVisualRight ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
                >
                  <ProjectCircleCard
                    project={project}
                    sizeClassName="h-[min(84vw,330px)] w-[min(84vw,330px)] sm:h-[min(66vw,380px)] sm:w-[min(66vw,380px)] md:h-[min(45vw,400px)] md:w-[min(45vw,400px)]"
                  />
                  <div className="w-full max-w-[330px] sm:max-w-[380px] md:max-w-[300px]">
                    <p className="mb-2 font-mono text-[11px] tracking-[0.16em] text-[#8A8A8A]">
                      0{index + 1} / 0{FEATURE_PROJECTS.length}
                    </p>
                    <ProjectInfoBlock project={project} />
                  </div>
                </article>
              )
            })}
          </div>

          <OpenAllWorksLink className="mt-16 flex justify-center sm:mt-20" />
        </div>
      </div>
    </section>
  )
}
