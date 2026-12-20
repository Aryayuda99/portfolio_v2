export interface SocialLink {
  label: string
  href: string
  external?: boolean
}

export const CONTACT_CONFIG = {
  email: 'your.email@example.com', // Placeholder — ganti dengan email asli nanti
  emailSubject: "Let's Collaborate — Portfolio Inquiry",
  copyright: 'Copyright © 2026 Arya Yuda | All Rights Reserved',
} as const

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'Github',
    href: 'https://github.com/username-placeholder',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/username-placeholder',
    external: true,
  },
  {
    label: 'Email',
    href: `mailto:${CONTACT_CONFIG.email}`,
    external: false,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/username-placeholder',
    external: true,
  },
] as const
