export type ProjectAlign = 'right' | 'left'

export interface ProjectItem {
  id: string
  title: string
  year: string
  image: string
  align: ProjectAlign
}

export const FEATURE_PROJECTS_HEADING = 'Feature Projects'

export const FEATURE_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'bali-sunaran',
    title: 'Bali Sunaran',
    year: '2026',
    image: '/bali sunaran.png',
    align: 'right',
  },
  {
    id: 'anis-collection',
    title: 'Ani’s Collection',
    year: '2025',
    image: "/ani's collection.png",
    align: 'left',
  },
  {
    id: 'sortify',
    title: 'Sortify',
    year: '2026',
    image: '/sortify.png',
    align: 'right',
  },
] as const
