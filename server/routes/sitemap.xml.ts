import { serverQueryContent } from '#content/server'
import { NuxtContentRepository } from '../../infrastructure/adapters/nuxt-content-repository'

export default defineEventHandler(async (event) => {
  const repository = new NuxtContentRepository(event)
  const pages = await serverQueryContent(event, '/pages').find() as unknown as Array<{ path: string }>
  const doctors = await repository.listDoctors()
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  const urls = [...pages, ...doctors].map(item => `<url><loc>https://hospitalsantamaria.com.ec${item.path}</loc></url>`).join('')
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`
})
