import type { ContentRepositoryPort } from '../../application/ports'
import type { Page } from '../../domain/page'
import type { Doctor, Specialty } from '../../domain/doctor'
import { serverQueryContent } from '#content/server'
import type { H3Event } from 'h3'

// A single framework boundary: content JSON is read through Nuxt Content, never in the domain.
export class NuxtContentRepository implements ContentRepositoryPort {
  constructor(private readonly event: H3Event) {}

  async getPage(path: string): Promise<Page | null> {
    const pages = await serverQueryContent(this.event, '/pages').find() as unknown as Page[]
    return pages.find(item => item.path === path) ?? null
  }

  async getDoctor(path: string): Promise<Doctor | null> {
    const doctors = await this.listDoctors()
    return doctors.find(item => item.path === path) ?? null
  }

  async listDoctors(): Promise<Doctor[]> {
    return await serverQueryContent(this.event, '/doctors').find() as unknown as Doctor[]
  }

  async listSpecialties(): Promise<Specialty[]> {
    const record = await serverQueryContent(this.event, '/specialties').findOne() as unknown as { body: Specialty[] } | Specialty[]
    return Array.isArray(record) ? record : record.body
  }
}
