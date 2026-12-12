import { launch } from './browser.js'
import { loadPage } from './screenshot.js'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { trails } from '../src/trails.js'
const browser = await launch()
try {
  const page = await loadPage(browser, 1280, 790)
  const errors = []
  page.setDefaultTimeout(3800)
  page.on('pageerror', (e) => errors.push(e.message))
  const press = (name) => page.getByRole('button', { name, exact: true }).click()
  const byText = (text) => page.getByText(text, { exact: true }).first().click()
  const snap = async (name) => {
    await page.waitForTimeout(300)
    await page.screenshot({ path: '/tmp/bee-' + name + '.png' })
  }
  const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('honeyworks.v1')))
  const wait = async (seconds) => {
    await page.evaluate((seconds) => {
      const last = Date.now
      Date.now = () => last() + seconds * 1000
    }, seconds)
    await page.waitForTimeout(220)
  }
  await page.locator('.the-hive').hover()
  await page.mouse.down()
  await page.waitForTimeout(800)
  await page.mouse.up()
  await page.locator('.rush').click()
  assert.ok((await save()).taps >= 3)
  await wait(6)
  for (let i = 0; i < 4; i++) await page.locator('.buy').first().click()
  await page.locator('.quest').click()
  await snap('quest')
  await press('Claim reward')
  assert.equal((await save()).quest, 1)
  await press('Max')
  await page.locator('.buy').nth(1).click()
  await press('×1')
  await wait(11)
  await page.locator('.buy').nth(2).click()
  await press('Flower trails')
  await press('Show a hint')
  await snap('trail')
  const t = trails[0]
  for (const i of t.path.slice(1, -1)) {
    for (let j = 0; j < 3; j++) {
      const s = await save()
      if (s.tiles[0][i] === t.answer[i] || s.solved[0]) break
      await page.locator('.puzzle button').nth(i).click()
    }
  }
  assert.ok((await save()).solved[0])
  await snap('solved')
  await press('Close')
  await byText('Lab')
  await snap('research')
  await press('Buy Rush clock')
  await press('Close')
  await wait(12)
  await byText('Orders')
  await snap('orders')
  await page.getByText('Deliver', { exact: true }).first().click()
  await byText('Upgrades')
  await snap('upgrades')
  await press('Buy Sticky gloves')
  await press('Settings')
  await page.getByRole('switch', { name: 'Music' }).click()
  const [dl] = await Promise.all([page.waitForEvent('download'), press('Export save')])
  const data = readFileSync(await dl.path())
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'save.json', mimeType: 'application/json', buffer: data })
  await press('Replace current game')
  assert.equal((await save()).prefs.music, true)
  await page.reload()
  await page.waitForSelector('.the-hive')
  await press('Achievements')
  await snap('trophies')
  await press('Close')
  await press('Field guide')
  await press('Back to the hive')
  await page.locator('.balance').first().click()
  await snap('stats')
  await press('Close')
  await page.locator('.producer-info').nth(1).click()
  await snap('detail')
  await press('Close')
  await wait(360)
  await snap('away')
  await press('Back to the meadow')
  await page.locator('.location').click()
  await page.locator('.destination').nth(1).click()
  await snap('lavender')
  await page.setViewportSize({ width: 360, height: 720 })
  await press('Flower trails')
  await snap('trail-small')
  await page.keyboard.press('Escape')
  await press('Settings')
  await byText('Reset all progress')
  await press('Erase everything')
  assert.equal((await save()).quest, 0)
  assert.deepEqual(errors, [])
  console.log('Game UI flow passed')
} finally {
  await browser.close()
}
