// Run `node tests/balance.js` after changing the economy. Real game actions only.
// Add --trace to see the primary run action by action.
// A decision models one visit to the controls. Buy several producers at once,
// claim a reward, cross to a meadow, research, upgrade or serve one customer.
import assert from 'node:assert/strict'
import {
  newGame,
  fmt,
  duration,
  maps,
  advance,
  rates,
  buildings,
  cost,
  buy,
  maxBuy,
  upgrades,
  techs,
  quests,
  rush,
  harvest,
  deliver,
  travel,
  upgrade,
  catchGuest,
  claim,
  active,
  badges,
  collectBadge,
  nextSeason,
  crownCost,
} from '../src/engine.js'

const research = ['speed', 'pulse', 'trade', 'light', 'auto', 'power', 'fund', 'swarm', 'efficient', 'time']
const canOrder = (s, i) => {
  const o = s.orders[i]
  return !o.wait && s.h >= o.h && s.p >= o.p
}

function play(s, gifts) {
  const [name, , target, count] = quests[s.quest]
  const winning = target === 'crown'
  if (winning) {
    // At the finish line, pause automatic spending while saving for the crown.
    s.auto.auto = false
    if (s.j >= crownCost[2]) s.auto.trade = false
  }
  if (claim(s)) return 'Claim ' + name
  if (gifts && catchGuest(s)) return 'Catch gift'
  if (rush(s)) return 'Start rush'
  if (typeof target === 'string' && target.startsWith('map') && travel(s, Number(target.at(-1))))
    return 'Travel for quest'
  const destination = maps.findLastIndex((m) => s.total >= m.need)
  if (destination > s.map && travel(s, destination)) return 'Travel to ' + maps[destination].name

  const trophy = badges.findIndex((b, i) => !s.trophies.includes(i) && b[3](s) >= b[4])
  if (trophy >= 0 && collectBadge(s, trophy)) return 'Trophy ' + badges[trophy][0]

  // Don't overspend on research once the last quest is in sight.
  const next = research.find((id) => !s.lab.includes(id))
  const tech = techs.findIndex((row) => row[0] === next)
  if (tech >= 0 && s.quest < quests.length - 2 && upgrade(s, tech, true)) return 'Research ' + next

  if (!active(s, 'trade') && (!winning || s.j < crownCost[2])) {
    const customer = s.orders.findIndex((o, i) => canOrder(s, i))
    if (customer >= 0 && deliver(s, customer)) return 'Order ' + customer
  }
  // Focus the current objective; avoid buying too far in advance.
  if (typeof target === 'number' && s.counts[target] < count) {
    const qty = Math.min(maxBuy(s, target), count - s.counts[target])
    if (qty && buy(s, target, qty)) return 'Build ' + qty + ' ' + buildings[target].name
  }
  const up = upgrades.findIndex((row) => !s.up.includes(row[0]))
  if (up >= 0 && upgrade(s, up)) return 'Upgrade ' + upgrades[up][1]
  if (winning) return

  // Spend a fraction of the bank on producers with a short payback time.
  const r = rates(s)
  const investment = buildings
    .map((b, i) => {
      const price = cost(s, i)
      return { i, price, score: (r.units[i].h + r.units[i].p * 8) / price }
    })
    .filter(({ i, price }) => price <= s.h * 0.3 && s.total >= buildings[i].threshold)
    .sort((a, b) => b.score - a.score)[0]
  if (investment && buy(s, investment.i)) return 'Extra ' + buildings[investment.i].name
}

function simulate(s, period, gifts, trace = false) {
  let prev = 0,
    idle = 0,
    longest = 0
  const checkpoints = []
  while (!s.cleared && s.time < 7200) {
    const stage = s.quest
    const action = play(s, gifts)
    idle = action ? 0 : idle + period
    longest = Math.max(longest, idle)
    if (trace && action) console.log(Math.round(s.time), action, fmt(s.h), fmt(s.p), s.j)
    if (s.quest !== stage) {
      checkpoints.push({
        quest: quests[stage][0],
        time: duration(s.time),
        gap: duration(s.time - prev),
        honey: fmt(s.h),
        pollen: fmt(s.p),
        jelly: s.j,
        hps: fmt(rates(s).h),
        sales: s.sales,
        up: s.up.length,
        lab: s.lab.length,
      })
      prev = s.time
    }
    if (s.cleared) break
    if (!action && s.time < 60 && gifts) harvest(s)
    advance(s, period)
    for (const k of ['h', 'p', 'j', 'total', 'totalP']) assert.ok(Number.isFinite(s[k]) && s[k] >= 0, k)
  }
  console.log(
    `Season ${s.season + 1}, one action per ${period}s, ${gifts ? 'collecting' : 'skipping'} gifts, ${s.taps} taps`,
  )
  console.table(checkpoints)
  console.log(`Clear time ${duration(s.time)}, longest gap without a decision ${duration(longest)}`)
  assert.equal(s.quest, quests.length, 'Campaign stalled on ' + quests[s.quest]?.[0])
}

const primary = newGame()
simulate(primary, 3, true, process.argv.includes('--trace'))
simulate(newGame(), 8, false)
simulate(nextSeason(primary), 3, true)
