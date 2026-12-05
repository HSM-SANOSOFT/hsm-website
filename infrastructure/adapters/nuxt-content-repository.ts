import type { ContentRepositoryPort } from '../../application/ports'
import type { Page } from '../../domain/page'
import type { Doctor, Specialty } from '../../domain/doctor'
import { serverQueryContent } from '#content/server'
import type { H3Event } from 'h3'
import legacyStyles from '../../content/legacy-styles.json'

// A single framework boundary: content JSON is read through Nuxt Content, never in the domain.
export class NuxtContentRepository implements ContentRepositoryPort {
  constructor(private readonly event: H3Event) {}

  async getPage(path: string): Promise<Page | null> {
    const pages = await serverQueryContent(this.event, '/pages').find() as unknown as Page[]
    const page = pages.find(item => item.path === path)
    if (!page) return null
    const slug = path === '/' ? 'inicio' : path.split('/').filter(Boolean).at(-1)!
    return { ...page, styles: (legacyStyles as Record<string, string[]>)[slug] ?? [] }
  }

  async getDoctor(path: string): Promise<Doctor | null> {
    const doctors = await this.listDoctors()
    const doctor = doctors.find(item => item.path === path)
    if (!doctor) return null
    const slug = path.split('/').filter(Boolean).at(-1)!
    return { ...doctor, styles: (legacyStyles as Record<string, string[]>)[slug] ?? [] }
  }

  async listDoctors(): Promise<Doctor[]> {
    const doctors = await serverQueryContent(this.event, '/doctors').find() as unknown as Doctor[]
    const archive = await serverQueryContent(this.event, '/pages/encuentra-a-un-medico').findOne() as unknown as { layout?: Array<{ children?: unknown[] }> } | null
    const archiveWidget = JSON.stringify(archive?.layout ?? [])
    const paths = [...archiveWidget.matchAll(/\/encuentra-a-un-medico\/medicos\/[^"\\]+\//g)].map(match => match[0])
    const ranking = new Map(paths.map((path, index) => [path, index]))
    return doctors.sort((a, b) => (ranking.get(a.path) ?? 9999) - (ranking.get(b.path) ?? 9999))
  }

  async listSpecialties(): Promise<Specialty[]> {
    const record = await serverQueryContent(this.event, '/specialties').findOne() as unknown as { body: Specialty[] } | Specialty[]
    return Array.isArray(record) ? record : record.body
  }
}
