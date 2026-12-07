import { test, expect } from '@playwright/test'

for (const [path, heading] of [
  ['/nosotros/', 'Tu salud es nuestra prioridad'],
  ['/servicios/', 'Especialidades Médicas'],
  ['/contactanos/', '¿Cómo podemos ayudarte?'],
  ['/guia-al-paciente-y-visitante/', 'Guía para Pacientes y Visitantes'],
  ['/servicios/convenios-seguros/', 'Cobertura Médica a través de Aseguradoras'],
] as const) {
  test(`${path} starts with its illustrated hero instead of duplicate blue title`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('main > app-site-hero')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: heading, exact: false }).first()).toBeVisible()
  })
}
