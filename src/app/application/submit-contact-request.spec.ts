import { describe, expect, it } from 'vitest'
import { SubmitContactRequest } from './submit-contact-request'
import { StubContactSubmission } from '../infrastructure/adapters/stub-contact-submission'

describe('contact submission', () => {
  it('never stores or forwards a valid request', async () => {
    const request = { identityDocument: '123', firstName: 'A', lastName: 'B', phone: '123', city: 'G', email: 'a@b.ec', address: 'X', services: [], comment: 'Hi', consent: true }
    expect(await new SubmitContactRequest(new StubContactSubmission()).execute(request)).toEqual({ status: 'unavailable' })
  })
})
