import { readFile, readdir, writeFile, mkdtemp, rm } from 'node:fs/promises'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { spawn, execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createServer } from 'node:net'
import { createHash } from 'node:crypto'
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import pixelmatch from 'pixelmatch'

const exec = promisify(execFile)
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const widths = [375, 768, 1440]

export function parseArgs(args) {
  if (args.length === 1 && args[0] && !args[0].startsWith('--')) return { baseRef: args[0], element: null }
  if (args.length === 3 && args[0] && args[1] === '--element' && args[2] && !args[2].startsWith('--')) return { baseRef: args[0], element: args[2] }
  throw new Error('Usage: node scripts/visual-diff.mjs <baseRef> [--element <selector>]')
}

export function reportDestination(element) {
  return element
    ? { path: 'docs/parity/site-shell-diff.md', title: 'Site shell: content only' }
    : { path: 'docs/parity/styles-into-components-diff.md', title: 'Component-owned styles' }
}

export function resolvePriorityPaths(priority, pages, doctors) {
  const catalog = [...pages, ...doctors]
  const seen = new Set()
  const paths = new Set()
  return priority.map(({ slug }) => {
    if (seen.has(slug)) throw new Error(`Duplicate priority slug: ${slug}`)
    seen.add(slug)
    const matches = catalog.filter(record => record.slug === slug)
    if (!matches.length) throw new Error(`Missing priority slug: ${slug}`)
    if (matches.length !== 1) throw new Error(`Ambiguous priority slug: ${slug}`)
    const path = matches[0].path
    if (!path?.startsWith('/') || paths.has(path)) throw new Error(`Duplicate or invalid published path for ${slug}`)
    paths.add(path)
    return { slug, path }
  })
}

export function diffPixelRatio(before, after, width, height, threshold = 0.1) {
  if (before.length !== after.length || before.length !== width * height * 4) throw new Error('RGBA dimensions do not match')
  const pixels = pixelmatch(before, after, null, width, height, { threshold })
  return { pixels, ratio: pixels / (width * height) }
}

export function reportRow({ slug, path, width, before, after, pixels, ratio, error }) {
  const verdict = error ? `FAIL: ${error}` : pixels === 0 && before?.width === after?.width && before?.height === after?.height ? 'PASS' : 'FAIL'
  return `| ${slug} | ${path} | ${width} | ${before?.width ?? '—'}×${before?.height ?? '—'} | ${after?.width ?? '—'}×${after?.height ?? '—'} | ${pixels ?? '—'} | ${ratio === undefined ? '—' : ratio.toFixed(6)} | ${verdict} |`
}

export function imagesToDecode(images) {
  return [...images].filter(image => image.loading !== 'lazy' || image.complete)
}

export function safeError(message) {
  return String(message).replace(/\/[^\s;|]+/g, '[local path]').replace(/patient=[^\s;|]+/gi, '[redacted]').replaceAll('|', '/').slice(0, 400)
}

export function assertDistinctBuilds(baseSha, currentSha, baseBuild, currentBuild) {
  if (baseSha === currentSha) throw new Error('Cannot compare the same commit to itself')
  if (baseBuild === currentBuild) throw new Error('Cannot compare the same build artifacts')
}

export function assertVisualParity(rows, path) {
  if (rows.some(row => !row.endsWith('| PASS |'))) throw new Error(`Visual difference detected; see ${path}`)
}

async function buildFingerprint(cwd) {
  const folder = join(cwd, 'dist/hsm-website/browser')
  const names = (await readdir(folder)).filter(name => /\.(css|js)$/.test(name)).sort()
  if (!names.length) throw new Error('Browser build has no CSS or JS artifacts')
  const hash = createHash('sha256')
  for (const name of names) hash.update(await readFile(join(folder, name)))
  return hash.digest('hex')
}

