export interface StatItem {
  id: string
  value: number
  suffix: string
  label: string
}

export const HERO_DATA = {
  availability: 'AVAILABLE FOR FREELANCE',
  greeting: "Hi I'm",
  name: 'Arya Yuda',
  rolePrimary: 'Student &',
  roleSecondary: 'Web Developer',
  quote: '"Building clean web interfaces and functional systems."',
} as const

export const WHAT_I_DO = {
  label: 'WHAT I DO',
  items: [
    '/System Analyst',
    '/Web Design (UI/UX)',
    '/Web Development',
  ] as const,
} as const

export const ABOUT_ME = {
  label: 'ABOUT ME',
  description:
    'I am a curious person who loves trying new things, especially in the world of technology and creativity.',
} as const

export const STATS: readonly StatItem[] = [
  {
    id: 'experience',
    value: 2,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    id: 'projects',
    value: 5,
    suffix: '+',
    label: 'Projects',
  },
  {
    id: 'clients',
    value: 5,
    suffix: '+',
    label: 'Clients',
  },
] as const
