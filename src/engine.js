import { trails } from './trails.js'
// The economy is deterministic. Seconds in the meadow and away use the same event clock.
export const buildings = [
  {
    name: 'Worker Bee',
    art: 'bee',
    cost: 15,
    h: 1,
    threshold: 0,
    about: 'Gathers nectar and makes honey. Your first bee is free.',
  },
  {
    name: 'Flower Patch',
    art: 'flower',
    cost: 45,
    p: 0.4,
    threshold: 0,
    about: 'Grows pollen for orders, upgrades and processing.',
  },
  {
    name: 'Bee House',
    art: 'hive',
    cost: 160,
    h: 8,
    threshold: 0,
    about: 'Houses a second team of bees that makes honey.',
  },
  {
    name: 'Honey Mill',
    art: 'windmill',
    cost: 700,
    h: 30,
    use: 0.6,
    threshold: 0,
    about: 'Refines pollen into honey. If pollen runs low, mills and factories share the supply.',
  },
  {
    name: 'Orchard',
    art: 'tree',
    cost: 3200,
    p: 4,
    threshold: 0,
    about: 'A steady supply of pollen to keep your mills turning.',
  },
  {
    name: 'Honey Factory',
    art: 'factory',
    cost: 22000,
    h: 130,
    use: 3,
    threshold: 2500,
    about: 'Bottles honey in bulk using pollen. Uses only as much as you have.',
  },
  {
    name: 'Sky Trader',
    art: 'airship',
    cost: 230000,
    h: 500,
    p: 10,
    threshold: 85000,
    about: 'Travels beyond the meadow to bring back both honey and pollen.',
  },
  {
    name: 'Queen Bee',
    art: 'queen',
    cost: 2700000,
    h: 2400,
    threshold: 1300000,
    about: 'Starts a royal court. Each queen also boosts all pollen production by 5%.',
  },
]
export const maps = [
  {
    name: 'Clover Meadow',
    need: 0,
    art: 'flower',
    perk: 'Home of the honeybees. Harvest by tapping or holding the hive.',
  },
  {
    name: 'Lavender Hills',
    need: 5500,
    art: 'windmill',
    perk: 'Double pollen production. Mills and factories run on half the pollen.',
  },
  {
    name: 'Blossom Grove',
    need: 820000,
    art: 'tree',
    perk: 'Double honey production from the colony, including Honey Rush.',
  },
  {
    name: 'Moonlit Vale',
    need: 42000000,
    art: 'queen',
    perk: 'Twice the honey and pollen. Orders earn 2 extra royal jelly.',
  },
]
// id, display name, image, honey, pollen, effect
export const upgrades = [
  ['gloves', 'Sticky gloves', 'drop', 75, 4, '+3 honey per tap or harvest while holding.'],
  ['dance', 'Waggle dance', 'bee', 135, 10, 'Worker Bees make twice as much honey.'],
  ['seed', 'Heirloom seeds', 'flower', 280, 24, 'Double the pollen from Flower Patches.'],
  ['attic', 'Honeycomb lofts', 'hive', 650, 42, 'Double honey from Bee Houses.'],
  ['scoop', 'Silver dipper', 'jar', 1100, 65, 'Each harvest also gathers 5% of a second of honey production.'],
  ['sails', 'Silk sails', 'windmill', 2400, 95, 'Double honey output from Honey Mills.'],
  ['comb', 'Deep combs', 'comb', 4200, 160, 'All honey production increases by 50%.'],
  ['root', 'Wild roots', 'tree', 38000, 1500, 'Orchards make triple pollen.'],
  ['press', 'Golden gears', 'factory', 145000, 8500, 'Double the output of factories.'],
  ['nectar', 'Rich nectar', 'jar', 620000, 17000, 'All pollen production increases by 75%.'],
  ['hold', 'Wider baskets', 'airship', 2350000, 36000, 'Double both yields from Sky Traders.'],
  [
    'fork',
    'Crystal dipper',
    'drop',
    6500000,
    105000,
    'Each harvest gains another 10% of a second of honey production.',
  ],
  ['crown', 'Velvet throne', 'queen', 26000000, 450000, 'Royal courts produce twice as much honey.'],
  ['garden', 'Star blossoms', 'flower', 73000000, 850000, 'Double pollen from all sources of production.'],
  ['vault', 'Amber vaults', 'comb', 210000000, 1800000, 'Double all honey production.'],
]
// id, name, image, jelly, description
export const techs = [
  ['speed', 'Busy wings', 'bee', 2, 'Permanently boost all honey and pollen production by 25%.'],
  ['pulse', 'Rush clock', 'drop', 3, 'Automatically trigger Honey Rush whenever it recharges.'],
  ['trade', 'Courier guild', 'airship', 5, 'Automatically fill affordable orders. Reserve part of your stock.'],
  ['auto', 'Hive managers', 'hive', 7, 'Hire or build automatically. Choose which producers to buy.'],
  ['light', 'Sun catcher', 'flower', 14, 'Honey Rush lasts 30 seconds and recharges 30 seconds sooner.'],
  ['power', 'Queen’s favor', 'queen', 20, 'Honey Rush multiplies production by 5 instead of 3.'],
  ['efficient', 'Fine filters', 'factory', 10, 'Mills and factories consume 70% less pollen.'],
  ['fund', 'Royal charter', 'chest', 14, 'Earn 50% more royal jelly on every order, rounded up.'],
  ['time', 'Winter stores', 'jar', 15, 'Earn 24 hours of offline progress instead of 8.'],
  ['swarm', 'Golden swarm', 'comb', 45, 'Double honey and pollen from all producers.'],
]
export const quests = [
  ['Busy Bees', 'Own 5 Worker Bees', 0, 5, 65, 0, 0],
  ['In Full Bloom', 'Plant 3 Flower Patches', 1, 3, 155, 0, 0],
  ['Room to Grow', 'Build 2 Bee Houses', 2, 2, 100, 35, 0],
  ['Special Delivery', 'Complete an order', 'orders', 1, 320, 0, 1],
  ['Sweet Science', 'Research a project in the Lab', 'tech', 1, 540, 40, 0],
  ['Turning Sails', 'Build 2 Honey Mills', 3, 2, 1350, 90, 0],
  ['A New Horizon', 'Visit Lavender Hills', 'map1', 1, 2200, 0, 2],
  ['Fruitful Days', 'Grow 3 Orchards', 4, 3, 3800, 200, 0],
  ['Local Favorite', 'Complete 5 orders', 'orders', 5, 8200, 0, 3],
  ['Bottled Gold', 'Build 3 Honey Factories', 5, 3, 14000, 320, 0],
  ['Fine Tuning', 'Buy 7 upgrades', 'upgrades', 7, 24000, 0, 4],
  ['Up and Away', 'Launch a Sky Trader', 6, 1, 44000, 700, 0],
  ['Petal Parade', 'Visit Blossom Grove', 'map2', 1, 80000, 0, 4],
  ['Hive Mind', 'Research 5 Lab projects', 'tech', 5, 170000, 1500, 0],
  ['Her Majesty', 'Welcome a Queen Bee', 7, 1, 250000, 0, 6],
  ['Air Fleet', 'Launch 10 Sky Traders', 6, 10, 530000, 3200, 0],
  ['Full Moon', 'Visit Moonlit Vale', 'map3', 1, 1100000, 0, 8],
  ['Royal Flush', 'Welcome 10 Queen Bees', 7, 10, 1900000, 9500, 0],
  ['Master Beekeeper', 'Buy 14 upgrades', 'upgrades', 14, 5500000, 0, 12],
  ['Royal Guard', 'Own 25 Queen Bees', 7, 25, 85000000, 1350000, 8],
  ['The Honey Crown', 'Donate 750M honey, 15M pollen and 100 jelly', 'crown', 1, 0, 0, 0],
]
export const crownCost = [750e6, 15e6, 100]
export const contracts = [
  ['Maple Bakery', 'jar', 0.95, 0.28, 2, 34],
  ['Bloom Market', 'flower', 0.32, 1.1, 3, 53],
  ['Royal Kitchen', 'chest', 1.45, 0.9, 5, 80],
]
export const fmt = (n, dec = 0) => {
  if (!Number.isFinite(n)) return '0'
  const a = Math.abs(n)
  if (a < 1000)
    return ((Math.sign(n) * Math.floor(a * 10 ** dec + 1e-7)) / 10 ** dec).toLocaleString('en-US', {
      maximumFractionDigits: dec,
    })
  if (a >= 1e30) return n.toExponential(2)
  const k = Math.floor(Math.log10(a) / 3)
  const f = a / 1000 ** k,
    p = f < 10 ? 100 : f < 100 ? 10 : 1
  return (Math.sign(n) * Math.floor(f * p + 1e-7)) / p + ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc'][k]
}
export function duration(seconds) {
  const sec = Math.ceil(seconds),
    m = Math.floor(sec / 60)
  return m >= 60 ? Math.floor(m / 60) + 'h ' + (m % 60) + 'm' : m ? m + 'm ' + (sec % 60) + 's' : sec + 's'
}
export function newGame() {
  return {
    tiles: trails.map((t) => [...t.initial]),
    solved: trails.map(() => false),
    version: 1,
    h: 65,
    p: 0,
    j: 0,
    total: 0,
    totalP: 0,
    taps: 0,
    counts: [1, 0, 0, 0, 0, 0, 0, 0],
    up: [],
    lab: [],
    sales: 0,
    orders: [
      { h: 145, p: 12, wait: 0 },
      { h: 65, p: 35, wait: 0 },
      { h: 460, p: 56, wait: 0 },
    ],
    map: 0,
    visited: [true, false, false, false],
    quest: 0,
    trophies: [],
    time: 0,
    cleared: 0,
    season: 0,
    rush: 0,
    cool: 0,
    guestIn: 30,
    guest: 0,
    caught: 0,
    rushes: 0,
    clock: 0,
    paused: [false, false],
    auto: {
      pulse: true,
      trade: true,
      auto: true,
      buy: [true, true, true, true, true, true, true, true],
      reserve: 50,
    },
    prefs: { sfx: true, music: false, motion: true },
    savedAt: Date.now(),
  }
}
export const rushFactor = (s) => (s.lab.includes('power') ? 5 : 3)
export const rushSeconds = (s) => (s.lab.includes('light') ? 30 : 20)
export const chargeSeconds = (s) => (s.lab.includes('light') ? 60 : 90) - (s.solved[2] ? 15 : 0)
export const offlineLimit = (s) => 3600 * (s.lab.includes('time') ? 24 : 8)
export const milestone = (n) => (n < 10 ? 10 : n < 25 ? 25 : 50 + 50 * Math.floor(n / 50))
export function rates(s) {
  const researched = (id) => s.lab.includes(id),
    has = (id) => s.up.includes(id)
  const common =
    (researched('speed') ? 1.25 : 1) *
    (researched('swarm') ? 2 : 1) *
    (s.rush > 0 ? rushFactor(s) : 1) *
    (1 + s.season * 0.5) *
    (s.solved[3] ? 1.25 : 1)
  const hMult = common * (has('comb') ? 1.5 : 1) * (has('vault') ? 2 : 1) * (s.map >= 2 ? 2 : 1)
  const pMult =
    common *
    (has('nectar') ? 1.75 : 1) *
    (has('garden') ? 2 : 1) *
    (s.map === 1 || s.map === 3 ? 2 : 1) *
    (1 + s.counts[7] * 0.05)
  const millMult = (researched('efficient') ? 0.3 : 1) * (s.map === 1 ? 0.5 : 1)
  let supply = 0,
    demand = 0,
    base = 0,
    processed = 0
  const units = buildings.map((b, i) => {
    const amount = s.counts[i]
    const multiplier = (amount >= 10 ? 2 : 1) * (amount >= 25 ? 2 : 1) * 2 ** Math.floor(amount / 50)
    const boost = has(['dance', 'seed', 'attic', 'sails', 'root', 'press', 'hold', 'crown'][i])
      ? i === 4
        ? 3
        : 2
      : 1
    const h = (b.h || 0) * hMult * multiplier * boost,
      p = (b.p || 0) * pMult * multiplier * boost
    const use = (b.use || 0) * millMult
    const paused = b.use && s.paused[i === 3 ? 0 : 1]
    supply += p * amount
    if (!paused) {
      demand += use * amount
      if (use) processed += h * amount
      else base += h * amount
    }
    return { h, p, use, paused, multiplier }
  })
  const load = demand === 0 || s.p > 1e-7 ? 1 : Math.min(1, supply / demand)
  const h = base + processed * load
  const tap =
    ((has('gloves') ? 4 : 1) * common + h * ((has('scoop') ? 0.05 : 0) + (has('fork') ? 0.1 : 0))) *
    (s.solved[0] ? 2 : 1)
  return { h, p: supply - demand * load, supply, demand, base, processed, load, tap, units }
}

