import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CollaborateFooter } from '../components/CollaborateFooter'
import { ImageLightbox } from '../components/ImageLightbox'
import {
  getProjectDetailBySlug,
  type ProjectGalleryItem,
} from '../data/projectDetails'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'

interface ShowcaseImageCardProps {
  item: ProjectGalleryItem
  onClick: () => void
  onImageLoad?: () => void
  isHero?: boolean
}

function ShowcaseImageCard({
  item,
  onClick,
  onImageLoad,
  isHero = false,
}: ShowcaseImageCardProps) {
  const [imgError, setImgError] = useState(false)

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Zoom ${item.alt}`}
      className={`group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl border border-black/5 bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] sm:rounded-2xl ${
        isHero
          ? 'shadow-[0_12px_40px_rgba(0,0,0,0.06)]'
          : 'shadow-[0_8px_30px_rgba(0,0,0,0.05)]'
      }`}
    >
      {imgError ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#E5E5E5] px-6 text-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <span className="font-mono text-xs tracking-wider text-[#525252] uppercase">
            {item.caption ?? item.alt}
          </span>
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.alt}
          loading={isHero ? 'eager' : 'lazy'}
          onLoad={onImageLoad}
          onError={() => setImgError(true)}
          className="h-full w-full bg-white object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      )}
    </button>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const pageRef = useRef<HTMLDivElement | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const project = getProjectDetailBySlug(slug)

  const allImages = useMemo(
    () => (project ? [project.heroImage, ...project.gallery] : []),
    [project],
  )

  const handleBack = () => {
    const historyIdx = (window.history.state as { idx?: number } | null)?.idx
    if (typeof historyIdx === 'number' && historyIdx > 0) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  useGSAP(
    () => {
      const container = pageRef.current
      if (!container || !project) return

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (!prefersReducedMotion) {
        // 1. Page Entrance: Back button + Hero Showcase scale-down reveal
        const entranceTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
        })

        entranceTl
          .from('[data-detail-back]', {
            opacity: 0,
            y: 16,
            duration: 0.55,
            clearProps: 'transform,opacity',
          })
          .from(
            '[data-detail-hero]',
            {
              opacity: 0,
              y: 24,
              scale: 1.03,
              duration: 0.8,
              clearProps: 'transform,opacity',
            },
            '-=0.35',
          )
          .from(
            '[data-detail-stagger]',
            {
              opacity: 0,
              y: 24,
              duration: 0.75,
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
            '-=0.45',
          )

        // 2. Gallery 2-Column Scroll Reveal
        const galleryCards = gsap.utils.toArray<HTMLElement>(
          '[data-detail-gallery-card]',
          container,
        )

        if (galleryCards.length > 0) {
          gsap.from(galleryCards, {
            y: 36,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '[data-detail-gallery]',
              start: 'top 85%',
              once: true,
            },
          })
        }
      }

      // Refresh ScrollTrigger so #collaborate-section & adaptive Navbar stay accurate
      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })

      return () => {
        cancelAnimationFrame(rafId)
      }
    },
    { scope: pageRef, dependencies: [slug] },
  )

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-6 text-center text-[#0A0A0A]">
        <p className="font-serif text-3xl font-medium md:text-4xl">
          Project not found.
        </p>
        <Link
          to="/"
          className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#0A0A0A] px-6 py-2.5 font-mono text-xs tracking-wider text-[#0A0A0A] uppercase transition-colors duration-300 ease-out hover:bg-[#0A0A0A] hover:text-[#FAFAFA]"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
          />
          <span>Back to Home</span>
        </Link>
      </main>
    )
  }

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== '#')

  return (
    <div ref={pageRef} className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <main className="mx-auto w-full px-5 pt-24 pb-20 sm:px-8 sm:pt-28 sm:pb-24 md:px-14 lg:px-[7vw] lg:pt-32 lg:pb-32">
        {/* Minimalist Back Button */}
        <div data-detail-back className="mb-5 sm:mb-6">
          <button
            type="button"
            onClick={handleBack}
            className="group inline-flex min-h-10 cursor-pointer items-center gap-2 font-mono text-xs tracking-wider text-[#525252] uppercase transition-colors duration-200 hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-x-1"
            />
            <span>Back</span>
          </button>
        </div>

        {/* Hero Showcase Image */}
        <div data-detail-hero className="will-change-transform">
          <ShowcaseImageCard
            item={project.heroImage}
            isHero
            onClick={() => setLightboxIndex(0)}
            onImageLoad={() => ScrollTrigger.refresh()}
          />
        </div>

        {/* Project Title & Live Project Pill Button */}
        <div className="mt-8 sm:mt-10 md:mt-14">
          <h1
            data-detail-stagger
            className="font-serif text-[clamp(2rem,8.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0A0A0A]"
          >
            {project.title}
          </h1>

          <div data-detail-stagger className="mt-5">
            {hasLiveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#0A0A0A] px-6 py-2.5 font-mono text-xs tracking-wider text-[#0A0A0A] uppercase transition-colors duration-300 ease-out hover:bg-[#0A0A0A] hover:text-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
              >
                <span>Live Project</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ) : (
              <a
                href="#live-project"
                onClick={(event) => event.preventDefault()}
                aria-disabled="true"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#0A0A0A] px-6 py-2.5 font-mono text-xs tracking-wider text-[#0A0A0A] uppercase transition-colors duration-300 ease-out hover:bg-[#0A0A0A] hover:text-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
              >
                <span>Live Project</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        </div>

        {/* Description & Responsive Metadata (Full JetBrains Mono) */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 sm:mt-10 sm:gap-10 md:mt-12 lg:grid-cols-12 lg:gap-8">
          <p
            data-detail-stagger
            className="font-mono text-xs leading-relaxed text-[#262626] sm:text-[13px] lg:col-span-6"
          >
            {project.description}
          </p>

          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:col-span-6">
            <div data-detail-stagger>
              <p className="mb-2 font-mono text-[11px] tracking-wider text-[#8A8A8A] uppercase">
                Year
              </p>
              <p className="font-mono text-xs font-medium text-[#0A0A0A] md:text-[13px]">
                {project.year}
              </p>
            </div>

            <div data-detail-stagger>
              <p className="mb-2 font-mono text-[11px] tracking-wider text-[#8A8A8A] uppercase">
                Role
              </p>
              <p className="font-mono text-xs leading-snug text-[#0A0A0A] md:text-[13px]">
                {project.role}
              </p>
            </div>

            <div data-detail-stagger className="col-span-2 sm:col-span-1">
              <p className="mb-2 font-mono text-[11px] tracking-wider text-[#8A8A8A] uppercase">
                Tech &amp; Tools
              </p>
              <div className="flex flex-row flex-wrap items-start gap-1.5 sm:flex-col">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#E5E5E5] px-2.5 py-1 font-mono text-[11px] text-[#1A1A1A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Screenshot Gallery */}
        <section
          data-detail-gallery
          aria-label={`${project.title} screenshots`}
          className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 md:mt-24 md:grid-cols-2 md:gap-8"
        >
          {project.gallery.map((item, index) => (
            <div
              key={`${project.slug}-gallery-${index}`}
              data-detail-gallery-card
              className="will-change-transform"
            >
              <ShowcaseImageCard
                item={item}
                onClick={() => setLightboxIndex(index + 1)}
                onImageLoad={() => ScrollTrigger.refresh()}
              />
            </div>
          ))}
        </section>
      </main>

      {/* Seamless transition straight into dark CollaborateFooter */}
      <CollaborateFooter />

      {/* Interactive Image Lightbox Modal */}
      <ImageLightbox
        images={allImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  )
}
