import test from 'node:test'
import assert from 'node:assert/strict'
import {
  advance,
  buildings,
  buy,
  claim,
  cost,
  crownCost,
  deliver,
  earn,
  maxBuy,
  milestone,
  newGame,
  nextSeason,
  quests,
  rates,
  reward,
  techs,
  upgrade,
  upgrades,
} from '../src/engine.js'
import { parseSave, resume, serialize } from '../src/save.js'

function near(actual, expected) {
  const tolerance = 1e-9 * Math.max(1, Math.abs(expected))
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≈ ${expected}`)
}

test('bulk buying respects whole honey prices at both sides of each boundary', () => {
  for (const [i, building] of buildings.entries()) {
    const s = newGame()
    s.total = building.threshold
    assert.equal(cost(s, i), building.cost)
    for (const n of [1, 10, 25, 50]) {
      const before = s.counts[i]
      const price = cost(s, i, n)
      s.h = price - 0.01
      assert.equal(maxBuy(s, i), n - 1)
      assert.equal(buy(s, i, n), false)
      s.h = price
      assert.equal(maxBuy(s, i), n)
      assert.ok(buy(s, i, n))
      assert.equal(s.h, 0)
      assert.equal(s.counts[i], before + n)
    }
  }
})

test('each milestone doubles output of all existing workers', () => {
  const s = newGame()
  for (const n of [10, 25, 50, 100, 150]) {
    s.counts[0] = n - 1
    assert.equal(milestone(n - 1), n)
    const perBee = rates(s).h / (n - 1)
    s.counts[0]++
    assert.equal(rates(s).h, n * perBee * 2)
  }
})

test('mills use stored pollen, then run at the sustainable rate', () => {
  const s = newGame()
  s.counts[1] = 1
  s.counts[3] = 2
  const { base, processed, demand, supply } = rates(s)
  assert.ok(demand > supply && supply > 0)
  s.p = (demand - supply) * 2
  advance(s, 5)
  near(s.total, base * 5 + processed * (2 + (3 * supply) / demand))
  near(s.p, 0)
  near(rates(s).load, supply / demand)
  s.paused[0] = true
  advance(s, 4)
  near(s.p, supply * 4)
  assert.equal(rates(s).h, base)
})

test('upgrades and research charge once and stack multiplicatively', () => {
  const s = newGame()
  const dance = upgrades.findIndex(([id]) => id === 'dance')
  const speed = techs.findIndex(([id]) => id === 'speed')
  const [, , , h, p] = upgrades[dance],
    j = techs[speed][3]
  const before = rates(s).h
  assert.equal(upgrade(s, speed, true), false)
  earn(s, 2 * h, 2 * p, 2 * j)
  const bank = s.h
  assert.ok(upgrade(s, dance))
  assert.ok(upgrade(s, speed, true))
  assert.equal(upgrade(s, dance), false)
  assert.equal(upgrade(s, speed, true), false)
  assert.deepEqual([s.h, s.p, s.j], [bank - h, p, j])
  assert.equal(rates(s).h, before * 2 * 1.25)
})

test('orders require pollen, pay exactly once, and refresh after the cooldown', () => {
  const s = newGame()
  earn(s, 10000)
  assert.equal(deliver(s, 0), false)
  earn(s, 0, 10000)
  const expected = reward(s, 0)
  assert.ok(deliver(s, 0))
  advance(s, s.orders[0].wait - 0.1)
  assert.equal(deliver(s, 0), false)
  assert.equal(s.j, expected)
  advance(s, 0.1)
  assert.equal(s.orders[0].wait, 0)
  assert.ok(deliver(s, 0))
  assert.equal(s.sales, 2)
})

test('offline progress reproduces live automation through rush and order boundaries', () => {
  const live = newGame()
  live.counts = [25, 25, 25, 14, 10, 10, 10, 10]
  live.lab = techs.map(([id]) => id)
  live.up = upgrades.map(([id]) => id)
  const away = parseSave(serialize(live))
  const report = resume(away, 900)
  for (let i = 0; i < 9000; i++) advance(live, 0.1)
  assert.ok(report.sales > 0 && live.rushes > 1)
  assert.deepEqual(away.counts, live.counts)
  assert.deepEqual([away.j, away.sales, away.rushes], [live.j, live.sales, live.rushes])
  for (const key of ['h', 'p', 'total', 'totalP', 'cool', 'rush']) near(away[key], live[key])
  away.orders.forEach((order, i) => near(order.wait, live.orders[i].wait))
})

test('Winter stores extends offline earnings from eight to twenty-four hours', () => {
  for (const hours of [8, 24]) {
    const s = newGame()
    if (hours === 24) s.lab.push('time')
    const report = resume(s, 48 * 3600)
    assert.equal(report.seconds, hours * 3600)
    assert.equal(report.h, rates(s).h * report.seconds)
  }
})

test('crowning spends the exact donation and new seasons retain research and spare jelly', () => {
  let s = newGame()
  s.lab.push('speed')
  const initialRate = rates(s).h
  for (const season of [1, 2]) {
    s.quest = quests.length - 1
    s.time = 3600
    s.up.push('dance')
    s.counts[0] = 25
    const [h, p, j] = crownCost
    s.h = h - 1
    s.p = p
    s.j = j + 3
    assert.equal(claim(s), false)
    assert.equal(nextSeason(s), s)
    earn(s, 1)
    assert.ok(claim(s))
    assert.equal(claim(s), false)
    assert.deepEqual([s.h, s.p, s.j], [0, 0, 3])
    s = nextSeason(s)
    assert.equal(s.season, season)
    assert.equal(s.j, 3)
    assert.deepEqual(s.lab, ['speed'])
    assert.deepEqual(s.up, [])
    assert.equal(s.quest, 0)
    assert.equal(rates(s).h, initialRate * (1 + 0.5 * season))
  }
})

test('damaged saves are rejected before resuming the simulation', () => {
  const s = newGame()
  assert.throws(() => parseSave('{'))
  for (const patch of [
    { h: -1 },
    { p: NaN },
    { version: -1 },
    { counts: [1] },
    { clock: 4 },
    { map: 99 },
    { quest: quests.length + 1 },
    { orders: [] },
    { up: ['missing'] },
    { lab: ['speed', 'speed'] },
    { auto: { ...s.auto, reserve: 101 } },
  ])
    assert.throws(() => parseSave(JSON.stringify({ ...s, ...patch })), JSON.stringify(patch))
})
