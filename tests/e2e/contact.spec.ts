import { test, expect } from '@playwright/test'

const valid = { identityDocument: '0900000000', firstName: 'Ana', lastName: 'Prueba', phone: '0999999999', city: 'Guayaquil', email: 'ana@example.test', address: 'Calle 1', services: ['Consulta'], comment: 'Test', consent: true }

test('rejects invalid contact requests and never echoes their values', async ({ request }) => {
  const response = await request.post('/api/contact', { data: { ...valid, consent: false, email: 'private' } })
  expect(response.status()).toBe(400)
  const text = await response.text()
  expect(text).not.toContain('0900000000')
  expect(text).not.toContain('private')
})

test('valid input reaches the unavailable stub, not an external destination', async ({ request }) => {
  const response = await request.post('/api/contact', { data: valid })
  expect(response.status()).toBe(503)
  expect(await response.json()).toEqual({ status: 'unavailable' })
})

test('contact form exposes fields and client-side validation without sending invalid data', async ({ page }) => {
  await page.goto('/contactanos/')
  await expect(page.getByLabel('Documento de Identidad')).toBeVisible()
  await expect(page.getByRole('listbox', { name: 'Servicios' })).toBeVisible()
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: 'Enviar' }).click()
  await expect(page.getByText('Completa los campos obligatorios')).toBeVisible()
})

test('contact help options precede the form and its page contact information', async ({ page }) => {
  await page.goto('/contactanos/')
  await expect(page.getByRole('heading', { name: '¿Cómo podemos ayudarte?' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Directorio telefónico' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Información' })).toBeVisible()
  await expect(page.locator('.contact-form')).toBeVisible()
  const formPanel = page.locator('.elementor-490 .e-con', { has: page.getByRole('heading', { name: 'Contáctenos', exact: true }) }).last()
  await expect(formPanel.locator('.contact-form')).toBeVisible()
})

test('bariatric calculator never presents the unrelated contact form', async ({ page }) => {
  await page.goto('/servicios/cirugia-bariatrica/')
  await expect(page.locator('.elementor-widget-metform .contact-form')).toHaveCount(0)
  await expect(page.getByLabel('Documento de Identidad')).toHaveCount(0)
})

test('BMI calculator works locally without submitting a request', async ({ page }) => {
  const posts: string[] = []
  page.on('request', request => { if (request.method() === 'POST') posts.push(request.url()) })
  await page.goto('/servicios/cirugia-bariatrica/')
  await page.waitForLoadState('networkidle')
  const calculator = page.locator('.elementor-element-78593aa')
  await calculator.getByRole('spinbutton', { name: 'Altura (cm)' }).fill('170')
  await calculator.getByRole('spinbutton', { name: 'Peso (kg)' }).fill('70')
  await calculator.getByRole('button', { name: 'Calcula tu IMC' }).click()
  await expect(calculator.getByRole('status')).toContainText('24.2')
  await calculator.getByRole('spinbutton', { name: 'Altura (cm)' }).fill('0')
  await calculator.getByRole('button', { name: 'Calcula tu IMC' }).click()
  await expect(calculator.getByRole('status')).toContainText('altura')
  expect(posts).toHaveLength(0)
})

test('contact keeps the source map area without navigating to Google Maps', async ({ page }) => {
  const mapRequests: string[] = []
  page.on('request', request => { if (request.url().includes('maps.google.com')) mapRequests.push(request.url()) })
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/contactanos/')
    const map = page.locator('.elementor-490 [data-id="64ac3f4b"]')
    expect(Math.round((await map.boundingBox())!.height)).toBe(405)
    await expect(map).toHaveAttribute('role', 'img')
  }
  expect(mapRequests).toHaveLength(0)
})
