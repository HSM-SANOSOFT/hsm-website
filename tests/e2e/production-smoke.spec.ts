import { test, expect } from '@playwright/test'

test('production Node server exposes the home and contact routes', async ({ request }) => {
  for (const path of ['/', '/contactanos/']) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    expect(await response.text()).toContain('Hospital Santamaria')
  }
})

test('production contact submission remains unavailable and contains no patient values', async ({ request }) => {
  const response = await request.post('/api/contact', { data: { identityDocument: 'private-document-value' } })
  expect(response.status()).toBe(503)
  expect(await response.text()).not.toContain('private-document-value')
})
