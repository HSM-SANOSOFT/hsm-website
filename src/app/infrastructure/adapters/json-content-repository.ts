import type { ContentRepositoryPort } from '../../application/ports'
import type { Page } from '../../domain/page'
import type { Doctor, Specialty } from '../../domain/doctor'
import { pages as pageRecords, doctors as doctorRecords, specialties as specialtyRecords } from './content-manifest'

const pages: Page[] = pageRecords as Page[]
const doctors: Doctor[] = doctorRecords as Doctor[]
const specialties: Specialty[] = specialtyRecords

export class JsonContentRepository implements ContentRepositoryPort {
  async getPage(path: string): Promise<Page | null> {
    const page = pages.find(item => item.path === path)
    return page ?? null
  }

  async getDoctor(path: string): Promise<Doctor | null> {
    const doctor = doctors.find(item => item.path === path)
    return doctor ?? null
  }

  async listDoctors(): Promise<Doctor[]> { return doctors }
  async listSpecialties(): Promise<Specialty[]> { return specialties }
}
