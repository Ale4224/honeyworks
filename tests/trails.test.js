import { test } from 'node:test'
import assert from 'node:assert/strict'
import { trails, follow, turnTile } from '../src/trails.js'
import { newGame, rates, chargeSeconds, reward } from '../src/engine.js'
import { parseSave, serialize } from '../src/save.js'

test('every flower trail can be solved from its initial layout and pays only once', () => {
  let s = newGame()
  assert.equal(turnTile(s, 2), false)
  s.counts[2] = 1
  const charge = chargeSeconds(s),
    productivity = rates(s).h,
    tap = rates(s).tap
  for (const [m, t] of trails.entries()) {
    s.map = m
    const jelly = s.j
    const last = t.n * t.n - 1
    assert.ok(!follow(t, s.tiles[m]).has(last))
    assert.equal(turnTile(s, 0), false)
    for (const i of t.path.slice(1, -1)) {
      for (let clicks = 0; clicks < 3 && !s.solved[m] && s.tiles[m][i] !== t.answer[i]; clicks++) turnTile(s, i)
    }
    assert.ok(s.solved[m])
    assert.equal(turnTile(s, 1), false)
    assert.equal(s.j, jelly + t.jelly)
    s = parseSave(serialize(s))
    assert.ok(follow(t, s.tiles[m]).has(last))
  }
  s.map = 0
  assert.equal(rates(s).tap, tap * 2 * 1.25)
  assert.equal(reward(s, 0), 3)
  assert.equal(chargeSeconds(s), charge - 15)
  assert.equal(rates(s).h, productivity * 1.25)
})
