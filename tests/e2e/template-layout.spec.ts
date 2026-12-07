import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

const inventory = readFileSync('docs/inventory/doctors.md', 'utf8')
const doctorPaths = [...new Set([...inventory.matchAll(/https:\/\/hospitalsantamaria\.com\.ec(\/encuentra-a-un-medico\/medicos\/[^\s|]*)/g)].map(match => match[1]))]

test('all 32 doctor pages retain their visible name and portrait', async ({ request }) => {
  expect(doctorPaths).toHaveLength(32)
  for (const path of doctorPaths) {
    const html = await (await request.get(path)).text()
    expect(html, path).toContain('doctor-profile')
    expect(html, path).toContain('Solicite una cita')
    expect(html, path).toContain('<img')
  }
})

for (const width of [375, 768, 1440]) {
  test(`doctor portrait and patient portal follow reference sizing at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/')
    const portrait = page.locator('.doctor-profile img')
    const box = await portrait.boundingBox()
    expect(box?.width).toBeGreaterThan(width < 500 ? 280 : width < 1000 ? 190 : 360)
    expect(box?.height).toBeGreaterThan(width < 1000 ? 260 : 450)
    await page.goto('/guia-al-paciente-y-visitante/autoadmision/')
    const portal = page.locator('.patient-portal')
    await expect(portal).toHaveCount(1)
    expect(Math.abs((await portal.boundingBox())!.height - (width < 1000 ? 1028 : 1084))).toBeLessThan(90)
    await expect(page.locator('iframe')).toHaveAttribute('src', 'https://hospitalsm.org/sanosoft/has/adm%20admision/autoadmision//')
  })
}
