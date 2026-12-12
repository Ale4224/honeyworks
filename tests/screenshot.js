import { launch } from './browser.js'
export async function loadPage(browser, w = 1440, h = 900) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  page.on('pageerror', console.log)
  page.on('console', (m) => {
    if (m.type() === 'error') console.log(m.text())
  })
  await page.route('http://game.test/**', async (route) => {
    const url = new URL(route.request().url()),
      path = url.pathname === '/' ? '/index.html' : url.pathname
    await route.fulfill({ path: 'dist' + path })
  })
  await page.goto('http://game.test')
  await page.waitForSelector('.the-hive', { timeout: 3500 })
  await page.evaluate(() => document.fonts.ready)
  return page
}
if (process.argv[1].endsWith('screenshot.js')) {
  const browser = await launch()
  const viewports = process.argv.slice(2)
  for (const size of viewports.length ? viewports : ['1440x900', '1280x720', '390x844']) {
    const page = await loadPage(browser, ...size.split('x').map(Number))
    await page.waitForTimeout(1000)
    await page.screenshot({ path: '/tmp/honey' + size + '.png' })
    await page.close()
  }
  await browser.close()
}
