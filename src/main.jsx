import React, { useEffect, useRef, useState, useReducer } from 'react'
import { createRoot } from 'react-dom/client'
import { Topbar, Scene, Workshop } from './GameView'
import { Dialogs } from './Dialogs'
import { Art } from './art'
import * as E from './engine'
import { turnTile } from './trails'
import { load, resume, persist } from './save'
import { unlockAudio, playSound, configureAudio } from './sound'
import './game.css'
import './panels.css'

const { s: initial, error: loadFailed } = load()
const welcome = resume(initial, (Date.now() - initial.savedAt) / 1000)
function App() {
  const state = useRef(initial)
  const s = state.current
  const [, paint] = useReducer((x) => x + 1, 0)
  const [modal, setModal] = useState(welcome ? { name: 'away', data: welcome } : null)
  const [tab, setTab] = useState('Build')
  const [toast, setToast] = useState(null)
  const [saveFailed, setSaveFailed] = useState(!!loadFailed)
  const timer = useRef()
  function note(text, art = 'bee') {
    clearTimeout(timer.current)
    setToast({ text, art })
    timer.current = setTimeout(() => setToast(null), 2450)
  }
  function save() {
    setSaveFailed(!persist(state.current))
  }
  function open(name, data) {
    playSound('tab')
    setModal(name ? { name, data } : null)
  }
  function selectTab(name) {
    if (tab !== name) playSound('tab')
    setTab(name)
    setModal(null)
  }
  function setting(key, value) {
    s.prefs[key] = value
    configureAudio(s.prefs.sfx, s.prefs.music)
    playSound('tab')
    save()
    paint()
  }
  useEffect(() => {
    configureAudio(s.prefs.sfx, s.prefs.music)
    let then = Date.now(),
      lastSave = then
    const tick = () => {
      if (document.hidden) return
      const now = Date.now(),
        dt = (now - then) / 1000
      then = now
      const current = state.current
      if (dt > 15) {
        const away = resume(current, dt)
        if (away) setModal({ name: 'away', data: away })
      } else E.advance(current, dt)
      if (now - lastSave >= 5000) {
        save()
        lastSave = now
      }
      paint()
    }
    // Keep the last simulated timestamp when a background tab is closed.
    const saveAtTick = () => {
      setSaveFailed(!persist(state.current, then))
    }
    const switchPage = () => {
      if (document.hidden) saveAtTick()
      else tick()
    }
    const id = setInterval(tick, 160)
    document.addEventListener('visibilitychange', switchPage)
    window.addEventListener('pointerdown', unlockAudio, true)
    window.addEventListener('keydown', unlockAudio, true)
    window.addEventListener('pagehide', saveAtTick)
    return () => {
      clearInterval(id)
      clearTimeout(timer.current)
      window.removeEventListener('pagehide', saveAtTick)
      window.removeEventListener('pointerdown', unlockAudio, true)
      window.removeEventListener('keydown', unlockAudio, true)
      document.removeEventListener('visibilitychange', switchPage)
    }
  }, [])
  function act(type, i, n) {
    let cue = 'tab'
    switch (type) {
      case 'tap': {
        const amount = E.harvest(s)
        playSound('tap')
        paint()
        return amount
      }
      case 'buy': {
        const prev = s.counts[i]
        if (!E.buy(s, i, n)) return
        cue = 'buy'
        if (E.milestone(prev) <= s.counts[i]) {
          note(E.buildings[i].name + ' output ×' + E.rates(s).units[i].multiplier, E.buildings[i].art)
          cue = 'unlock'
        }
        break
      }
      case 'rush':
        if (!E.rush(s)) {
          note(s.rush ? 'Honey Rush is active!' : 'Ready in ' + E.duration(s.cool), 'drop')
          return
        }
        cue = 'boost'
        note('×' + E.rushFactor(s) + ' production for ' + E.rushSeconds(s) + 's', 'drop')
        break
      case 'bonus': {
        const gains = E.catchGuest(s)
        if (!gains) return
        note(prizes(gains), 'chest')
        cue = 'bonus'
        break
      }
      case 'claim': {
        const prize = E.quests[s.quest].slice(4)
        if (!E.claim(s)) return
        if (s.quest === E.quests.length) {
          cue = 'win'
          setModal({ name: 'won' })
        } else {
          cue = 'claim'
          note(prizes(prize), 'chest')
          setModal(null)
        }
        break
      }
      case 'deliver': {
        if (!E.deliver(s, i)) return
        cue = 'claim'
        note('+' + E.reward(s, i) + ' royal jelly', 'jelly')
        break
      }
      case 'badge':
        if (!E.collectBadge(s, i)) return
        cue = 'claim'
        break
      case 'upgrade':
      case 'research': {
        const lab = type === 'research'
        if (!E.upgrade(s, i, lab)) return
        const [id, name, art] = (lab ? E.techs : E.upgrades)[i]
        cue = 'upgrade'
        if (lab && ['pulse', 'trade', 'auto'].includes(id)) setModal({ name: 'auto' })
        else note(name + (lab ? ' researched!' : ' installed!'), art)
        break
      }
      case 'tile':
        if (!turnTile(s, i)) return
        cue = s.solved[s.map] ? 'unlock' : 'tap'
        break
      case 'travel':
        if (!E.travel(s, i)) return
        cue = 'travel'
        setModal(null)
        note(E.maps[i].name, E.maps[i].art)
        break
      case 'pause':
        s.paused[i] = !s.paused[i]
        break
      case 'auto':
        s.auto[i] = n
        break
      case 'toggleBuy':
        s.auto.buy[i] = !s.auto.buy[i]
        break
      case 'season':
      case 'reset':
      case 'restore': {
        const fresh = type === 'season' ? E.nextSeason(s) : type === 'restore' ? i : E.newGame()
        configureAudio(fresh.prefs.sfx, fresh.prefs.music)
        state.current = fresh
        setModal(null)
        setTab('Build')
        note(
          type === 'restore'
            ? 'Save imported'
            : type === 'season'
              ? 'Welcome to season ' + (fresh.season + 1)
              : 'Fresh start!',
          'flower',
        )
        cue = 'travel'
        break
      }
    }
    playSound(cue)
    save()
    paint()
  }
  const props = { s, r: E.rates(s), open, act, tab, selectTab, setting, modal }
  return (
    <main className={s.prefs.motion ? '' : 'reduced'}>
      <Topbar {...props} />
      <div className="game">
        <Scene {...props} />
        <Workshop key={s.season} {...props} />
      </div>
      {toast && (
        <div className="toast" role="status">
          <Art name={toast.art} size={29} />
          {toast.text}
        </div>
      )}
      {saveFailed && (
        <span role="alert" className="save-error">
          Save unavailable. Export from Settings.
        </span>
      )}
      {modal && <Dialogs key={modal.name} {...props} />}
    </main>
  )
}
function prizes(values) {
  return values
    .map((n, i) => (n ? '+' + E.fmt(n) + [' honey', ' pollen', ' jelly'][i] : ''))
    .filter(Boolean)
    .join(' · ')
}
createRoot(document.getElementById('root')).render(<App />)
