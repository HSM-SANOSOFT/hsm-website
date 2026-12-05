import { readdir, readFile, writeFile, stat } from 'node:fs/promises'
import { join, relative } from 'node:path'
import sharp from 'sharp'

const root = new URL('../public/media/', import.meta.url).pathname
async function walk(path) {
  for (const item of await readdir(path, { withFileTypes: true })) {
    const file = join(path, item.name)
    if (item.isDirectory()) { await walk(file); continue }
    if (!/\.(webp|jpg|png)$/i.test(file)) continue
    const oldSize = (await stat(file)).size
    if (oldSize < 300_000) continue
    const input = await readFile(file)
    let result
    try {
      result = await sharp(input, { failOn: 'none' }).resize({ width: 1600, withoutEnlargement: true }).toFormat(file.endsWith('.png') ? 'png' : file.endsWith('.jpg') ? 'jpeg' : 'webp', { quality: 78 }).toBuffer()
    } catch {
      // Leave malformed source images untouched rather than dropping public media.
      continue
    }
    if (result.length < input.length) {
      await writeFile(file, result)
      console.log(`${relative(root, file)} ${Math.round(oldSize / 1024)} → ${Math.round(result.length / 1024)} KB`)
    }
  }
}
await walk(root)
