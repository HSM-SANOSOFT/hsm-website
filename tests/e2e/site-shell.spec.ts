import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 1440, height: 900 } })

for (const path of ['/', '/servicios/', '/contactanos/']) {
  test(`header is white with the unchanged logo on ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('header.site-header')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    await expect(page.locator('header.site-header a[href="/"] img')).toHaveAttribute('src', /2\.-Logo-HSM-2025\.webp$/)
  })
}

test('emergency uses the call center number', async ({ page }) => {
  await page.goto('/')
  const emergency = page.locator('header.site-header').getByRole('link', { name: 'Emergencia' })
  await expect(emergency).toHaveAttribute('href', 'tel:+59342404650')
  await expect(emergency).toHaveCSS('border-color', 'rgb(244, 51, 71)')
})

for (const path of ['/servicios/', '/servicios']) {
  test(`current page is marked on ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Servicios' })).toHaveAttribute('aria-current', 'page')
  })
}

test('every current link survives', async ({ page }) => {
  await page.goto('/')
  for (const href of ['/', '/nosotros/', '/servicios/', '/encuentra-a-un-medico/', '/guia-al-paciente-y-visitante/', '/contactanos/', '/noticia/', '/promociones/', '/guia-al-paciente-y-visitante/autoadmision/', '/call-center/', '/guia-al-paciente-y-visitante/resultados/', '/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/']) {
    await expect(page.locator('header.site-header').locator(`a[href="${href}"]`).first()).toBeAttached()
  }
})
