import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
function records(kind: 'pages' | 'doctors') {
  return readdirSync(resolve(root, 'content', kind)).map(file => JSON.parse(readFileSync(resolve(root, 'content', kind, file), 'utf8')) as { path: string; sections?: Array<{ heading?: string; text?: string; images?: Array<{ src: string }> }>; portrait?: string; iframe?: string; layout?: Array<{ type: string; children?: unknown[]; background?: string }> })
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
    const policy = pages.find(item => item.path === '/lopd-2/')!
    const policyLines = policy.sections!.flatMap(section => section.text?.split('\n') ?? [])
    expect(policyLines).toContain('RUC: 0992248556001')
    expect(policyLines.some(line => line.includes('Nombre del responsable: CLINICA SANTAMARIA CLISANTA S.A.RUC:'))).toBe(false)
    expect(policyLines.some((line, index) => index > 0 && line === policyLines[index - 1])).toBe(false)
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

  it('retains section composition and background association for the homepage', () => {
    const home = records('pages').find(page => page.path === '/')!
    expect(home.layout?.length).toBeGreaterThan(5)
    expect(home.layout?.[0]?.type).toBe('row')
    expect(home.layout?.[0]?.children?.length).toBeGreaterThan(1)
    expect(home.layout?.some(block => JSON.stringify(block).includes('/media/2026/09/20260703_110547.jpg'))).toBe(true)
    expect(JSON.stringify(home.layout)).not.toMatch(/<script|<form|data-elementor|wp-json/i)
  })

  it('keeps medical FAQ questions paired with their own answers', () => {
    const bariatric = records('pages').find(page => page.path === '/servicios/cirugia-bariatrica/')!
    const find = (nodes: Array<{ type: string; children?: unknown[]; items?: Array<{ question: string; answer: string }> }>): Array<{ question: string; answer: string }> => {
      for (const node of nodes) {
        if (node.type === 'jkit_accordion') return node.items ?? []
        const nested = find((node.children ?? []) as typeof nodes)
        if (nested.length) return nested
      }
      return []
    }
    const items = find(bariatric.layout as Parameters<typeof find>[0])
    expect(items[0]?.question).toBe('¿Qué especialistas participan en el tratamiento?')
    expect(items[0]?.answer).toContain('Cirujano, psicólogo, nutricionista')
  })

  it('keeps locally published research documents reachable from their cards', () => {
    const research = records('pages').find(page => page.path === '/nosotros/investigacion-y-docencia/')!
    expect(research.layout?.length).toBeGreaterThan(0)
    expect(JSON.stringify(research.layout)).toContain('/media/2024/07/Enfermedad-Cerebrovascular-en-el-Ecuador-Analisis-de-los-Ultimos.pdf')
    expect(() => readFileSync(resolve(root, 'public/media/2024/07/Enfermedad-Cerebrovascular-en-el-Ecuador-Analisis-de-los-Ultimos.pdf'))).not.toThrow()
  })

  it('preserves the saved Elementor structure without scripts, event handlers, external images or forms', () => {
    const home = records('pages').find(page => page.path === '/') as { legacy?: { tag: string; attrs: Record<string, string>; children: unknown[] }; styles?: string[] }
    expect(home.legacy?.attrs.class).toContain('elementor-182')
    expect(JSON.stringify(home.legacy)).toContain('elementor-element-2ba6480b')
    expect(home.styles).toContain('/legacy-css/wp-content/uploads/elementor/css/post-182.css')
    expect(JSON.stringify(home.legacy)).not.toMatch(/<script|<form|wp-json\/metform|onload|onclick|i0\.wp\.com|data-elementor-settings/i)
  })

  it('keeps the original shared header and footer trees as non-executable data', () => {
    const shared = JSON.parse(readFileSync(resolve(root, 'content/legacy-shared.json'), 'utf8')) as { header: { attrs: Record<string, string> }; footer: { attrs: Record<string, string> } }
    expect(shared.header.attrs.class).toContain('elementor-189')
    expect(shared.footer.attrs.class).toContain('elementor-173')
    expect(JSON.stringify(shared)).not.toMatch(/<script|<form|onload|onclick|data-elementor-settings/i)
  })

  it('includes each doctor profile as the sanitized source template tree', () => {
    const doctors = records('doctors') as Array<{ path: string; legacy?: { attrs: Record<string, string> }; styles?: string[] }>
    const doctor = doctors.find(item => item.path.endsWith('/dr-hidalgo-alex/'))!
    expect(doctor.legacy?.attrs.class).toContain('elementor-3485')
    expect(doctor.styles).toContain('/legacy-css/wp-content/uploads/elementor/css/post-3485.css')
  })

  it('retains all bariatric FAQ questions despite malformed closing paragraph markup', () => {
    const page = (records('pages') as Array<{ path: string; legacy?: { children: unknown[] } }>).find(item => item.path === '/servicios/cirugia-bariatrica/')!
    const findAccordion = (node: unknown): { children: unknown[] } | undefined => {
      if (!node || typeof node !== 'object') return
      const element = node as { attrs?: { class?: string }; children?: unknown[] }
      if (element.attrs?.class?.split(' ').includes('jkit-accordion')) return { children: element.children ?? [] }
      for (const child of element.children ?? []) {
        const found = findAccordion(child)
        if (found) return found
      }
    }
    expect(findAccordion(page.legacy)?.children.filter(child => typeof child === 'object' && child !== null && (child as { attrs?: { class?: string } }).attrs?.class?.split(' ').includes('card-wrapper'))).toHaveLength(18)
  })

  it('preserves the team carousel specialty labels from safe source markup', () => {
    const about = (records('pages') as Array<{ path: string; legacy?: unknown }>).find(item => item.path === '/nosotros/')!
    const find = (node: unknown): unknown => {
      if (!node || typeof node !== 'object') return
      const element = node as { attrs?: { class?: string }; children?: unknown[] }
      if (element.attrs?.class === 'jkit-product-categories') return element.children
      for (const child of element.children ?? []) {
        const value = find(child)
        if (value) return value
      }
    }
    expect(JSON.stringify(find(about.legacy))).toContain('UROLOGÍA')
  })
})
