import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 1440, height: 900 } })

for (const path of ['/', '/servicios/', '/contactanos/']) {
  test(`header is white with the unchanged logo on ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('header.site-header')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    await expect(page.locator('header.site-header a[href="/"] img')).toHaveAttribute('src', /2\.-Logo-HSM-2025\.webp$/)
  })
}

test('utility emergency is a readable red call button with keyboard focus', async ({ page }) => {
  await page.goto('/')
  const emergency = page.locator('header.site-header').getByRole('link', { name: 'Emergencia' })
  await expect(emergency).toHaveAttribute('href', 'tel:+59342404650')
  await expect(emergency).toHaveCSS('background-color', 'rgb(244, 51, 71)')
  await expect(emergency).toHaveCSS('color', 'rgb(255, 255, 255)')
  expect(Number.parseFloat(await emergency.evaluate(node => getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(19)
  expect(Number.parseInt(await emergency.evaluate(node => getComputedStyle(node).fontWeight))).toBeGreaterThanOrEqual(700)
  expect((await emergency.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  await emergency.focus()
  await expect(emergency).toHaveCSS('outline-style', 'solid')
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

test('desktop shell follows F spacing and hierarchy', async ({ page }) => {
  await page.goto('/')
  const shell = await page.evaluate(() => {
    const utility = document.querySelector<HTMLElement>('.utility-bar')!
    const header = document.querySelector<HTMLElement>('header.site-header')!
    const logo = document.querySelector<HTMLElement>('.header-logo')!
    const nav = document.querySelector<HTMLElement>('.main-navigation')!
    const footer = document.querySelector<HTMLElement>('footer.site-footer')!
    return {
      utilityHeight: utility.getBoundingClientRect().height,
      headerHeight: header.getBoundingClientRect().height - utility.getBoundingClientRect().height,
      logoLeft: logo.getBoundingClientRect().left,
      navSize: parseFloat(getComputedStyle(nav.querySelector('a')!).fontSize),
      footerHeight: footer.getBoundingClientRect().height,
    }
  })
  expect(shell.utilityHeight).toBeGreaterThanOrEqual(57)
  expect(shell.headerHeight).toBeGreaterThanOrEqual(88)
  expect(shell.logoLeft).toBeGreaterThanOrEqual(108)
  expect(shell.navSize).toBeGreaterThanOrEqual(13)
  expect(shell.footerHeight).toBeLessThan(480)
  await expect(page.locator('.utility-phone')).toContainText('Call Center')
})

test('footer is deep blue with central contact data', async ({ page }) => {
  await page.goto('/')
  const footer = page.locator('footer.site-footer')
  await expect(footer).toHaveCSS('background-color', 'rgb(8, 38, 80)')
  for (const href of ['tel:+59342404650', 'https://wa.me/593980892296', 'https://www.facebook.com/hospitalsantamariaec', 'https://www.instagram.com/hospitalsantamariaec/', 'https://www.tiktok.com/@hospitalsantamariaec', 'https://www.linkedin.com/company/hospital-santamaria', 'https://www.youtube.com/@hospitalsantamariaec', 'https://x.com/HospiSantamaria', '/nosotros/', '/guia-al-paciente-y-visitante/resultados/', '/contactanos/', '/guia-al-paciente-y-visitante/', '/servicios/', '/cookies/', '/lopd-2/']) {
    await expect(footer.locator(`a[href="${href}"]`).first()).toBeAttached()
  }
})

test('footer secondary text uses an approved white foreground', async ({ page }) => {
  await page.goto('/')
  const footer = page.locator('footer.site-footer')
  await expect(footer.locator('.footer-contact p').first()).toHaveCSS('color', 'rgb(255, 255, 255)')
  await expect(footer.locator('.footer-contact a').first()).toHaveCSS('color', 'rgb(255, 255, 255)')
})

test.describe('mobile shell', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('no horizontal overflow', async ({ page }) => {
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  })

  test('phone shell follows F proportions without hiding its contact links', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const geometry = await page.evaluate(() => ({
      utilityHeight: document.querySelector('.utility-bar')!.getBoundingClientRect().height,
      headerHeight: document.querySelector('.header-main')!.getBoundingClientRect().height,
      logoWidth: document.querySelector('.header-logo img')!.getBoundingClientRect().width,
      footerHeight: document.querySelector('footer.site-footer')!.getBoundingClientRect().height,
    }))
    expect(geometry.utilityHeight).toBe(57)
    expect(geometry.headerHeight).toBeLessThanOrEqual(72)
    expect(geometry.logoWidth).toBeLessThanOrEqual(160)
    expect(geometry.footerHeight).toBeLessThan(500)
    await expect(page.locator('.utility-phone')).toContainText('Call Center')
    await expect(page.locator('footer.site-footer .footer-contact p').first()).toHaveText('Lorenzo de Garaycoa 3209, Guayaquil, EC')
    await expect(page.locator('footer.site-footer .footer-contact p').first()).toBeVisible()
    await expect(page.locator('footer.site-footer').getByRole('link', { name: /WhatsApp/ })).toBeVisible()
  })

  test('menu opens with every main link', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Abrir menú' }).click()
    const menu = page.getByRole('dialog', { name: 'Menú' })
    await expect(menu).toBeVisible()
    for (const href of ['/', '/nosotros/', '/servicios/', '/encuentra-a-un-medico/', '/guia-al-paciente-y-visitante/', '/contactanos/', '/noticia/', '/promociones/']) {
      await expect(menu.locator(`a[href="${href}"]`).first()).toBeVisible()
    }
  })

  test('mobile emergency call is readable red with keyboard focus', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Abrir menú' }).click()
    const emergency = page.getByRole('dialog', { name: 'Menú' }).getByRole('link', { name: /Emergencia/ })
    await expect(emergency).toHaveAttribute('href', 'tel:+59342404650')
    await expect(emergency).toHaveCSS('background-color', 'rgb(244, 51, 71)')
    await expect(emergency).toHaveCSS('color', 'rgb(255, 255, 255)')
    expect(Number.parseFloat(await emergency.evaluate(node => getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(19)
    expect(Number.parseInt(await emergency.evaluate(node => getComputedStyle(node).fontWeight))).toBeGreaterThanOrEqual(700)
    expect((await emergency.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    await page.getByRole('dialog', { name: 'Menú' }).getByRole('link', { name: /WhatsApp/ }).focus()
    await page.keyboard.press('Shift+Tab')
    await expect(emergency).toBeFocused()
    await expect(emergency).toHaveCSS('outline-style', 'solid')
  })

  test('menu traps focus and closes with Escape', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Abrir menú' })
    await toggle.focus()
    await page.keyboard.press('Enter')
    const menu = page.getByRole('dialog', { name: 'Menú' })
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('Tab')
      expect(await menu.evaluate((element) => element.contains(document.activeElement))).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(toggle).toBeFocused()
  })
})
