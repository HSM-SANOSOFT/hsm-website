import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

const inventory = [readFileSync('docs/inventory/pages.md', 'utf8'), readFileSync('docs/inventory/doctors.md', 'utf8')].join('\n')
const paths = [...new Set([...inventory.matchAll(/https:\/\/hospitalsantamaria\.com\.ec(\/[^\s|)]*)/g)].map(match => match[1]))].filter(path => !path.includes('{'))
const metadata = new Map([...readFileSync('docs/inventory/seo.md', 'utf8').matchAll(/^\| https:\/\/hospitalsantamaria\.com\.ec(\/[^ |]*) \| ([^|]+) \| ([^|]+) \|/gm)].map(match => [match[1], { title: match[2].trim(), description: match[3].trim() }]))

test('all 82 published URLs respond with canonical metadata', async ({ request }) => {
  expect(paths).toHaveLength(82)
  for (const path of paths) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    const html = await response.text()
    expect(html, path).toContain(`<link rel="canonical" href="https://hospitalsantamaria.com.ec${path}"`)
    expect(html, path).toContain('<title>')
    const expected = metadata.get(path)
    expect(expected || path.includes('/medicos/'), `SEO inventory missing ${path}`).toBeTruthy()
    if (expected && !expected.title.includes('{')) {
      expect(html, `${path} title`).toContain(`<title>${expected.title}</title>`)
      if (expected.description === '—') expect(html, `${path} missing description`).not.toContain('<meta name="description"')
      else expect(html, `${path} description`).toContain(`content="${expected.description}"`)
    }
    if (path.includes('/medicos/')) {
      const record = [...readFileSync('docs/inventory/doctors.md', 'utf8').split('\n')].find(line => line.includes(`https://hospitalsantamaria.com.ec${path} |`))
      const name = record?.split('|')[2]?.trim()
      expect(name, `Doctor name missing for ${path}`).toBeTruthy()
      expect(html, `${path} doctor title`).toContain(`<title>${name} - Hospital Santamaria</title>`)
    }
  }
})

test('published SEO and unpublished description are not fabricated', async ({ request }) => {
  const home = await (await request.get('/')).text()
  expect(home).toContain('El Hospital Santamaria en Guayaquil ofrece atención médica integral')
  const cookies = await (await request.get('/cookies/')).text()
  expect(cookies).toContain('<title>Cookies - Hospital Santamaria</title>')
  expect(cookies).not.toContain('<meta name="description"')
})

test('doctor portrait and contact link render from the source', async ({ request }) => {
  const html = await (await request.get('/encuentra-a-un-medico/medicos/neurocirugia/dr-bano-jimenez-guillermo-david/')).text()
  expect(html).toContain('Staff-Medico.webp')
  expect(html).toContain('href="/contactanos/"')
})

test('the three patient embeds preserve exact src values without entering frames', async ({ request }) => {
  for (const [path, src] of [
    ['/guia-al-paciente-y-visitante/autoadmision/', 'https://hospitalsm.org/sanosoft/has/adm%20admision/autoadmision//'],
    ['/guia-al-paciente-y-visitante/resultados/', 'https://hospitalsm.org/sanosoft/his/LABORATORIO/Resultados_Examenes/#no-back-button'],
    ['/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/', 'https://hospitalsm.org/sanosoft/HAS/ADM%20ADMISION/Formatos_externos/'],
  ]) {
    const html = await (await request.get(path)).text()
    expect(html, path).toContain(`src="${src}"`)
  }
})

test('unknown URLs return 404', async ({ request }) => {
  expect((await request.get('/not-a-published-url/')).status()).toBe(404)
})
