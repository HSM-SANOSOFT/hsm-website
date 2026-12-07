import { normalizePath } from '../domain/page'
import type { ContentRepositoryPort } from './ports'

export class GetPublicContent {
  constructor(private readonly content: ContentRepositoryPort) {}

  async execute(path: string) {
    const normalized = normalizePath(path)
    const doctor = await this.content.getDoctor(normalized)
    if (doctor) return { doctor, page: null }
    const page = await this.content.getPage(normalized)
    return { doctor: null, page }
  }
}
