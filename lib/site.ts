import generatedProjects from './projects.generated.json'

export const site = {
  firstName: 'Batuhan',
  lastName: 'Kucukaydin',
  fullName: 'Batuhan Kucukaydin',
  role: 'Software Engineer',
  statement: 'I build intelligent digital products.',
  description:
    'AI, mobile and software systems — designed with an engineering mindset.',
  keywords: ['AI & ML', 'Product Engineering', 'iOS', 'Automation'],
  interests: ['Cinema', 'Formula 1', 'Ferrari', 'Rhythm Guitar', 'Metal'],
  email: 'batuhankucukaydin@icloud.com',
  github: 'https://github.com/batukucukaydin',
  githubHandle: 'batukucukaydin',
  linkedin: 'https://www.linkedin.com/in/batuhankucukaydin',
  timezone: 'Europe/Istanbul',
  timezoneLabel: 'TRT',
  version: 'Portfolio_26',
} as const

export const sections = [
  { id: 'top', label: 'Index' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export type ProjectVisual = 'race' | 'localdeck' | 'relay'
export type ProjectLayout = 'stacked' | 'media-right' | 'media-left'

export type Project = {
  id: string
  repo: string
  index: string
  kicker: string
  titleLines: string[]
  summary: string
  stack: string[]
  caption: string
  href: string
  visual: ProjectVisual
  layout: ProjectLayout
  aspect: string
  private: boolean
  stars: number
  updatedAt: string
}

export const projects = generatedProjects.projects as unknown as Project[]
