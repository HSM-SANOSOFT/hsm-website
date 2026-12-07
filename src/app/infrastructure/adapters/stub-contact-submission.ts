import type { ContactSubmissionPort } from '../../application/ports'

export class StubContactSubmission implements ContactSubmissionPort {
  async submit(): Promise<{ status: 'unavailable' }> {
    return { status: 'unavailable' }
  }
}
