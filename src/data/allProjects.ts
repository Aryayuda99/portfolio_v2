export interface WorkItem {
  id: string
  indexLabel: string
  title: string
  tags: string[]
  image?: string
  year?: string
  link?: string
}

export const ALL_WORKS: readonly WorkItem[] = [
  {
    id: 'project-01',
    indexLabel: '01',
    title: 'Project 01',
    tags: ['Web Dev', 'UI/UX'],
    image: '',
    year: '2026',
    link: '#',
  },
  {
    id: 'project-02',
    indexLabel: '02',
    title: 'Project 02',
    tags: ['System Analyst', 'Web Dev'],
    image: '',
    year: '2026',
    link: '#',
  },
  {
    id: 'project-03',
    indexLabel: '03',
    title: 'Project 03',
    tags: ['UI/UX', 'Branding'],
    image: '',
    year: '2025',
    link: '#',
  },
  {
    id: 'project-04',
    indexLabel: '04',
    title: 'Project 04',
    tags: ['Fullstack', 'AI'],
    image: '',
    year: '2026',
    link: '#',
  },
  {
    id: 'project-05',
    indexLabel: '05',
    title: 'Project 05',
    tags: ['Web Dev', 'Dashboard'],
    image: '',
    year: '2025',
    link: '#',
  },
  {
    id: 'project-06',
    indexLabel: '06',
    title: 'Project 06',
    tags: ['UI/UX', 'System Design'],
    image: '',
    year: '2026',
    link: '#',
  },
] as const
