import assert from 'node:assert/strict'
import { launch } from './browser.js'
import { loadPage } from './screenshot.js'
import { newGame, techs, upgrades, quests } from '../src/engine.js'
const browser = await launch()
const page = await loadPage(browser, 1280, 780)
const fixture = newGame()
Object.assign(fixture, {
  h: 845918346,
  p: 24573422,
  j: 244,
  total: 7854857845,
  totalP: 83341952,
  counts: [124, 96, 65, 56, 52, 30, 22, 10],
  up: upgrades.map((v) => v[0]),
  lab: techs.map((v) => v[0]),
  map: 3,
  visited: [true, true, true, true],
  quest: quests.length - 1,
  guestIn: 2000,
  taps: 124,
})
await page.addInitScript((s) => {
  localStorage.setItem('honeyworks.v1', JSON.stringify(s))
}, fixture)
await page.reload()
await page.waitForSelector('.the-hive')
async function shot(name) {
  await page.waitForTimeout(300)
  await page.screenshot({ path: '/tmp/bee-' + name + '.png' })
}
await shot('late')
await page.locator('.automation').click()
await shot('auto')
await page.keyboard.press('Escape')
await page.locator('.location').click()
await shot('map')
await page.keyboard.press('Escape')
for (let w of [
  320, 360, 375, 390, 430, 480, 600, 700, 780, 840, 900, 930, 980, 1024, 1130, 1152, 1170, 1260, 1366, 1440, 1600,
]) {
  await page.setViewportSize({ width: w, height: w < 600 ? 740 : 820 })
  const m = await page.evaluate(() => {
    let over = []
    for (let n of document.querySelectorAll('header,.game,.panels,.producer,.balance,.shop-head,.producer-info')) {
      if (n.scrollWidth > n.clientWidth + 3) over.push(n.className + ':' + n.scrollWidth + '>' + n.clientWidth)
    }
    return over
  })
  assert.deepEqual(m, [], 'Horizontal overflow at ' + w + 'px ' + m.join(', '))
  if ([320, 390, 930, 1152].includes(w)) await shot('late' + w)
}
await page.setViewportSize({ width: 390, height: 844 })
await page.locator('.quest').click()
await shot('crown')
await page.getByText('Donate & crown the queen').click()
await shot('won')
await page.getByText('Start next season').click()
await page.getByText('Begin new season').click()
await shot('restart')
const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('honeyworks.v1')))
assert.equal(saved.season, 1)
assert.ok(saved.lab.includes('trade'))
assert.equal(saved.quest, 0)
console.log('Responsive layout, coronation and new season passed')
await browser.close()
