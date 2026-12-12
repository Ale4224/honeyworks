// North, east, south, west. Corners are 0–3, straight paths are 4–5.
export const ports = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [0, 2],
  [1, 3],
]
export const rotate = (tile) => (tile < 4 ? (tile + 1) % 4 : tile === 4 ? 5 : 4)
function trail(n, route, jelly, perk) {
  const directions = [...route].map((c) => 'URDL'.indexOf(c))
  const steps = [-n, 1, n, -1]
  const path = [0]
  for (const d of directions) path.push(path.at(-1) + steps[d])
  const answer = Array(n * n).fill(-1)
  path.slice(1, -1).forEach((index, i) => {
    const from = (directions[i] + 2) % 4,
      to = directions[i + 1]
    answer[index] = ports.findIndex((pair) => pair.includes(from) && pair.includes(to))
  })
  // Decoy tiles have all the same mechanics as those on the marked solution.
  const initial = answer.map((tile, i) => {
    if (tile < 0) return (i * 37 + 3) % 6
    const turns = (i * 13 + n * 5 + Math.floor(i / n)) % 5
    for (let k = 0; k < turns; k++) tile = rotate(tile)
    return tile
  })
  const start = directions[0],
    end = (directions.at(-1) + 2) % 4
  return { n, path, steps, initial, answer, start, end, jelly, perk }
}
export const trails = [
  trail(4, 'RRDLDDRR', 3, 'Double the honey you get from tapping or holding.'),
  trail(5, 'DDDRUURRDDLDRR', 5, 'Every order earns 1 extra royal jelly.'),
  trail(5, 'RRRRDLLLDDDRRURD', 8, 'Honey Rush recharges 15 seconds sooner.'),
  trail(6, 'DRURRRRDDLDLUULDLLDDDRUURDDRURDR', 12, 'All honey and pollen production increases by 25%.'),
]
export function follow(t, tiles) {
  const { n, steps, start, end } = t
  const lit = new Set([0])
  let at = 0,
    dir = start
  while (true) {
    const x = at % n
    if ((dir === 3 && !x) || (dir === 1 && x === n - 1)) break
    at += steps[dir]
    if (at < 0 || at >= n * n || lit.has(at)) break
    const entry = (dir + 2) % 4
    if (at === n * n - 1) {
      if (entry === end) lit.add(at)
      break
    }
    const next = ports[tiles[at]]
    if (!next.includes(entry)) break
    lit.add(at)
    dir = next[0] === entry ? next[1] : next[0]
  }
  return lit
}
export function turnTile(s, i) {
  const t = trails[s.map],
    tiles = s.tiles[s.map]
  if (s.solved[s.map] || i <= 0 || i >= tiles.length - 1 || s.counts[2] < 1) return false
  tiles[i] = rotate(tiles[i])
  if (follow(t, tiles).has(tiles.length - 1)) {
    s.solved[s.map] = true
    s.j += t.jelly
    if (s.map === 2) s.cool = Math.max(0, s.cool - 15)
  }
  return true
}
