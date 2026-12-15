import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { readdirSync } from 'node:fs'

const read = (path: string) => readFileSync(resolve(path), 'utf8')
const legacy = ['blue', 'blue-hover', 'blue-pressed', 'white', 'ink', 'muted', 'surface', 'font', 'space-1', 'space-2', 'space-3', 'space-4', 'radius', 'shadow', 'content-width', 'hero-title', 'hero-leading', 'eyebrow-size', 'eyebrow-line', 'section-size', 'section-line', 'page-size', 'page-line', 'subtitle-size', 'subtitle-line', 'card-size', 'card-line', 'value-size', 'value-line']
const roles = ['surface', 'ink', 'muted', 'accent', 'accent-hover', 'accent-pressed', 'border', 'line', 'focus', 'overlay-clear', 'hero-title', 'page-size', 'section-size', 'subtitle-size', 'eyebrow-size', 'card-size', 'value-size']
const sourceFiles = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? sourceFiles(`${dir}/${entry.name}`) : /\.(css|ts|html)$/.test(entry.name) ? [`${dir}/${entry.name}`] : [])

describe('theme token contract', () => {
  it('loads theme first and keeps all published aliases', () => {
    const css = read('src/styles.css')
    const theme = read('src/styles/theme.css')
    expect(css.startsWith("@import './styles/theme.css';")).toBe(true)
    expect(css).not.toMatch(/:root\s*\{/)
    for (const name of [...legacy, ...roles]) expect(theme).toContain(`--hsm-${name}:`)
  })

  it('semantic declarations alias primitives only and retain original responsive values', () => {
    const theme = read('src/styles/theme.css')
    const semantic = theme.split('/* Semantic tokens */')[1]
    expect(semantic).toBeTruthy()
    for (const declaration of semantic.matchAll(/--hsm-(?!primitive-)[\w-]+:\s*([^;]+);/g)) {
      expect(declaration[1].trim(), declaration[0]).toMatch(/^var\(--hsm-primitive-[\w-]+\)$/)
    }
    for (const value of ['#13448c', '#0d326b', '#082650', '#f8f9f8', '#888a8f', '39.744px', '47.6928px', '10px', '20px', '30px', '50px', '3px', '0 6px 18px #12396820', '20.736px', '24.8832px', '26.4px', '34.32px']) expect(theme).toContain(value)
    expect(theme).toContain('@media (max-width: 800px)')
    expect(theme).toContain('@media (max-width: 500px)')
  })

  it('keeps styling literals in the primitive layer, not site consumers', () => {
    const css = read('src/styles.css').replace(/@media\s*\(max-width:\s*\d+px\)/g, '@media (max-width: breakpoint)')
    expect(css).not.toMatch(/#[\da-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(|(?<![\w-])(?:white|black|transparent)\b(?!-)/i)
    expect(css).not.toMatch(/\b(?:font-size|line-height)\s*:\s*(?![^;]*var\()[^;]*(?:\d+\.?\d*px|\d+\.?\d*rem)/)
    expect(css).not.toMatch(/(?<![\w-])(?:[2-9]|\d{2,})(?:\.\d+)?(?:px|rem|vw|vh|ch)\b/)
    for (const path of sourceFiles('src/app')) {
      const source = read(path)
      if (/(?:css|html|\.ts)$/.test(path)) expect(source, path).not.toMatch(/#[\da-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(/i)
    }
    expect(read('src/app/ui/content-block.ts')).toContain('linear-gradient(var(--hsm-overlay-clear), var(--hsm-overlay-about))')
  })

  it('resolves every Inicio component token through the theme without pixel fallbacks', () => {
    const theme = read('src/styles/theme.css')
    const defined = new Map(Array.from(theme.matchAll(/(--hsm-[\w-]+):\s*([^;]+);/g), ([, name, value]) => [name, value.trim()]))
    for (const path of sourceFiles('src/app/ui/home')) {
      const source = read(path)
      for (const [, name, fallback] of source.matchAll(/var\((--hsm-[\w-]+)(?:,\s*([^)]*))?\)/g)) {
        expect(fallback, `${path}: ${name} must not have an inline fallback`).toBeUndefined()
        const primitive = defined.get(name)
        expect(primitive, `${path}: ${name} must exist in theme.css`).toBeDefined()
        if (primitive?.startsWith('var(')) {
          const target = primitive.match(/^var\((--hsm-primitive-[\w-]+)\)$/)?.[1]
          expect(target, `${path}: ${name} must alias a primitive`).toBeDefined()
          expect(defined.get(target!), `${path}: ${target} must exist in theme.css`).toBeDefined()
        }
      }
    }
  })

  it('documents the token contract and the agent usage rule', () => {
    const guide = read('docs/theme.md')
    for (const term of ['primitive', 'semantic', 'hero', 'page', 'section', 'subtitle', 'eyebrow', 'card', 'value', '800px', '500px', 'overlay', 'transparent', 'font', 'spacing', 'radius', 'shadow', '--hsm-']) expect(guide.toLowerCase()).toContain(term)
    expect(read('AGENTS.md')).toMatch(/colours?, type, spacing, radii and shadows.*tokens/i)
  })
})
