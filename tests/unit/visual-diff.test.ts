import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import sharp from 'sharp'
import { resolvePriorityPaths, diffPixelRatio, reportRow, imagesToDecode, safeError, parseArgs, reportDestination, assertDistinctBuilds, assertVisualParity } from '../../scripts/visual-diff.mjs'

const readRecords = (folder: string) => readdirSync(resolve(`content/${folder}`)).filter(file => file.endsWith('.json')).map(file => ({ ...JSON.parse(readFileSync(resolve(`content/${folder}`, file), 'utf8')), slug: file.slice(0, -5) }))
const priority = JSON.parse(readFileSync(resolve('docs/parity/priority-measurements.json'), 'utf8'))
const pages = readRecords('pages')
const doctors = readRecords('doctors')

describe('base-vs-current visual comparison', () => {
  it('rejects a comparator that is actually comparing the same source or build', () => {
    expect(() => assertDistinctBuilds('base-sha', 'base-sha', 'base-css', 'current-css')).toThrow(/same commit/i)
    expect(() => assertDistinctBuilds('base-sha', 'current-sha', 'same-css', 'same-css')).toThrow(/same build/i)
    expect(() => assertDistinctBuilds('base-sha', 'current-sha', 'base-css', 'current-css')).not.toThrow()
  })

  it('fails a full-page /servicios/ capture when a full-width line shifts one pixel', async () => {
    const width = 375, height = 6954
    const image = Buffer.alloc(width * height * 4, 255)
    for (let x = 0; x < width; x++) {
      image.set([0, 0, 0, 255], (200 * width + x) * 4)
    }
    const shifted = Buffer.alloc(width * height * 4, 255)
    for (let x = 0; x < width; x++) {
      shifted.set([0, 0, 0, 255], (201 * width + x) * 4)
    }
    const originalPng = await sharp(image, { raw: { width, height, channels: 4 } }).png().toBuffer()
    const changedPng = await sharp(shifted, { raw: { width, height, channels: 4 } }).png().toBuffer()
    const before = await sharp(originalPng).raw().toBuffer()
    const after = await sharp(changedPng).raw().toBuffer()
    const row = reportRow({ slug: 'servicios', path: '/servicios/', width, before: { width, height }, after: { width, height }, ...diffPixelRatio(before, after, width, height) })
    expect(diffPixelRatio(before, after, width, height).pixels).toBe(750)
    const cli = spawnSync(process.execPath, ['--input-type=module', '--eval', `import { assertVisualParity } from './scripts/visual-diff.mjs'; assertVisualParity([process.argv[1]], 'docs/parity/styles-into-components-diff.md')`, row], { cwd: resolve('.'), encoding: 'utf8' })
    expect(cli.status).toBe(1)
    expect(cli.stderr).toMatch(/Visual difference/)
    expect(row).toContain('| FAIL |')
    expect(() => assertVisualParity([row], 'docs/parity/styles-into-components-diff.md')).toThrow(/visual difference/i)
  })
  it('keeps the earlier theme report when comparing component styles', () => {
    expect(reportDestination(null)).toEqual({ path: 'docs/parity/styles-into-components-diff.md', title: 'Component-owned styles' })
    expect(reportDestination('main')).toEqual({ path: 'docs/parity/site-shell-diff.md', title: 'Site shell: content only' })
  })
  it('visual diff accepts an element selector', () => {
    expect(parseArgs(['abc123', '--element', 'main'])).toEqual({ baseRef: 'abc123', element: 'main' })
    expect(parseArgs(['abc123'])).toEqual({ baseRef: 'abc123', element: null })
    expect(() => parseArgs(['abc123', '--element'])).toThrow(/usage/i)
  })
  it('resolves all 13 unique public routes, including home and deep doctor paths', () => {
    const routes = resolvePriorityPaths(priority, pages, doctors)
    expect(routes).toHaveLength(13)
    expect(routes.find((route: { slug: string }) => route.slug === 'inicio')?.path).toBe('/')
    expect(routes.find((route: { slug: string }) => route.slug === 'dr-hidalgo-alex')?.path).toBe('/encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/')
    expect(new Set(routes.map((route: { path: string }) => route.path)).size).toBe(13)
    expect(() => resolvePriorityPaths([{ slug: 'missing' }], pages, doctors)).toThrow(/missing/i)
    expect(() => resolvePriorityPaths([{ slug: 'inicio' }, { slug: 'inicio' }], pages, doctors)).toThrow(/duplicate/i)
    expect(() => resolvePriorityPaths([{ slug: 'inicio' }], [...pages, { slug: 'inicio', path: '/other/' }], doctors)).toThrow(/ambiguous/i)
  })

  it('reports the changed-pixel ratio without using it as an acceptance threshold', () => {
    const original = Buffer.alloc(1000 * 4, 255)
    const one = Buffer.from(original)
    one[0] = 0
    const two = Buffer.from(one)
    two[4] = 0
    expect(diffPixelRatio(original, original, 1000, 1).ratio).toBe(0)
    expect(diffPixelRatio(original, one, 1000, 1).ratio).toBe(0.001)
    expect(reportRow({ slug: 'inicio', path: '/', width: 1000, before: { width: 1000, height: 1 }, after: { width: 1000, height: 1 }, ...diffPixelRatio(original, one, 1000, 1) })).toContain('| FAIL |')
    expect(diffPixelRatio(original, two, 1000, 1).ratio).toBe(0.002)
  })

  it('counts missing full-page rows without resizing and reports only safe metadata', () => {
    const white = Buffer.alloc(4 * 4, 255)
    const dark = Buffer.from([0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255])
    expect(diffPixelRatio(Buffer.concat([white, white]), Buffer.concat([white, dark]), 4, 2).ratio).toBe(0.5)
    const row = reportRow({ slug: 'inicio', path: '/', width: 375, before: { width: 375, height: 900 }, after: { width: 375, height: 901 }, pixels: 1, ratio: 1 / (375 * 901) })
    expect(row).toContain('| inicio | / | 375 | 375×900 | 375×901 | 1 |')
    expect(row).not.toMatch(/screenshot|\/root\/|patient|contact-field/i)
  })

  it('never waits for lazy images which have not loaded', () => {
    const eager = { complete: false, loading: 'eager' }
    const loadedLazy = { complete: true, loading: 'lazy' }
    const pendingLazy = { complete: false, loading: 'lazy' }
    expect(imagesToDecode([eager, loadedLazy, pendingLazy])).toEqual([eager, loadedLazy])
  })

  it('does not expose scratch paths or patient values in failure reports', () => {
    expect(safeError('Build failed /root/scratch/tmp/opencode/hsm-visual-abc/base/dist; patient=sample')).not.toMatch(/\/root\/|patient=sample/)
    expect(safeError('Build failed /root/scratch/tmp/opencode/hsm-visual-abc/base/dist; patient=sample')).toContain('Build failed')
  })
})
