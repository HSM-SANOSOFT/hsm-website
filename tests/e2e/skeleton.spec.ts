import { test, expect } from '@playwright/test'

test('home page responds with a rendered site title on Angular port', async ({ request }) => {
  const response = await request.get('http://127.0.0.1:4200/')
  expect(response.status()).toBe(200)
  expect(await response.text()).toContain('<title>Inicio - Hospital Santamaria</title>')
})
