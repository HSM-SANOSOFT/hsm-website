import type { ContentRepositoryPort } from '../../application/ports'
import type { Page } from '../../domain/page'
import type { Doctor, Specialty } from '../../domain/doctor'

// A single framework boundary: content JSON is read through Nuxt Content, never in the domain.
export class NuxtContentRepository implements ContentRepositoryPort {
  async getPage(path: string): Promise<Page | null> {
    const pages = await queryContent('/pages').find() as unknown as Page[]
    return pages.find(item => item.path === path) ?? null
  }

  async getDoctor(path: string): Promise<Doctor | null> {
    const doctors = await this.listDoctors()
    return doctors.find(item => item.path === path) ?? null
  }

  async listDoctors(): Promise<Doctor[]> {
    return await queryContent('/doctors').find() as unknown as Doctor[]
  }

  async listSpecialties(): Promise<Specialty[]> {
    return await queryContent('/specialties').find() as unknown as Specialty[]
  }
}
