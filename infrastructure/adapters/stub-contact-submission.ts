import type { ContactRequest } from '../../domain/contact-request'
import type { ContactSubmissionPort } from '../../application/ports'

export class StubContactSubmission implements ContactSubmissionPort {
  async submit(_request: ContactRequest): Promise<{ status: 'unavailable' }> {
    return { status: 'unavailable' }
  }
}