async function records(folder) {
  const base = join(root, 'content', folder)
  const files = (await readdir(base)).filter(file => file.endsWith('.json'))
  return Promise.all(files.map(async file => ({ ...JSON.parse(await readFile(join(base, file), 'utf8')), slug: file.slice(0, -5) })))
}

async function run(command, args, cwd) {
  try {
    await exec(command, args, { cwd, maxBuffer: 8 * 1024 * 1024 })
  } catch (error) {
    throw new Error(`${command} ${args.join(' ')} failed: ${String(error.stderr || error.message).slice(-1600)}`)
  }
}

async function availablePort() {
  const server = createServer()
  return new Promise((resolvePort, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port
      server.close(() => resolvePort(port))
    })
  })
}

async function startServer(cwd) {
  const port = await availablePort()
  const child = spawn(process.execPath, [join(cwd, 'dist/hsm-website/server/server.mjs')], {
    cwd, env: { ...process.env, PORT: String(port) }, stdio: ['ignore', 'pipe', 'pipe'], detached: true,
  })
  const base = `http://127.0.0.1:${port}`
  let failure = ''
  child.stderr.on('data', chunk => { failure = (failure + chunk.toString()).slice(-1000) })
  try {
    for (let attempt = 0; attempt < 90; attempt++) {
      if (child.exitCode !== null) throw new Error(`Server exited: ${failure}`)
      try { if ((await fetch(base)).ok) return { child, base } } catch { /* not listening yet */ }
      await new Promise(done => setTimeout(done, 200))
    }
    throw new Error(`Server startup timed out: ${failure}`)
  } catch (error) {
    await stopServer({ child })
    throw error
  }
}

async function stopServer(server) {
  if (!server?.child || server.child.exitCode !== null) return
  const child = server.child
  try { process.kill(-child.pid, 'SIGTERM') } catch { /* already exited */ }
  await Promise.race([new Promise(done => child.once('exit', done)), new Promise(done => setTimeout(done, 3000))])
  if (child.exitCode === null) {
    try { process.kill(-child.pid, 'SIGKILL') } catch { /* already exited */ }
  }
}

async function capture(browser, base, path, width, element) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 })
  try {
    // Block navigation into all child frames, including the three patient embeds.
    await page.route('**/*', route => route.request().isNavigationRequest() && route.request().frame() !== page.mainFrame() ? route.abort() : route.continue())
    const response = await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 30000 })
    if (response?.status() !== 200) throw new Error(`Local route ${path} returned ${response?.status()}`)
    await page.addStyleTag({ content: `*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } ${element ? '.social-rail, .whatsapp-float { visibility: hidden !important; }' : ''}` })
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].filter(image => image.loading !== 'lazy' || image.complete).map(image => image.decode().catch(() => {})))
    })
    await page.waitForLoadState('networkidle', { timeout: 7000 }).catch(() => {})
    if (element) return await page.locator(element).first().screenshot({ animations: 'disabled' })
    return await page.screenshot({ fullPage: true, animations: 'disabled' })
  } finally {
    await page.close()
  }
}

