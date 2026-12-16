import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const read = (path: string) => readFileSync(resolve(path), 'utf8')
const components = ['bmi-calculator', 'contact-form', 'content-block', 'doctor-card', 'doctor-profile', 'doctor-search', 'home-sections', 'patient-portal', 'service-card', 'site-accordion', 'site-card', 'site-cta', 'site-hero', 'site-section']

describe('component-owned published styles', () => {
  it('leaves only global foundation rules in styles.css', () => {
    const css = read('src/styles.css')
    expect(css).toMatch(/^@import '\.\/styles\/theme\.css';/)
    expect(css).not.toMatch(/\.(?:page-|site-|content-|doctor-|directory|bmi|contact-|patient-|results-|excellence|specialty-|partner-|logo-|video-|guide-|about-|service-|letter-|profile-|practice-|related-|assistance-|icon-list|breadcrumb|widget-social|eyebrow|section-title|value-title|sidebar-title|card-title|notice)\b/)
  })

  it('gives every legacy UI component its own encapsulated styles', () => {
    for (const component of components) {
      const source = read(`src/app/ui/${component}.ts`)
      expect(source, component).toMatch(/styles\s*:|styleUrls?\s*:/)
      expect(source, component).not.toMatch(/ViewEncapsulation\.None/)
    }
  })

  it('keeps all component styles bound to defined theme tokens', () => {
    const theme = read('src/styles/theme.css')
    for (const component of [...components, 'published-page']) {
      const folder = component === 'published-page' ? 'features' : 'ui'
      const source = read(`src/app/${folder}/${component}.ts`)
      const css = source.match(/styleUrl:\s*'([^']+)'/)?.[1]
      const multiple = source.match(/styleUrls:\s*\[([^\]]+)\]/)?.[1].matchAll(/'([^']+)'/g)
      const styles = css ? read(`src/app/${folder}/${css}`) : multiple ? [...multiple].map(([, file]) => read(`src/app/${folder}/${file}`)).join('\n') : source.match(/styles:\s*`([\s\S]*?)`/)?.[1] ?? ''
      for (const [, name] of styles.matchAll(/var\((--hsm-[\w-]+)/g)) expect(theme, `${component}: ${name}`).toContain(`${name}:`)
      expect(styles, component).not.toMatch(/var\(--(?!hsm-)/)
    }
  })
})
