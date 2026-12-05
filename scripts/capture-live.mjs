// Read-only public-site baseline. Never navigate inside the patient iframes.
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

const origin = 'https://hospitalsantamaria.com.ec'
const output = '/root/import/screens-live'
const routes = [
  ['inicio', '/'],
  ['servicios', '/servicios/'],
  ['cirugia-bariatrica', '/servicios/cirugia-bariatrica/'],
  ['convenios-seguros', '/servicios/convenios-seguros/'],
  ['encuentra-a-un-medico', '/encuentra-a-un-medico/'],
  ['dr-hidalgo-alex', '/encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/'],
  ['dr-santamaria-villacis-raul-clemente', '/encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/'],
  ['contactanos', '/contactanos/'],
  ['guia-al-paciente-y-visitante', '/guia-al-paciente-y-visitante/'],
  ['autoadmision', '/guia-al-paciente-y-visitante/autoadmision/'],
  ['resultados', '/guia-al-paciente-y-visitante/resultados/'],
  ['subida-de-informes-de-examenes-e-imagenes-externos', '/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/'],
  ['nosotros', '/nosotros/']
]
const widths = [375, 768, 1440]
const requested = process.argv.slice(2)
const selected = requested.length ? routes.filter(([slug]) => requested.includes(slug)) : routes
if (!selected.length) throw new Error(`No recognized slugs: ${requested.join(', ')}`)
await mkdir(output, { recursive: true })
let results = []
try { results = JSON.parse(await (await import('node:fs/promises')).readFile(join(output, 'capture-manifest.json'), 'utf8')) } catch { /* first run */ }
const browser = await chromium.launch()

for (const [slug, path] of selected) {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.route('**/*', route => {
      const req = route.request()
      // Avoid every write, form endpoint and patient application. The top-level
      // page, media CDN and style resources are fetched only by GET.
      if (req.method() !== 'GET' || req.frame() !== page.mainFrame() && req.isNavigationRequest() || /\/wp-json\/metform\/|\/wp-admin\/|\/wp-login\./.test(req.url())) return route.abort()
      return route.continue()
    })
    const result = { slug, path, width, status: 0, loadedImages: 0, totalImages: 0, height: 0, error: '' }
    try {
      const response = await page.goto(origin + path, { waitUntil: 'domcontentloaded', timeout: 45000 })
      result.status = response?.status() ?? 0
      if (result.status !== 200) throw new Error(`HTTP ${result.status}`)
      await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;animation-delay:0s!important;transition:none!important;scroll-behavior:auto!important}.elementor-invisible{visibility:visible!important;opacity:1!important} video{animation-play-state:paused!important}' })
      // Lazy-loaded media is revealed by *scrolling*, not by taking a
      // screenshot of a still-unvisited document.
      let previous = -1
      for (let step = 0; step < 150; step++) {
        const height = await page.evaluate(() => document.documentElement.scrollHeight)
        const position = Math.min(step * 700, height)
        await page.evaluate(y => window.scrollTo(0, y), position)
        await page.waitForTimeout(190)
        if (position >= height - 900 && height === previous) break
        previous = height
      }
      await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {})
      await page.evaluate(async () => {
        // Every image is a public GET. The carousel hides offscreen slides
        // with display:none, so the browser never requests their lazy src.
        // Switch only the capture DOM to eager; no production change.
        const images = [...document.images]
        await Promise.all(images.map(async image => {
          image.loading = 'eager'
          image.removeAttribute('srcset')
          image.removeAttribute('sizes')
          const source = image.getAttribute('src')
          if (source) image.src = source
          await Promise.race([image.decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 5000))])
        }))
        for (const video of document.querySelectorAll('video')) video.pause()
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(350)
      const images = await page.locator('img').evaluateAll(items => ({ loaded: items.filter(image => image.complete && image.naturalWidth > 0).length, total: items.length }))
      result.loadedImages = images.loaded
      result.totalImages = images.total
      result.height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.screenshot({ path: join(output, `${slug}-${width}.png`), fullPage: true, animations: 'disabled', timeout: 45000 })
      console.log(`${slug} ${width}: 200; media ${images.loaded}/${images.total}; height ${result.height}`)
    } catch (error) {
      result.error = String(error)
      console.error(`${slug} ${width}: ${result.error}`)
    } finally {
      results = results.filter(item => item.slug !== slug || item.width !== width)
      results.push(result)
      await context.close()
      await writeFile(join(output, 'capture-manifest.json'), JSON.stringify(results, null, 2) + '\n')
    }
  }
}
await browser.close()
if (results.some(result => result.error)) process.exitCode = 1
