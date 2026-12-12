import { newGame, advance, offlineLimit, techs, upgrades, quests, badges } from './engine.js'
const key = 'honeyworks.v1'
export function parseSave(text) {
  const value = JSON.parse(text),
    original = newGame()
  const check = (v, template) => {
    if (Array.isArray(template))
      return (
        Array.isArray(v) &&
        (!template.length || (v.length === template.length && template.every((t, i) => check(v[i], t))))
      )
    if (typeof template === 'object') return v && Object.keys(template).every((k) => check(v[k], template[k]))
    if (typeof template === 'number') return Number.isFinite(v) && v >= 0 && v < 1e100
    return typeof v === typeof template
  }
  const integers = [value.map, value.quest, value.season, value.caught, ...value.counts]
  const validIds = (ids, all) =>
    new Set(ids).size === ids.length && ids.every((id) => all.some((t) => t[0] === id))
  if (
    value.version !== original.version ||
    !check(value, original) ||
    !integers.every(Number.isSafeInteger) ||
    value.counts.some((n) => n > 3000) ||
    value.counts[0] < 1 ||
    value.map > 3 ||
    value.quest > quests.length ||
    value.clock >= 4 ||
    value.trophies.some((i) => !Number.isInteger(i) || !badges[i]) ||
    !validIds(value.lab, techs) ||
    !validIds(value.up, upgrades) ||
    value.tiles.flat().some((t) => !Number.isInteger(t) || t > 5) ||
    value.auto.reserve > 100
  )
    throw Error('Invalid Honeyworks save')
  return value
}
export function serialize(s, savedAt = Date.now()) {
  return JSON.stringify({ ...s, savedAt })
}
export function persist(s, savedAt) {
  try {
    localStorage.setItem(key, serialize(s, savedAt))
    return true
  } catch {
    return false
  }
}
export function load() {
  let source
  try {
    source = localStorage.getItem(key)
    if (source) return { s: parseSave(source) }
  } catch {
    // Preserve unrecognized data before allowing a fresh colony to autosave.
    if (source)
      try {
        localStorage.setItem(key + '.recovery', source)
      } catch {}
    return { s: newGame(), error: true }
  }
  return { s: newGame() }
}
export function resume(s, dt) {
  if (dt <= 0) return null
  const seconds = Math.min(dt, offlineLimit(s))
  const { h, p, j, sales } = s
  advance(s, seconds, true)
  return dt >= 60 ? { seconds, h: s.h - h, p: s.p - p, j: s.j - j, sales: s.sales - sales } : null
}
