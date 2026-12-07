import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const manifest = JSON.parse(readFileSync('/root/import/screens-live/capture-manifest.json', 'utf8')) as Array<{ slug: string }>
const slugs = [...new Set(manifest.map(entry => entry.slug))]

describe('numeric reference layout specification', () => {
  it('covers each priority path and viewport with measurable sections and shell', () => {
    expect(slugs).toHaveLength(13)
    for (const slug of slugs) {
      const spec = JSON.parse(readFileSync(`docs/parity/layout-spec/${slug}.json`, 'utf8'))
      for (const width of [375, 768, 1440]) {
        const capture = spec.viewports[width]
        expect(capture.header.box.height, `${slug} header ${width}`).toBeGreaterThan(0)
        expect(capture.footer.box.height, `${slug} footer ${width}`).toBeGreaterThan(0)
        expect(capture.sections.length, `${slug} ${width}`).toBeGreaterThan(0)
        expect(capture.sections.every((section: { box: { y: number; height: number } }) => Number.isFinite(section.box.y) && section.box.height >= 0)).toBe(true)
        expect(JSON.stringify(capture)).not.toContain('patientFrameContent')
      }
    }
  })
})
