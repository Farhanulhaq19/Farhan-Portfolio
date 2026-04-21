export interface StatItem {
  id: number
  value: string
  label: string
  icon?: string
}

export interface ServiceItem {
  id: number
  title: string
  description: string
  icon: string
}

export interface ProjectItem {
  id: number
  title: string
  description: string
  image: string
  category: string
  link?: string
  technologies: string[]
}

export interface EducationItem {
  id: number
  degree: string
  institution: string
  year: string
  description: string
}

export interface HobbyItem {
  id: number
  name: string
  description: string
  icon: string
}

export interface BlogPost {
  id: number
  title: string
  excerpt: string
  date: string
  readTime: string
  image: string
  slug: string
}

export interface NavItem {
  name: string
  href: string
}
