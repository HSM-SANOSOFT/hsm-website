import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { SITE_CONTACT, telHref } from '../../src/app/domain/site-contact'

const root = resolve('src/app')

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? sourceFiles(path) : entry.name.endsWith('.ts') ? [path] : []
  })
}

describe('site contact', () => {
  it('site contact exposes the shared numbers', () => {
    expect(SITE_CONTACT.emergency.tel).toBe(SITE_CONTACT.callCenter.tel)
    expect(SITE_CONTACT.callCenter.tel).toBe('+59342404650')
    expect(telHref('+59342404650')).toBe('tel:+59342404650')
  })

  it('site contact is pure domain code', () => {
    expect(readFileSync(join(root, 'domain/site-contact.ts'), 'utf8')).not.toContain('@angular')
  })

  it('no hand-written file types contact literals', () => {
    const pattern = /tel:\+?\d|mailto:|wa\.me\/|facebook\.com|instagram\.com|tiktok\.com|linkedin\.com|youtube\.com|x\.com\/|\(?04\)?[\s.-]*240[\s.-]*4650|098[\s.-]*089[\s.-]*2296|098[\s.-]*334[\s.-]*2724|Lorenzo\s+de\s+Garaycoa\s+3209/gi
    const violations = sourceFiles(root).filter(file => !['domain/site-contact.ts', 'infrastructure/adapters/content-manifest.ts'].includes(relative(root, file))).flatMap(file => {
      const matches = readFileSync(file, 'utf8').match(pattern)
      return matches ? [`${relative(root, file)}: ${matches.join(', ')}`] : []
    })
    expect(violations).toEqual([])
  })
})
