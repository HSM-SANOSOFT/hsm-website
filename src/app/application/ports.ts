import type { Page } from '../domain/page'
import type { Doctor, Specialty } from '../domain/doctor'
import type { ContactRequest } from '../domain/contact-request'

export interface ContentRepositoryPort {
  getPage(path: string): Promise<Page | null>
  getDoctor(path: string): Promise<Doctor | null>
  listDoctors(): Promise<Doctor[]>
  listSpecialties(): Promise<Specialty[]>
}

export interface ContactSubmissionPort { submit(request: ContactRequest): Promise<{ status: 'unavailable' }> }
