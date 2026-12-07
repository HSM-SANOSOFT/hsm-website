import type { Provider } from '@angular/core'
import { CONTENT_REPOSITORY, CONTACT_SUBMISSION } from './tokens'
import { JsonContentRepository } from './adapters/json-content-repository'
import { StubContactSubmission } from './adapters/stub-contact-submission'

export const infrastructureProviders: Provider[] = [
  { provide: CONTENT_REPOSITORY, useClass: JsonContentRepository },
  { provide: CONTACT_SUBMISSION, useClass: StubContactSubmission },
]