export function cost(s, i, n = 1) {
  const b = buildings[i],
    start = s.counts[i] - (i === 0 ? 1 : 0)
  return Math.ceil(b.cost * 1.15 ** start * ((1.15 ** n - 1) / 0.15) - 1e-8)
}
export function maxBuy(s, i) {
  const b = buildings[i],
    start = s.counts[i] - (i === 0 ? 1 : 0)
  const n = Math.floor(Math.log1p((s.h * 0.15) / (b.cost * 1.15 ** start)) / Math.log(1.15) + 1e-9)
  return Math.max(0, cost(s, i, n) > s.h ? n - 1 : n)
}
export function buy(s, i, n = 1) {
  const price = cost(s, i, n)
  if (n < 1 || !Number.isInteger(n) || s.h < price || s.total < buildings[i].threshold) return false
  s.h -= price
  s.counts[i] += n
  return true
}
export function upgrade(s, index, isLab = false) {
  const [id, , , amount, p] = (isLab ? techs : upgrades)[index]
  const owned = isLab ? s.lab : s.up
  if (owned.includes(id) || (isLab ? s.j < amount : s.h < amount || s.p < p)) return false
  if (isLab) s.j -= amount
  else {
    s.h -= amount
    s.p -= p
  }
  owned.push(id)
  return true
}
export function earn(s, h = 0, p = 0, j = 0) {
  s.h += h
  s.total += h
  s.p += p
  s.totalP += p
  s.j += j
}
export function harvest(s) {
  const amount = rates(s).tap
  earn(s, amount)
  s.taps++
  return amount
}
export function rush(s) {
  if (s.cool > 0 || s.rush > 0) return false
  s.rush = rushSeconds(s)
  s.rushes++
  return true
}
export function catchGuest(s) {
  if (!s.guest) return
  const r = rates(s)
  const bonus = [Math.ceil(r.h * 9) + 35, Math.ceil(r.supply * 10) + 7, s.caught % 3 === 2 ? 2 : 0]
  earn(s, ...bonus)
  s.guest = 0
  s.caught++
  return bonus
}
export function reward(s, i) {
  return Math.ceil(
    (contracts[i][4] + Number(s.solved[1]) + (s.map === 3 ? 2 : 0)) * (s.lab.includes('fund') ? 1.5 : 1),
  )
}
export function deliver(s, i) {
  const o = s.orders[i]
  if (o.wait > 0 || s.h < o.h || s.p < o.p) return false
  s.h -= o.h
  s.p -= o.p
  s.sales++
  s.j += reward(s, i)
  o.wait = contracts[i][5]
  return true
}
function refresh(s, i) {
  const r = rates({ ...s, rush: 0 }),
    [, , h, p] = contracts[i]
  const magnitude = 1 + 0.1 * (((s.sales + 2 * i) % 5) - 2)
  s.orders[i] = {
    h: Math.ceil(Math.max(100, r.h * 12) * h * magnitude),
    p: Math.ceil((Math.max(24, r.supply * 15) * p) / magnitude),
    wait: 0,
  }
}
export const active = (s, id) => s.lab.includes(id) && s.auto[id]
function automate(s) {
  const fraction = 1 - s.auto.reserve / 100
  if (active(s, 'trade')) {
    for (const [i, o] of s.orders.entries()) {
      if (!o.wait && o.h <= s.h * fraction && o.p <= s.p * fraction) deliver(s, i)
    }
  }
  if (active(s, 'auto')) {
    // Prefer a small share of the bank to avoid exhausting all resources on a single purchase.
    const options = buildings
      .map((b, i) => ({ i, price: cost(s, i), b }))
      .filter(({ b, i, price }) => s.auto.buy[i] && b.threshold <= s.total && price <= s.h * fraction * 0.12)
    options.sort((a, b) => a.price / a.b.cost - b.price / b.b.cost)
    if (options.length) buy(s, options[0].i)
  }
}
const countdown = (v, step) => (v - step < 1e-8 ? 0 : v - step)
export function advance(s, seconds, away = false) {
  let dt = seconds
  if (!Number.isFinite(seconds) || seconds <= 0) return
  if (away) {
    s.guest = 0
    s.guestIn = Math.min(s.guestIn, 20)
  }
  while (dt > 1e-8) {
    if (active(s, 'pulse') && !s.rush && !s.cool) rush(s)
    const auto = active(s, 'trade') || active(s, 'auto')
    const step = Math.min(
      dt,
      s.rush || Infinity,
      s.cool || Infinity,
      auto ? 4 - s.clock : Infinity,
      ...s.orders.map((o) => o.wait || Infinity),
    )
    const r = rates(s)
    const used = Math.min(s.p + r.supply * step, r.demand * step)
    const honey = r.base * step + r.processed * (r.demand ? used / r.demand : 0)
    earn(s, honey, r.supply * step)
    s.p = Math.max(0, s.p - used)
    s.time += step
    if (s.rush > 0) {
      s.rush = countdown(s.rush, step)
      if (!s.rush) s.cool = chargeSeconds(s)
    } else s.cool = countdown(s.cool, step)
    s.orders.forEach((o, i) => {
      if (o.wait > 0) {
        o.wait = countdown(o.wait, step)
        if (!o.wait) refresh(s, i)
      }
    })
    if (!away) {
      s.guest = countdown(s.guest, step)
      s.guestIn -= step
      if (s.guestIn <= 0) {
        s.guest = 16
        s.guestIn = 39 + (s.caught % 4) * 3
      }
    }
    s.clock += step
    if (s.clock >= 4 - 1e-9) {
      s.clock = s.clock >= 4 ? s.clock % 4 : 0
      if (auto) automate(s)
    }
    dt -= step
  }
}
export function travel(s, i) {
  if (maps[i].need > s.total || s.map === i) return false
  s.map = i
  s.visited[i] = true
  return true
}
export const questValue = (s, key) => {
  if (typeof key === 'number') return s.counts[key]
  if (key.startsWith('map')) return +s.visited[Number(key.at(-1))]
  if (key === 'crown') return Math.min(1, s.h / crownCost[0], s.p / crownCost[1], s.j / crownCost[2])
  return { orders: s.sales, upgrades: s.up.length, tech: s.lab.length }[key] ?? 0
}
export function claim(s) {
  const q = quests[s.quest]
  if (!q || questValue(s, q[2]) < q[3]) return false
  earn(s, ...q.slice(4))
  s.quest++
  if (s.quest === quests.length) {
    s.h -= crownCost[0]
    s.p -= crownCost[1]
    s.j -= crownCost[2]
    s.cleared = s.time
  }
  return true
}
export function nextSeason(s) {
  if (s.quest < quests.length) return s
  return { ...newGame(), season: s.season + 1, lab: [...s.lab], j: s.j, auto: s.auto, prefs: s.prefs }
}
export const badges = [
  ['Helping Hand', 'Harvest 50 times', 'drop', (s) => s.taps, 50, 1],
  ['Hot Streak', 'Activate 3 Honey Rushes', 'jar', (s) => s.rushes, 3, 2],
  ['Bee Brigade', 'Own 25 Worker Bees', 'bee', (s) => s.counts[0], 25, 2],
  ['Catch of the Day', 'Catch 3 flying gifts', 'chest', (s) => s.caught, 3, 3],
  ['Green Thumb', 'Grow 10K pollen', 'flower', (s) => s.totalP, 1e4, 3],
  ['Local Hero', 'Complete 15 orders', 'airship', (s) => s.sales, 15, 4],
  ['Liquid Gold', 'Make 1M honey', 'comb', (s) => s.total, 1e6, 5],
  ['Globetrotter', 'Visit all four meadows', 'tree', (s) => s.visited.filter(Boolean).length, 4, 6],
  ['Crown Jewels', 'Own 25 Queen Bees', 'queen', (s) => s.counts[7], 25, 10],
]
export function collectBadge(s, i) {
  const [, , , get, target, reward] = badges[i]
  if (s.trophies.includes(i) || get(s) < target) return false
  s.trophies.push(i)
  s.j += reward
  return true
}
