/**
 * Post-build prerender: boot the clean Vite SPA shell for each route,
 * let React render, then save static HTML for crawlers (SEO/GEO).
 */
import { chromium } from 'playwright'
import { createServer } from 'http'
import { readFile, writeFile, mkdir, copyFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { projects } from '../src/data/projects.js'
import { locations } from '../src/data/locations.js'
import { trades } from '../src/data/trades.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(__dirname, '..', 'dist')
const shellPath = path.join(dist, '_spa-shell.html')

const MOONLINE_URL = 'https://vectormoon.co.uk/moonline/'

const routes = [
  '/',
  '/work',
  ...projects.map((p) => `/work/${p.slug}`),
  '/services',
  '/ai',
  '/ai/scorecard',
  '/moonline',
  ...trades.map((tr) => `/web-design-for-${tr.slug}`),
  ...locations.map((l) => `/web-design-${l.slug}`),
  '/pricing',
  '/contact',
  '/privacy-policy',
]

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
}

function contentType(filePath) {
  return MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
}

// Keep the clean Vite shell so later routes don't hydrate on top of a prerendered homepage
await copyFile(path.join(dist, 'index.html'), shellPath)

async function startStaticServer() {
  const server = createServer(async (req, res) => {
    try {
      let urlPath = decodeURIComponent(req.url.split('?')[0])
      // Always serve the SPA shell for document navigations — client router picks the page
      if (urlPath === '/' || !path.extname(urlPath) || urlPath.endsWith('/')) {
        const data = await readFile(shellPath)
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(data)
        return
      }
      const filePath = path.join(dist, urlPath)
      const data = await readFile(filePath)
      res.writeHead(200, { 'Content-Type': contentType(filePath) })
      res.end(data)
    } catch {
      // Asset miss → shell (React may still boot)
      try {
        const data = await readFile(shellPath)
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(data)
      } catch {
        res.writeHead(404)
        res.end('not found')
      }
    }
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address()
  return { server, port }
}

function keepLast(html, pattern) {
  const matches = [...html.matchAll(pattern)]
  if (!matches.length) return html
  const last = matches[matches.length - 1][0]
  html = html.replace(pattern, '')
  return html.replace(/<\/head>/i, `${last}</head>`)
}

function dedupeHead(html) {
  html = keepLast(html, /<title>[\s\S]*?<\/title>/gi)
  html = keepLast(html, /<link[^>]+rel=["']canonical["'][^>]*>/gi)
  html = keepLast(html, /<meta[^>]+name=["']description["'][^>]*>/gi)
  html = keepLast(html, /<meta[^>]+name=["']robots["'][^>]*>/gi)
  html = keepLast(html, /<meta[^>]+property=["']og:title["'][^>]*>/gi)
  html = keepLast(html, /<meta[^>]+property=["']og:url["'][^>]*>/gi)
  html = keepLast(html, /<meta[^>]+property=["']og:description["'][^>]*>/gi)
  return html
}

async function snapshotRoute(browser, base, route) {
  const page = await browser.newPage()
  const url = `${base}${route === '/' ? '/' : route}`
  await page.addInitScript(() => {
    window.__VM_PRERENDER__ = true
  })
  // Only our own HTML/JS is needed to snapshot the DOM: skip third-party
  // requests (Google Fonts etc.) so 'load' fires quickly and builds are fast.
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort())
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForLoadState('load', { timeout: 60000 }).catch(() => {})
  // Wait for route-specific H1 (confirms React painted the right page)
  await page.waitForSelector('h1', { timeout: 15000 })
  // Homepage hero uses a scramble animation — wait until final copy is stable for SEO HTML
  if (route === '/') {
    await page.waitForFunction(
      () => document.querySelector('h1')?.textContent?.includes('Websites engineered'),
      { timeout: 15000 },
    ).catch(() => console.warn('  homepage hero text wait timed out; continuing'))
  }
  await page.waitForTimeout(300)
  let html = await page.content()
  await page.close()
  return dedupeHead(html)
}

async function writeGitHubPagesRedirect({ fromDir, toUrl, title }) {
  const html = `<!doctype html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="robots" content="noindex, nofollow" />
    <link rel="canonical" href="${toUrl}" />
    <meta http-equiv="refresh" content="0;url=${toUrl}" />
    <script>location.replace(${JSON.stringify(toUrl)})</script>
  </head>
  <body>
    <p>This page has moved to <a href="${toUrl}">${toUrl}</a>.</p>
  </body>
</html>
`
  const outDir = path.join(dist, fromDir)
  await mkdir(outDir, { recursive: true })
  const outFile = path.join(outDir, 'index.html')
  await writeFile(outFile, html, 'utf8')
  console.log('  →', path.relative(dist, outFile), `(redirect to ${toUrl})`)
}

const { server, port } = await startStaticServer()
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const base = `http://127.0.0.1:${port}`

for (const route of routes) {
  console.log('Prerender', route)
  const html = await snapshotRoute(browser, base, route)
  const outDir = route === '/' ? dist : path.join(dist, route.slice(1))
  await mkdir(outDir, { recursive: true })
  const outFile = route === '/' ? path.join(dist, 'index.html') : path.join(outDir, 'index.html')
  await writeFile(outFile, html, 'utf8')
  console.log('  →', path.relative(dist, outFile))
}

// Real 404.html for GitHub Pages (unknown paths) — NotFound content, noindex,
// no homepage canonical, still includes the SPA so client routing can hydrate.
console.log('Prerender 404')
let notFoundHtml = await snapshotRoute(browser, base, '/__prerender-404__')
notFoundHtml = notFoundHtml.replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, '')
notFoundHtml = notFoundHtml.replace(/<meta[^>]+property=["']og:url["'][^>]*>/gi, '')
if (!/noindex/i.test(notFoundHtml) || !/Page not found/i.test(notFoundHtml)) {
  await browser.close()
  server.close()
  throw new Error('404 prerender did not produce a noindex Page not found document')
}
await writeFile(path.join(dist, '404.html'), notFoundHtml, 'utf8')
console.log('  → 404.html')

// Static redirect that works on GitHub Pages (no vercel.json / _redirects support).
console.log('Write /ai-receptionist/ redirect')
await writeGitHubPagesRedirect({
  fromDir: 'ai-receptionist',
  toUrl: MOONLINE_URL,
  title: 'MoonLine AI Receptionist | VectorMoon',
})

await browser.close()
server.close()
console.log('Prerender complete')
