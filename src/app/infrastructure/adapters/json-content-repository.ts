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

  async listDoctors(): Promise<Doctor[]> {
    const archive = pages.find(page => page.path === '/encuentra-a-un-medico/')
    const paths = archive?.layout?.flatMap(function collect(block): string[] {
      return [...(block.type === 'shopengine-archive-products' ? block.links?.map(link => link.href) ?? [] : []), ...(block.children ?? []).flatMap(collect)]
    }) ?? []
    const ranking = new Map(paths.map((path, index) => [path, index]))
    return [...doctors].sort((a, b) => (ranking.get(a.path) ?? 9999) - (ranking.get(b.path) ?? 9999))
  }
  async listSpecialties(): Promise<Specialty[]> { return specialties }
}
