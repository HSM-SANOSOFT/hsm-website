import { test, expect } from '@playwright/test'

for (const width of [375, 768, 1440]) {
  test(`contact has visible non-submitting form bounds at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/contactanos/')
    const form = page.locator('form.contact-form')
    await expect(form).toBeVisible()
    await expect(form.getByLabel('Documento de Identidad')).toBeVisible()
    await expect(form.getByRole('button', { name: /Enviar/ })).toBeDisabled()
    expect((await form.boundingBox())?.height).toBeGreaterThan(400)
  })
}
