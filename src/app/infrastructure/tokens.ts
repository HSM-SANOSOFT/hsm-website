import { InjectionToken } from '@angular/core'
import type { ContentRepositoryPort, ContactSubmissionPort } from '../application/ports'

export const CONTENT_REPOSITORY = new InjectionToken<ContentRepositoryPort>('content.repository')
export const CONTACT_SUBMISSION = new InjectionToken<ContactSubmissionPort>('contact.submission')
