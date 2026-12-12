// The audio clock handles note timing. Only the next few notes are queued,
// so toggling music or leaving the page doesn't accumulate a backlog.
let context, wood, bell, flute, timer
let sfx = true,
  music = false
let beat = 0,
  nextBeat = 0,
  lastTap = -1
const effects = new Set()
const score = new Set()

function pluck(group, voice, key, time, length, volume, bend = 1) {
  const osc = context.createOscillator()
  const env = context.createGain()
  const hz = 440 * 2 ** ((key - 69) / 12)
  osc.setPeriodicWave(voice)
  osc.frequency.setValueAtTime(hz * bend, time)
  osc.frequency.exponentialRampToValueAtTime(hz, time + 0.06)
  env.gain.value = 0
  env.gain.setValueAtTime(0, time)
  env.gain.linearRampToValueAtTime(volume, time + (voice === flute ? 0.048 : 0.009))
  env.gain.exponentialRampToValueAtTime(0.0001, time + length)
  osc.connect(env).connect(context.destination)
  const note = { osc, env }
  group.add(note)
  osc.onended = () => {
    osc.disconnect()
    env.disconnect()
    group.delete(note)
  }
  osc.start(time)
  osc.stop(time + length + 0.01)
}

function silence(group) {
  const now = context.currentTime
  for (const { osc, env } of group) {
    if (env.gain.cancelAndHoldAtTime) env.gain.cancelAndHoldAtTime(now)
    else env.gain.cancelScheduledValues(now)
    env.gain.setTargetAtTime(0, now, 0.008)
    osc.stop(now + 0.04)
  }
  group.clear()
}

// Each phrase has a chord and up to six eighth notes. Zero leaves space
// for the fingerpicked strings underneath the melody.
const chords = {
  G: [43, 50, 55, 59, 62],
  D: [42, 50, 54, 57, 62],
  E: [40, 47, 55, 59, 64],
  C: [48, 52, 55, 60, 64],
  A: [45, 52, 57, 60, 64],
  B: [47, 54, 59, 62, 66],
}
const bars = [
  ['G'],
  ['D', 0, 0, 0, 62, 0, 66],
  ['E', 67],
  ['C', 0, 0, 0, 64],
  ['G', 71, 0, 69, 67, 0, 62],
  ['D', 69, 0, 0, 66],
  ['E', 67, 0, 71, 74, 0, 71],
  ['C', 69, 0, 67, 64],
  ['G', 62, 0, 67, 71, 0, 69],
  ['B', 66, 0, 0, 62, 0, 66],
  ['C', 67, 0, 0, 64, 0, 67],
  ['D', 69, 0, 0, 0, 0, 74],
  ['G', 71, 0, 69, 67, 0, 71],
  ['D', 74, 0, 0, 69],
  ['E', 76, 0, 74, 71, 0, 67],
  ['C', 69, 0, 67, 64],
  ['A', 60, 0, 64, 69],
  ['D', 66, 0, 0, 64, 0, 62],
  ['G', 67],
  ['G', 0, 0, 0, 62],
  ['C'],
  ['B', 0, 0, 0, 66],
  ['A', 64],
  ['D'],
  ['C', 64, 0, 67, 72, 0, 71],
  ['B', 71, 0, 0, 67, 0, 62],
  ['A', 64, 0, 67, 69, 0, 64],
  ['D', 66, 0, 0, 62],
  ['C', 67, 0, 72, 76, 0, 74],
  ['B', 71, 0, 0, 67, 0, 71],
  ['A', 69, 0, 0, 64, 0, 67],
  ['D', 66, 0, 64, 62],
  ['G', 67, 0, 0, 71, 0, 74],
  ['E', 76, 0, 0, 71],
  ['C', 72, 0, 71, 67, 0, 64],
  ['D', 66, 0, 0, 69],
  ['G', 67],
  ['E', 0, 0, 0, 64],
  ['C', 60],
  ['D', 62],
]
const picking = [
  [0, 2, 3, 1, 4, 3],
  [0, 3, 4, 1, 2, 3],
  [0, 2, 4, 3, 1, 2],
]

