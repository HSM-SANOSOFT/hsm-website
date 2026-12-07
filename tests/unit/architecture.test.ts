import { describe, expect, it } from 'vitest'
import { normalizePath } from '../../src/app/domain/page'
import { validateContactRequest } from '../../src/app/domain/contact-request'
import { SubmitContactRequest } from '../../src/app/application/submit-contact-request'
import { StubContactSubmission } from '../../src/app/infrastructure/adapters/stub-contact-submission'

describe('public routes', () => {
  it('normalizes slashes without changing nested URL segments', () => {
    expect(normalizePath('//nosotros//mision-vision-valores')).toBe('/nosotros/mision-vision-valores/')
    expect(normalizePath('/')).toBe('/')
  })
})

const valid = { identityDocument: '0900000000', firstName: 'Ana', lastName: 'Prueba', phone: '0999999999', city: 'Guayaquil', email: 'ana@example.test', address: 'Calle 1', services: ['Consulta'], comment: 'Información', consent: true }

describe('contact boundary', () => {
  it('rejects malformed requests and consent without reflecting personal data', () => {
    const result = validateContactRequest({ ...valid, email: 'private', consent: false })
    expect(result.ok).toBe(false)
    expect(JSON.stringify(result)).not.toContain('0900000000')
    expect(JSON.stringify(result)).not.toContain('private')
  })

  it('reaches the stub and returns unavailable without any persistence or logs', async () => {
    const logged: unknown[] = []
    const original = console.log
    console.log = (...args: unknown[]) => { logged.push(args) }
    try {
      const result = await new SubmitContactRequest(new StubContactSubmission()).execute(valid)
      expect(result).toEqual({ status: 'unavailable' })
      expect(logged).toEqual([])
    } finally {
      console.log = original
    }
  })
})
