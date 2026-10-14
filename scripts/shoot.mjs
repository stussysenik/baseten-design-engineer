import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE ?? 'http://localhost:4321'
const OUT = process.env.OUT ?? '/data/baseten-projects/screenshots'
mkdirSync(OUT, { recursive: true })

const routes = [
  ['/', 'home'],
  ['/launch/inference-stack', 'launch'],
  ['/system', 'system'],
  ['/experiment', 'experiment'],
  ['/motion', 'motion'],
  ['/campaign/latency', 'campaign'],
  ['/product/console', 'console'],
]

const executablePath = `${process.env.HOME}/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome`

const browser = await chromium.launch({
  executablePath,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
})

const errors = []

for (const [route, name] of routes) {
  for (const [label, width, height] of [
    ['desktop', 1440, 1000],
    ['mobile', 390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    })
    page.on('pageerror', (e) => errors.push(`[${name}/${label}] ${e.message}`))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${name}/${label}] console: ${m.text()}`)
    })

    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle', timeout: 45000 })
    await page.waitForTimeout(1200)
    // force every scroll-reveal to fire
    await page.evaluate(async () => {
      // `behavior: auto` — the site sets scroll-behavior: smooth, which would
      // turn a fast programmatic pass into one long interrupted animation.
      const step = window.innerHeight * 0.4
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: 'auto' })
        await new Promise((r) => setTimeout(r, 140))
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
      await new Promise((r) => setTimeout(r, 600))
    })
    await page.waitForTimeout(2200)

    const canvasCount = await page.locator('canvas').count()
    await page.screenshot({ path: `${OUT}/${name}-${label}.png` })
    await page.screenshot({ path: `${OUT}/${name}-${label}-full.png`, fullPage: true })
    console.log(`${name}/${label}: canvas=${canvasCount}`)
    await page.close()
  }
}

await browser.close()

if (errors.length) {
  console.log('\n--- PAGE ERRORS ---')
  for (const e of [...new Set(errors)]) console.log(e)
  process.exitCode = 1
} else {
  console.log('\nno page errors')
}
