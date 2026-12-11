import { test, expect } from '@playwright/test'

test('contact phone link uses Ecuador country code', async ({ page }) => {
  await page.goto('/contactanos/')
  await expect(page.getByRole('link', { name: '0983342724' })).toHaveAttribute('href', 'tel:+593983342724')
})
