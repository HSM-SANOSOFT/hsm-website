import { describe, expect, it } from 'vitest'
import { GetPublicContent } from './get-public-content'
import { JsonContentRepository } from '../infrastructure/adapters/json-content-repository'

describe('public lookup', () => {
  it('normalizes a nested doctor URL and returns its doctor', async () => {
    const content = await new GetPublicContent(new JsonContentRepository()).execute('encuentra-a-un-medico/medicos/neurocirugia/dr-bano-jimenez-guillermo-david')
    expect(content.doctor?.name).toBe('DR. BAÑO GUILLERMO')
    expect(content.page).toBeNull()
  })
})
