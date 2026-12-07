import { validateContactRequest } from '../domain/contact-request'
import type { ContactSubmissionPort } from './ports'

export class SubmitContactRequest {
  constructor(private readonly submission: ContactSubmissionPort) {}

  async execute(input: unknown): Promise<{ status: 'unavailable' } | { status: 'invalid'; errors: string[] }> {
    const result = validateContactRequest(input)
    if (!result.ok) return { status: 'invalid', errors: result.errors }
    return this.submission.submit(result.value)
  }
}
