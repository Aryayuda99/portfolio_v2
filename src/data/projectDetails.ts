export interface ProjectGalleryItem {
  src: string
  alt: string
  caption?: string
}

export interface ProjectDetail {
  slug: string
  title: string
  year: string
  role: string
  techStack: string[]
  description: string
  liveUrl?: string
  heroImage: ProjectGalleryItem
  gallery: ProjectGalleryItem[]
}

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  'bali-sunaran': {
    slug: 'bali-sunaran',
    title: 'Bali Sunaran',
    year: '2025',
    role: 'Frontend Developer',
    techStack: ['React', 'Tailwind', 'JavaScript'],
    description:
      "An informative and responsive company profile website for Bali Sunaran's waste-pumping service, designed to help prospective customers easily explore services, check operational coverage areas, and expand the business's digital marketing reach.",
    liveUrl: 'https://balisunaran.com',
    heroImage: {
      src: '/bali sunaran.png',
      alt: 'Bali Sunaran Hero Preview',
      caption: 'Hero & Company Overview',
    },
    gallery: [
      {
        src: '/bali sunaran 1.png',
        alt: 'Bali Sunaran Services Section',
        caption: 'Services Section',
      },
      {
        src: '/bali sunaran 2.png',
        alt: 'Bali Sunaran Coverage Area Section',
        caption: 'Coverage Area Section',
      },
      {
        src: '/bali sunaran 3.png',
        alt: 'Bali Sunaran Contact Section',
        caption: 'Contact Section',
      },
    ],
  },
  'anis-collection': {
    slug: 'anis-collection',
    title: 'Ani’s Collection',
    year: '2025',
    role: 'UI/UX & Frontend Developer',
    techStack: ['React', 'Tailwind', 'TypeScript'],
    description:
      'A curated digital storefront and brand showcase for authentic Balinese handicrafts, crafted with warm editorial typography, bilingual language switching, and direct WhatsApp consultation flows to connect artisans with global buyers.',
    liveUrl: '#',
    heroImage: {
      src: "/ani's collection.png",
      alt: "Ani's Collection Hero Preview",
      caption: 'Hero & Brand Story',
    },
    gallery: [
      {
        src: '/images/projects/anis-collection/gallery-1.webp',
        alt: "Ani's Collection Product Catalog",
        caption: 'Gallery 01 — Product Catalog',
      },
      {
        src: '/images/projects/anis-collection/gallery-2.webp',
        alt: "Ani's Collection Craftsmanship Detail",
        caption: 'Gallery 02 — Craftsmanship Detail',
      },
      {
        src: '/images/projects/anis-collection/gallery-3.webp',
        alt: "Ani's Collection Contact & Inquiry",
        caption: 'Gallery 03 — Contact & Inquiry',
      },
    ],
  },
  sortify: {
    slug: 'sortify',
    title: 'Sortify',
    year: '2026',
    role: 'Fullstack & UI Developer',
    techStack: ['React', 'TypeScript', 'FastAPI', 'Tailwind'],
    description:
      'A smart waste-classification web application powered by machine learning that helps users identify recyclable materials in seconds from uploaded photos, complete with classification confidence scores, sorting guidance, and scan history tracking.',
    liveUrl: '#',
    heroImage: {
      src: '/sortify.png',
      alt: 'Sortify Hero Preview',
      caption: 'Hero & AI Waste Classification',
    },
    gallery: [
      {
        src: '/images/projects/sortify/gallery-1.webp',
        alt: 'Sortify Upload & Detection View',
        caption: 'Gallery 01 — Upload & Detection',
      },
      {
        src: '/images/projects/sortify/gallery-2.webp',
        alt: 'Sortify Classification Result',
        caption: 'Gallery 02 — Classification Result',
      },
      {
        src: '/images/projects/sortify/gallery-3.webp',
        alt: 'Sortify Scan History Dashboard',
        caption: 'Gallery 03 — Scan History',
      },
    ],
  },
}

export function getProjectDetailBySlug(
  slug: string | undefined,
): ProjectDetail | undefined {
  if (!slug) return undefined
  return PROJECT_DETAILS[slug]
}