async function rawPadded(png, width, height) {
  const meta = await sharp(png).metadata()
  if (meta.width !== width) throw new Error(`Screenshot width ${meta.width} differs from viewport ${width}`)
  const { data } = await sharp(png).flatten({ background: '#fff' }).extend({ top: 0, bottom: height - meta.height, left: 0, right: 0, background: '#fff' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  return data
}

async function main() {
  const { baseRef, element } = parseArgs(process.argv.slice(2))
  // Resolve the base before creating any directories or building anything.
  const { stdout: baseSha } = await exec('git', ['rev-parse', '--verify', `${baseRef}^{commit}`], { cwd: root })
  const { stdout: headSha } = await exec('git', ['rev-parse', 'HEAD'], { cwd: root })
  const [priority, pages, doctors] = await Promise.all([
    readFile(join(root, 'docs/parity/priority-measurements.json'), 'utf8').then(JSON.parse), records('pages'), records('doctors'),
  ])
  const routes = resolvePriorityPaths(priority, pages, doctors)
  if (routes.length !== 13) throw new Error(`Expected 13 routes, got ${routes.length}`)
  assertDistinctBuilds(baseSha.trim(), headSha.trim(), null, undefined)
  const scratch = await mkdtemp(join(process.env.TMPDIR || '/root/scratch/tmp/opencode' || tmpdir(), 'hsm-visual-'))
  const checkout = join(scratch, 'base')
  const destination = reportDestination(element)
  const reportPath = join(root, destination.path)
  let worktreeAdded = false
  let browser
  let oldServer
  let newServer
  const rows = []
  let baseBuild = 'not built', currentBuild = 'not built'
  let failure
  try {
    await run('git', ['worktree', 'add', '--detach', checkout, baseSha.trim()], root)
    worktreeAdded = true
    await run('pnpm', ['install', '--frozen-lockfile'], checkout)
    await run('pnpm', ['build'], checkout)
    await run('pnpm', ['build'], root)
    baseBuild = await buildFingerprint(checkout)
    currentBuild = await buildFingerprint(root)
    assertDistinctBuilds(baseSha.trim(), headSha.trim(), baseBuild, currentBuild)
    oldServer = await startServer(checkout)
    newServer = await startServer(root)
    browser = await chromium.launch()
    for (const { slug, path } of routes) {
      for (const width of widths) {
        try {
          const [oldPng, newPng] = await Promise.all([capture(browser, oldServer.base, path, width, element), capture(browser, newServer.base, path, width, element)])
          const [before, after] = await Promise.all([sharp(oldPng).metadata(), sharp(newPng).metadata()])
          const height = Math.max(before.height, after.height)
          const [oldData, newData] = await Promise.all([rawPadded(oldPng, width, height), rawPadded(newPng, width, height)])
          rows.push(reportRow({ slug, path, width, before, after, ...diffPixelRatio(oldData, newData, width, height) }))
        } catch (error) {
          rows.push(reportRow({ slug, path, width, error: safeError(error.message) }))
          throw error
        }
      }
    }
  } catch (error) {
    failure = error
  } finally {
    await browser?.close()
    await Promise.all([stopServer(oldServer), stopServer(newServer)])
    if (worktreeAdded) {
      try { await run('git', ['worktree', 'remove', '--force', checkout], root) } catch (error) { failure ??= error }
    }
    await rm(scratch, { recursive: true, force: true })
    const passes = rows.filter(row => row.endsWith('| PASS |')).length
    const summary = `# ${destination.title}: base vs current\n\n- Base: \`${baseSha.trim()}\` (independent checkout; build SHA-256: \`${baseBuild}\`)\n- Current: \`${headSha.trim()}\` (current worktree; build SHA-256: \`${currentBuild}\`)\n- ${element ? `First matching \`${element}\` element` : 'Full-page'} captures, viewport height 900; widths 375, 768, 1440; animations disabled; child-frame navigation blocked.${element ? ' Floating shell overlays (social rail and WhatsApp) hidden in both captures.' : ''}\n- Native RGBA pixelmatch threshold 0.1, shorter screenshot padded white; any changed pixel or dimension fails. No patient iframe contents inspected.\n- Result: **${passes}/${routes.length * widths.length} PASS**${failure ? `; capture/build error: ${safeError(failure.message)}` : ''}.\n\n| Slug | Public path | Width | Base dimensions | Current dimensions | Different pixels | Ratio | Verdict |\n| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |\n${rows.join('\n')}\n`
    await writeFile(reportPath, summary)
    console.log(`Visual comparison: ${passes}/${routes.length * widths.length} PASS; report: ${destination.path}`)
  }
  if (failure) throw failure
  assertVisualParity(rows, destination.path)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error); process.exitCode = 1 })
}
