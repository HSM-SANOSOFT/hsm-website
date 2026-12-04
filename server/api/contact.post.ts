import { SubmitContactRequest } from '../../application/submit-contact-request'
import { StubContactSubmission } from '../../infrastructure/adapters/stub-contact-submission'

export default defineEventHandler(async (event) => {
  setHeader(event, 'cache-control', 'no-store')
  const result = await new SubmitContactRequest(new StubContactSubmission()).execute(await readBody(event))
  setResponseStatus(event, result.status === 'invalid' ? 400 : 503)
  return result
})
