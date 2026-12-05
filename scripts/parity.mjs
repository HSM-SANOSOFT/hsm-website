import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises'
import { join, basename } from 'node:path'
import { chromium } from '@playwright/test'
import sharp from 'sharp'

const base = new URL('..', import.meta.url).pathname
const reportOnly = process.argv.includes('--reports-only')
const output = join(base, 'docs/parity')
const screenRoot = '/root/import/screens'
await mkdir(output, { recursive: true })
const pages = await Promise.all((await readdir(join(base, 'content/pages'))).map(async file => JSON.parse(await readFile(join(base, 'content/pages', file), 'utf8'))))
const doctors = await Promise.all((await readdir(join(base, 'content/doctors'))).map(async file => JSON.parse(await readFile(join(base, 'content/doctors', file), 'utf8'))))
const browser = await chromium.launch()
let passed = 0
for (const [type, entries] of [['page', pages], ['doctor', doctors]]) {
  for (const record of entries) {
    const slug = type === 'page' ? record.path === '/' ? 'inicio' : basename(record.path.slice(0, -1)) : basename(record.path.slice(0, -1))
    const folder = type === 'doctor' ? 'medicos' : 'pages'
    const directory = join(output, folder, slug)
    await mkdir(directory, { recursive: true })
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    const response = await page.goto('http://127.0.0.1:3000' + record.path, { waitUntil: 'domcontentloaded' })
    const rendered = await page.locator('main').textContent().catch(() => '')
    const normalizedRender = rendered.replace(/\s+/g, ' ')
    const sourceItems = type === 'page' ? record.sections.flatMap(section => [section.heading, ...section.text?.split('\n') ?? []]).filter(Boolean) : [record.name, ...record.sections.flatMap(section => [section.heading, ...section.text?.split('\n') ?? []]).filter(Boolean)].filter(item => item !== 'Related products')
    const uniqueItems = [...new Set(sourceItems)]
    const present = uniqueItems.filter(text => normalizedRender.includes(text.replace(/\s+/g, ' ')) || text.length > 120 && normalizedRender.includes(text.replace(/\s+/g, ' ').slice(0, 110)))
    const missing = uniqueItems.filter(text => !present.includes(text))
    const visuals = []
    for (const width of [375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      const file = join(directory, `new-${width}.png`)
      if (!reportOnly) {
        await page.screenshot({ path: file, fullPage: true, animations: 'disabled', timeout: 30_000 })
        const optimized = await sharp(file).png({ palette: true, quality: 76 }).toBuffer().catch(() => null)
        if (optimized) await writeFile(file, optimized)
      }
      const old = join(screenRoot, type === 'doctor' ? 'medicos' : '', `${slug}-${width}.png`)
      let oldStats = 'missing'
      try {
        const { width: oldWidth, height: oldHeight } = await sharp(old).metadata()
        oldStats = `${oldWidth}×${oldHeight}`
      } catch { /* recorded in report */ }
      const { width: newWidth, height: newHeight } = await sharp(file).metadata()
      visuals.push(`| ${width} | ${oldStats} | ${newWidth}×${newHeight} | [Nuxt](new-${width}.png) · Source: ${old} |`)
    }
    // Text and page height cannot establish visual parity. A human must
    // explicitly review all three viewports before reducing this verdict.
    const verdict = 'major diffs'
    const report = `# ${type === 'doctor' ? record.name : record.title}\n\n- URL: ${record.path}\n- Verdict: **${verdict}** (provisional; section-by-section visual review pending)\n- Capture: ${type === 'doctor' ? `/root/import/site/medicos/${slug}.html` : `/root/import/site/${slug}.html`}\n- Content checklist: **${present.length}/${uniqueItems.length}** extracted headings/text blocks appear in rendered main.\n- Images: ${(record.images ?? []).length} local referenced images${record.portrait ? ' + portrait' : ''}.\n- Links extracted: ${(record.links ?? []).length}. Interactive destinations need manual review.\n\n## Checklist\n\n${uniqueItems.map(text => `- [${present.includes(text) ? 'x' : ' '}] ${text.replaceAll('\n', ' ').slice(0, 250)}`).join('\n') || '- [ ] No source text; verify iframe or directory.'}\n\n## Visual comparison\n\n| Viewport | Source size | Nuxt size | Captures |\n| --- | --- | --- | --- |\n${visuals.join('\n')}\n\n**Open visual review:** compare screenshots section by section with the source captures. The verdict remains major diffs until a reviewer checks section composition at 375, 768 and 1440; matching dimensions or content do not prove visual equivalence.\n\n**Deliberate changes:** contact submissions disabled pending later adapter; documented horizontal overflow corrected; WordPress-dependent scripts/forms and WooCommerce-only “Related products” heading removed.\n${missing.length ? `\n**Missing content items:** ${missing.length} (see unchecked checklist).\n` : ''}`
    await writeFile(join(directory, 'report.md'), report)
    if (response?.status() === 200 && missing.length === 0) passed++
    await page.close()
  }
}
await browser.close()
await writeFile(join(output, 'README.md'), `# Offline WordPress → Nuxt parity\n\n${pages.length} pages/posts and ${doctors.length} doctor profiles. ${passed}/82 routes returned 200 and displayed every extracted text item; these are **not** claims of visual parity. Each route has a report and three Nuxt screenshots against the saved source captures. The WordPress screenshots live only in /root/import/screens; do not publish the source archive.\n\nImportant unresolved differences: widget composition and local image association are improved, but all 82 routes are conservatively marked major diffs until a human reviews all three viewport captures section by section. Individual links, alt text, SEO and lazy-loading behavior require audit before launch. Five horizontal overflow cases are separately covered in Playwright.\n`)
console.log(`Wrote ${pages.length + doctors.length} reports; ${passed} content checklists without missing extracted text.`)
