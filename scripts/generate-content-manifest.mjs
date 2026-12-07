import { readdir, readFile, writeFile } from 'node:fs/promises'

const root = new URL('../content/', import.meta.url)

async function collect(folder) {
  const names = (await readdir(new URL(folder + '/', root))).filter(name => name.endsWith('.json')).sort()
  return Promise.all(names.map(async name => {
    const { legacy: _legacy, styles: _styles, ...record } = JSON.parse(await readFile(new URL(`${folder}/${name}`, root), 'utf8'))
    return record
  }))
}

const [pages, doctors, specialties] = await Promise.all([
  collect('pages'), collect('doctors'), readFile(new URL('specialties.json', root), 'utf8').then(JSON.parse)
])
const paths = [...pages, ...doctors].map(record => record.path)
if (new Set(paths).size !== 82) throw new Error(`Expected 82 unique published routes, found ${new Set(paths).size}`)
await writeFile(new URL('../src/app/infrastructure/adapters/content-manifest.ts', import.meta.url),
  `// Generated from local content JSON. Do not edit manually.\nexport const pages = ${JSON.stringify(pages)};\nexport const doctors = ${JSON.stringify(doctors)};\nexport const specialties = ${JSON.stringify(specialties)};\nexport const publishedPaths = ${JSON.stringify(paths)};\n`)
