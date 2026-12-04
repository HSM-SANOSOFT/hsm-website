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
