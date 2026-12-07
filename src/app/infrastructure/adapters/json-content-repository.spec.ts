import { describe, expect, it } from 'vitest'
import { JsonContentRepository } from './json-content-repository'

describe('local content repository', () => {
  const repository = new JsonContentRepository()

  it('finds the root page without returning legacy rendering data', async () => {
    const page = await repository.getPage('/')
    expect(page?.title).toBe('Inicio - Hospital Santamaria')
    expect(page).not.toHaveProperty('legacy')
    expect(page).not.toHaveProperty('styles')
  })

  it('finds a nested doctor without inventing a missing description', async () => {
    const doctor = await repository.getDoctor('/encuentra-a-un-medico/medicos/neurocirugia/dr-bano-jimenez-guillermo-david/')
    expect(doctor?.name).toBe('DR. BAÑO GUILLERMO')
    expect(doctor?.portrait).toBe('/media/2024/08/Staff-Medico.webp')
    expect(doctor?.details.find(detail => detail.label === 'Post Grado')).toBeUndefined()
  })

  it('returns null rather than another page for an unknown path', async () => {
    expect(await repository.getPage('/not-a-real-page/')).toBeNull()
  })
})
