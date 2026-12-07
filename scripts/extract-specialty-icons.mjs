import { readFile, mkdir, writeFile } from 'node:fs/promises'

const page = JSON.parse(await readFile(new URL('../content/pages/inicio.json', import.meta.url), 'utf8'))
const names = ['cirugia', 'cirugia-bariatrica', 'maternidad', 'radiologia', 'neurocirugia', 'gastroenterologia', 'urologia', 'ortopedia']
const widgets = []
function scan(node) {
  if (node?.attrs?.class?.includes('elementor-widget-jkit_icon_box')) widgets.push(node)
  for (const child of node?.children ?? []) if (typeof child === 'object') scan(child)
}
scan(page.legacy)
const serialize = node => {
  if (!node || typeof node !== 'object') return ''
  if (node.tag === 'path') return `<path d="${node.attrs.d}"/>`
  if (node.tag === 'svg') {
    const viewBox = node.attrs.viewbox ?? '0 0 512 512'
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="#13448c">${(node.children ?? []).map(serialize).join('')}</svg>`
  }
  return (node.children ?? []).map(serialize).join('')
}
const destination = new URL('../public/icons/', import.meta.url)
await mkdir(destination, { recursive: true })
for (const [index, slug] of names.entries()) {
  const svg = serialize(widgets[index])
  if (!svg.startsWith('<svg') || !svg.includes('<path')) throw new Error(`Missing isolated icon: ${slug}`)
  await writeFile(new URL(`${slug}.svg`, destination), svg)
}
