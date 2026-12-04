import { GetPublicContent } from '../../application/get-public-content'
import { NuxtContentRepository } from '../../infrastructure/adapters/nuxt-content-repository'

export default defineEventHandler(async (event) => {
  const path = getQuery(event).path
  if (typeof path !== 'string' || !path.startsWith('/') || path.length > 500) throw createError({ statusCode: 400, statusMessage: 'Ruta inválida' })
  const repository = new NuxtContentRepository(event)
  const content = await new GetPublicContent(repository).execute(path)
  if (!content.page && !content.doctor) throw createError({ statusCode: 404, statusMessage: 'Página no encontrada' })
  const doctors = path === '/encuentra-a-un-medico/' ? await repository.listDoctors() : []
  const specialties = doctors.length ? await repository.listSpecialties() : []
  return { ...content, doctors, specialties }
})