function scheduleMusic() {
  const now = context.currentTime
  nextBeat = Math.max(nextBeat, now + 0.005)
  while (nextBeat < now + 0.18) {
    const bar = Math.floor(beat / 6)
    const part = beat % 6
    const phrase = bars[bar]
    const key = chords[phrase[0]][picking[bar % 3][part]]
    const melody = phrase[part + 1]
    if (part !== 5 || bar % 2 === 0) pluck(score, wood, key, nextBeat, part ? 1.1 : 1.8, part ? 0.021 : 0.045)
    if (melody) pluck(score, flute, melody, nextBeat + 0.014, phrase[part + 2] ? 0.73 : 1.55, 0.033)
    nextBeat += [0.285, 0.274, 0.281][part % 3]
    beat = (beat + 1) % (bars.length * 6)
  }
}

function syncAudio() {
  if (!context) return
  const hidden = document.hidden
  if (hidden || !sfx) silence(effects)
  if (hidden || !music || context.state !== 'running') {
    clearInterval(timer)
    timer = undefined
    silence(score)
  } else if (timer === undefined) {
    nextBeat = 0
    scheduleMusic()
    timer = setInterval(scheduleMusic, 75)
  }
  if (hidden && context.state === 'running') context.suspend().catch(() => {})
}

export function configureAudio(sfxEnabled, musicEnabled) {
  sfx = sfxEnabled
  music = musicEnabled
  syncAudio()
}

export function unlockAudio() {
  if (typeof window === 'undefined' || document.hidden) return
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    try {
      context = new Audio()
    } catch {
      return
    }
    const wave = (...partials) =>
      context.createPeriodicWave(new Float32Array(partials.length + 1), new Float32Array([0, ...partials]))
    wood = wave(1, 0.32, 0.16, 0.09, 0.03)
    bell = wave(1, 0.23, 0.035, 0.09, 0.014, 0.02)
    flute = wave(1, 0.1, 0.06)
    context.onstatechange = syncAudio
    document.addEventListener('visibilitychange', visibility)
  }
  if (context.state !== 'running') context.resume().catch(() => {})
  syncAudio()
}

function visibility() {
  if (document.hidden) syncAudio()
  else unlockAudio()
}

// Note sequence, spacing, decay and peak gain.
const cues = {
  tab: [[74], 0, 0.15, 0.045],
  buy: [[67, 74], 0.065, 0.32, 0.064],
  claim: [[71, 74, 79, 83], 0.085, 0.55, 0.062],
  upgrade: [[62, 67, 71, 74, 79], 0.073, 0.56, 0.06],
  boost: [[64, 67, 71, 74, 76, 79], 0.052, 0.46, 0.059],
  bonus: [[79, 83, 86], 0.063, 0.45, 0.05],
  unlock: [[62, 66, 69, 74, 78, 81], 0.097, 0.7, 0.06],
  travel: [[79, 74, 71, 69, 67, 74], 0.105, 0.73, 0.059],
  win: [[55, 62, 67, 71, 74, 79, 0, 76, 79, 83, 86, 0, 79], 0.14, 1.2, 0.062],
  error: [[59, 55], 0.085, 0.25, 0.044],
}

export function playSound(cue) {
  if (!context || !sfx || document.hidden) return
  const now = context.currentTime
  if (cue === 'tap') {
    if (now - lastTap < 0.095) return
    lastTap = now
    const key = [67, 69, 71, 74][Math.floor(Math.random() * 4)]
    pluck(effects, wood, key, now, 0.195, 0.042, 0.78)
  } else if (Object.hasOwn(cues, cue)) {
    const [keys, spacing, length, volume] = cues[cue]
    const voice = cue === 'error' || cue === 'tab' ? wood : bell
    keys.forEach((key, i) => {
      if (key) pluck(effects, voice, key, now + i * spacing, length, volume, cue === 'boost' ? 0.94 : 1)
    })
  }
}

if (import.meta.hot)
  import.meta.hot.dispose(() => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', visibility)
    if (context) {
      context.onstatechange = null
      context.close()
    }
  })
