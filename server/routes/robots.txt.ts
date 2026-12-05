export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return 'User-agent: *\nDisallow: /api/\nSitemap: https://hospitalsantamaria.com.ec/sitemap.xml\n'
})
