import { launch } from './browser.js'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const browser = await launch()
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  page.setDefaultTimeout(4000)
  const problems = []
  page.on('pageerror', (err) => problems.push(err.message))
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) problems.push(req.url())
  })
  await page.context().setOffline(true)
  await page.goto(pathToFileURL('Honeyworks.html').href)
  await page.locator('.buy').first().click()
  assert.equal(await page.locator('.producer-name b').first().textContent(), '2')
  await page.reload()
  await page.waitForSelector('.the-hive')
  assert.equal(await page.locator('.producer-name b').first().textContent(), '2')
  await page.evaluate(() => document.fonts.ready)
  const fonts = await page.evaluate(() => Array.from(document.fonts).map((f) => f.status))
  assert.deepEqual(fonts, ['loaded', 'loaded', 'loaded'])
  assert.deepEqual(problems, [])
  console.log('Offline HTML, local fonts and persistence passed')
} finally {
  await browser.close()
}
