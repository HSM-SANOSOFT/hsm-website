import type { Section, LegacyNode } from './page'
export interface Doctor { path: string; name: string; specialties: string[]; portrait: string; details: Array<{ label: string; value: string }>; sections: Section[]; images?: Array<{ src: string; alt: string }>; links: Array<{ href: string; text: string }>; legacy?: LegacyNode; styles?: string[] }
export interface Specialty { slug: string; name: string; count: number }
