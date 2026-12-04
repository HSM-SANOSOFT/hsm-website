import type { Section } from './page'
export interface Doctor { path: string; name: string; specialties: string[]; portrait: string; details: Array<{ label: string; value: string }>; sections: Section[] }
export interface Specialty { slug: string; name: string; count: number }
