export interface Skill {
  title: string
  description: string
  icon: string
}

export interface JourneyPhase {
  period: string
  title: string
  description: string
  principles?: string[]
}

export interface Experience {
  company: string
  title: string
  period: string
  location?: string
  description: string
  achievements: string[]
  technologies: string[]
}

export interface Project {
  title: string
  description: string
  technologies: string[]
  link: string
  image?: string
}
