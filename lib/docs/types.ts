export interface DocMetadata {
  title: string
  slug: string
  order: number
  category: string
  description?: string
}

export interface DocFile {
  metadata: DocMetadata
  content: string
}

export interface DocNavItem {
  title: string
  slug: string
  href: string
  description?: string
}

export interface Heading {
  id: string
  text: string
  level: number
}
