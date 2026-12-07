import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { widgetRole } from '../../src/app/domain/widget-role'

describe('content widget coverage', () => {
  it('maps every saved page widget to a visible presentation role', () => {
    const unknown = new Set<string>()
    for (const name of readdirSync('content/pages').filter(name => name.endsWith('.json'))) {
      const page = JSON.parse(readFileSync(`content/pages/${name}`, 'utf8')) as { layout?: Array<{ type: string; children?: unknown[] }> }
      const scan = (blocks: Array<{ type: string; children?: unknown[] }>) => {
        for (const block of blocks) {
          if (!widgetRole(block.type)) unknown.add(`${name}: ${block.type}`)
          scan((block.children ?? []) as Array<{ type: string; children?: unknown[] }>)
        }
      }
      scan(page.layout ?? [])
    }
    expect([...unknown]).toEqual([])
  })
})
