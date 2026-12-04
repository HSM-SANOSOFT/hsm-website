import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
function records(kind: 'pages' | 'doctors') {
  return readdirSync(resolve(root, 'content', kind)).map(file => JSON.parse(readFileSync(resolve(root, 'content', kind, file), 'utf8')) as { path: string; sections?: Array<{ heading?: string; text?: string; images?: Array<{ src: string }> }>; portrait?: string; iframe?: string })
}

describe('offline publishing', () => {
  it('preserves all 50 published pages and 32 doctors at the inventoried URLs', () => {
    const pages = records('pages')
    const doctors = records('doctors')
    const inventory = readFileSync(resolve(root, 'docs/inventory/pages.md'), 'utf8') + readFileSync(resolve(root, 'docs/inventory/doctors.md'), 'utf8')
    expect(pages).toHaveLength(50)
    expect(doctors).toHaveLength(32)
    for (const record of [...pages, ...doctors]) expect(inventory).toContain(`https://hospitalsantamaria.com.ec${record.path}`)
    expect(new Set([...pages, ...doctors].map(item => item.path)).size).toBe(82)
    expect(pages.filter(item => item.sections?.length).length).toBeGreaterThanOrEqual(45)
    expect(doctors.filter(item => item.sections?.length).length).toBeGreaterThanOrEqual(30)
    expect(pages.find(item => item.path === '/')?.sections?.[0]?.heading).toContain('Liderando la Atención Médica')
    expect(pages.filter(item => item.iframe).length).toBe(4)
  })

  it('keeps media local and never publishes scripts, forms or WordPress form destinations', () => {
    for (const record of [...records('pages'), ...records('doctors')]) {
      const json = JSON.stringify(record)
      expect(json).not.toMatch(/<script|<form|wp-json\/metform|javascript:/i)
      for (const src of [record.portrait, ...record.sections?.flatMap(section => section.images?.map(image => image.src) ?? []) ?? []].filter(Boolean)) {
        expect(src).toMatch(/^\/media\//)
        expect(() => readFileSync(resolve(root, 'public', `.${src}`))).not.toThrow()
      }
    }
  })
})
