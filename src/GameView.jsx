import React, { memo, useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Settings,
  Volume2,
  VolumeX,
  Hand,
  BookOpen,
  Check,
  LockKeyhole,
  SlidersHorizontal,
  Clock3,
  Pause,
  Sparkles,
  Info,
} from 'lucide-react'
import Meadow from './Meadow.jsx'
import Hive from './Hive.jsx'
import { Art } from './art.jsx'
import { ColoredIcon } from './Icons.jsx'
import {
  fmt,
  maps,
  buildings,
  cost,
  maxBuy,
  rushSeconds,
  chargeSeconds,
  rushFactor,
  badges,
  quests,
  questValue,
  techs,
  upgrades,
  contracts,
  reward,
  active,
} from './engine.js'

const MemoHive = memo(Hive)
export function Resource({ type = 'drop', value, precision = 0, plus = false, className = '' }) {
  return (
    <span className={'resource ' + className}>
      <Art name={type} size={22} />
      {plus && value > 0 ? '+' : ''}
      {fmt(value, precision)}
    </span>
  )
}
export function GoalBar({ value, max }) {
  return (
    <span className="track">
      <span style={{ width: Math.min(100, (value / max) * 100) + '%' }} />
    </span>
  )
}
export function Topbar({ s, r, open, setting }) {
  const alert = badges.some((b, i) => !s.trophies.includes(i) && b[3](s) >= b[4])
  return (
    <header>
      <div className="logo">
        <Art name="bee" size={58} />
        <span>
          <b>Honey</b>works
        </span>
      </div>
      <div className="wallet">
        {[
          ['jar', 'Honey', s.h, r.h],
          ['pollen', 'Pollen', s.p, r.p],
          ['jelly', 'Royal Jelly', s.j, null],
        ].map(([icon, name, value, income], i) => (
          <button
            key={icon}
            className="balance"
            onClick={() => open('stats')}
            title={'View ' + name.toLowerCase() + ' details'}
          >
            <Art name={icon} size={49} />
            <span>
              <span className="balance-name">{name}</span>
              <b>{fmt(value)}</b>
              {income !== null && (
                <small className={income < 0 ? 'negative' : ''}>
                  {income >= 0 ? '+' : ''}
                  {fmt(income, 2)}/s
                </small>
              )}
            </span>
          </button>
        ))}
      </div>
      <div className="utility">
        <button className="round trophy" aria-label="Achievements" onClick={() => open('badges')}>
          <ColoredIcon name="trophy" size={26} />
          {alert && <i className="dot" />}
        </button>
        <button
          className="round mute"
          aria-label={s.prefs.sfx ? 'Mute effects' : 'Enable effects'}
          onClick={() => setting('sfx', !s.prefs.sfx)}
        >
          {s.prefs.sfx ? <Volume2 /> : <VolumeX />}
        </button>
        <button className="round" aria-label="Settings" onClick={() => open('settings')}>
          <Settings />
        </button>
      </div>
    </header>
  )
}
const BeeFlight = memo(function BeeFlight({ extra, queen }) {
  const bees = [
    [28, 33, 6.7, 0, 1.3],
    [70, 32, 7.1, 1, 1.7],
    [23.8, 58, 8, 0, 2.4],
    [75, 58.4, 6.2, 1, 3.8],
    [39, 19.5, 4.7, 0, 2.2],
    [60, 68, 5.3, 1, 0.6],
    [82, 41, 4, 0, 1.1],
    [12, 37, 4.4, 0, 2.6],
    [58, 16, 5.1, 1, 0.9],
  ]
  return (
    <div className="flightfield">
      {bees.slice(0, 5 + extra).map(([x, y, w, flip, t], i) => (
        <div
          className="fly"
          key={i}
          style={{
            width: w + '%',
            left: x + '%',
            top: y + '%',
            animationDelay: -t + 's',
            animationDuration: 4 + t + 's',
          }}
        >
          <div style={{ transform: flip ? 'scaleX(-1)' : '' }}>
            {i < 4 && (
              <svg className="trail" viewBox="0 0 170 85" aria-hidden="true">
                <path
                  d={
                    i % 3 === 0
                      ? 'M2 57 Q35 80 66 64 C130 29 62 -8 57 29 C53 62 124 75 165 35'
                      : 'M8 16 Q71 91 162 44'
                  }
                  stroke="#58422e"
                  opacity=".77"
                  strokeWidth="3.3"
                  strokeDasharray="5 9"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            )}
            <Art name={i === 3 && queen ? 'queen' : 'bee'} size="100%" className="flying-bee" />
          </div>
        </div>
      ))}
    </div>
  )
})
const Motions = memo(function Motions({ boosted }) {
  return (
    <div className={'motes' + (boosted ? ' rush-on' : '')}>
      {Array.from({ length: boosted ? 43 : 18 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 47) % 93) + 3 + '%',
            top: ((i * 19) % 73) + 20 + '%',
            animationDelay: -((i % 10) * 0.55) + 's',
            animationDuration: 2.2 + ((i * 3) % 5) * 0.8 + 's',
          }}
        />
      ))}
    </div>
  )
})
function QuestCard({ s, open }) {
  const q = quests[s.quest]
  if (!q)
    return (
      <button className="floating quest" onClick={() => open('won')}>
        <Art name="queen" />
        <span>
          <b>Honey Crown</b>
          <span>Season {s.season + 1} complete</span>
        </span>
        <ChevronRight />
      </button>
    )
  const [name, goal, key, max] = q
  const n = Math.min(questValue(s, key), max)
  const done = n >= max
  return (
    <button className={'floating quest' + (done ? ' complete' : '')} onClick={() => open('quest')}>
      <Art name="chest" />
      <span className="quest-info">
        <b>{name}</b>
        <span>
          {done
            ? key === 'crown'
              ? 'Ready to crown!'
              : 'Claim your reward!'
            : key === 'crown'
              ? 'Make the royal donation'
              : goal}
        </span>
        {!done && (
          <span className="quest-bar">
            <GoalBar value={n} max={max} />
            {key === 'crown' ? Math.floor(n * 100) + '%' : n + ' / ' + max}
          </span>
        )}
      </span>
      {done ? (
        <span className="check">
          <Check />
        </span>
      ) : (
        <ChevronRight className="quest-arrow" size={19} />
      )}
    </button>
  )
}
export function Scene({ s, open, act, modal }) {
  const hive = useRef(null),
    holdTimer = useRef(),
    clicks = useRef(0)
  const release = () => {
    clearTimeout(holdTimer.current)
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden) release()
    }
    window.addEventListener('blur', release)
    document.addEventListener('visibilitychange', hide)
    return () => {
      release()
      window.removeEventListener('blur', release)
      document.removeEventListener('visibilitychange', hide)
    }
  }, [])
  useEffect(() => {
    if (modal) release()
  }, [modal])
  function tap(x, y) {
    const amount = act('tap')
    if (!hive.current) return
    if (s.prefs.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hive.current.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.035,.952)' },
          { transform: 'scale(.994,1.024)' },
          { transform: 'scale(1)' },
        ],
        { duration: 245, easing: 'ease-out' },
      )
    }
    const label = document.createElement('span')
    label.className = 'harvest-pop'
    label.textContent = '+' + fmt(amount, 1)
    label.style.left = x + Math.sin(clicks.current++ * 2.8) * 25 + 'px'
    label.style.top = y + 'px'
    hive.current.parentNode.appendChild(label)
    setTimeout(() => label.remove(), 950)
  }
  function press(e) {
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const b = e.currentTarget.parentElement.getBoundingClientRect()
    release()
    const pulse = () => {
      tap(e.clientX - b.left, e.clientY - b.top)
      holdTimer.current = setTimeout(pulse, 235)
    }
    pulse()
  }
  const timer = s.rush || s.cool
  const progress = s.rush ? s.rush / rushSeconds(s) : 1 - s.cool / chargeSeconds(s)
  const freshMap = maps.some((map, i) => map.need <= s.total && !s.visited[i])
  return (
    <section className={'scene land-' + s.map + (s.rush ? ' boosted' : '')} aria-label="Hive meadow">
      <Meadow biome={s.map} house={s.counts[2] > 0} mill={s.counts[3] > 0} airship={s.counts[6] > 0} />
      <div className="sunburst" />
      <Motions boosted={!!s.rush} />
      <BeeFlight queen={s.counts[7] > 0} extra={Math.min(4, Math.floor(s.counts[0] / 10))} />
      <div className="harvest">
        <button
          className="the-hive"
          ref={hive}
          aria-label="Harvest honey"
          onPointerDown={press}
          onPointerCancel={release}
          onPointerUp={release}
          onLostPointerCapture={release}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => {
            if (e.detail === 0) tap(hive.current.offsetWidth * 0.5, hive.current.offsetHeight * 0.47)
          }}
        >
          <MemoHive crowned={!!s.cleared} />
        </button>
        {!s.taps && (
          <div className="harvest-hint">
            <Hand size={17} fill="#fff3c9" />
            Tap or hold to harvest
          </div>
        )}
      </div>
      <button className="floating location" onClick={() => open('map')}>
        <ColoredIcon name="map" size={31} />
        {maps[s.map].name}
        <ChevronDown size={19} />
        {freshMap && <i className="dot" />}
      </button>
      <button
        className="floating guide"
        onClick={() => open('guide')}
        aria-label="Field guide"
        title="Field guide"
      >
        <BookOpen size={23} />
      </button>
      {s.counts[2] > 0 && (
        <button
          className="floating guide trails"
          aria-label="Flower trails"
          onClick={() => open('trail')}
          title="Flower trails"
        >
          <Art name="flower" size={30} />
          {!s.solved[s.map] && <i className="dot" />}
        </button>
      )}
      <QuestCard s={s} open={open} />
      <button
        onClick={() => act('rush')}
        className={'rush ' + (s.rush ? 'running' : s.cool ? 'cooling' : 'ready')}
        title={'Honey Rush · ×' + rushFactor(s) + ' production for ' + rushSeconds(s) + ' seconds'}
      >
        <span className="charge" style={{ '--charge': progress * 360 + 'deg' }}>
          <span>
            <ColoredIcon name="bolt" size={51} />
            {!!timer && <b>{Math.ceil(timer)}s</b>}
          </span>
        </span>
        <span className="rush-label">
          {s.rush ? '×' + rushFactor(s) + ' Active' : s.cool ? 'Recharging' : 'Honey Rush'}
        </span>
      </button>
      {s.guest > 0 && (
        <button className="gift" aria-label="Catch flying gift" onClick={() => act('bonus')}>
          <Art name="chest" size={63} />
          <Sparkles size={24} />
        </button>
      )}
    </section>
  )
}

export function Yields({ u, count = 1, detail = false }) {
  return (
    <span className="outputs">
      {u.h > 0 && (
        <span>
          <Resource plus value={u.h * count} precision={2} />
          /s
        </span>
      )}
      {u.p > 0 && (
        <span>
          <Resource plus type="pollen" value={u.p * count} precision={2} />
          /s
        </span>
      )}
      {!!u.use && (
        <span className="consume">
          <Resource type="pollen" value={-u.use * count} precision={2} />
          /s
        </span>
      )}
      {u.paused && !detail && <Pause size={13} fill="currentColor" />}
    </span>
  )
}
function Producer({ i, s, r, batch, act, open }) {
  const b = buildings[i],
    locked = s.total < b.threshold
  const qty = batch === 'Max' ? Math.max(1, maxBuy(s, i)) : batch
  const price = cost(s, i, qty)
  const u = r.units[i]
  return (
    <article className={'producer' + (locked ? ' locked' : '')}>
      <button
        className="producer-info"
        onClick={() => open('producer', i)}
        title={b.about + ' View details'}
        aria-label={'View ' + b.name + ' details, ' + s.counts[i] + ' owned'}
      >
        <Art name={b.art} size={74} />
        <span className="producer-meta">
          <span className="producer-name">
            {b.name}
            <b key={s.counts[i]}>{s.counts[i]}</b>
          </span>
          {locked ? <span className="requirement">Produce {fmt(b.threshold)} honey</span> : <Yields u={u} />}
          {u.use > 0 && !u.paused && s.counts[i] > 0 && r.load < 1 && (
            <small>Low pollen · {Math.floor(r.load * 100)}% speed</small>
          )}
          {active(s, 'auto') && s.auto.buy[i] && <i className="auto-indicator" title="Auto-buy enabled" />}
        </span>
      </button>
      {locked ? (
        <LockKeyhole size={23} className="locked-icon" />
      ) : (
        <button
          className="gold buy"
          disabled={s.h < price}
          onClick={() => act('buy', i, qty)}
          title={price.toLocaleString('en-US') + ' honey'}
          aria-label={'Buy ' + qty + ' ' + b.name + ' for ' + fmt(price) + ' honey'}
        >
          <Resource value={price} />
          {batch === 'Max' && qty > 1 && <small>×{qty}</small>}
        </button>
      )}
    </article>
  )
}
export function Project({ s, i, lab, act }) {
  const [id, name, art, price, pollen, description] = (lab ? techs : upgrades)[i]
  const owned = (lab ? s.lab : s.up).includes(id)
  return (
    <article className={'project' + (owned ? ' owned' : '')}>
      <Art name={art} />
      <div className="project-info">
        <h3>{name}</h3>
        <p>{description}</p>
        {owned ? (
          <span className="learned">
            <Check size={16} /> {lab ? 'Researched' : 'Installed'}
          </span>
        ) : (
          <button
            className={'gold shop-cost' + (lab ? ' purple' : '')}
            onClick={() => act(lab ? 'research' : 'upgrade', i)}
            aria-label={'Buy ' + name}
            disabled={lab ? s.j < price : s.h < price || s.p < pollen}
          >
            <Resource type={lab ? 'jelly' : 'drop'} value={price} className={!lab && s.h < price ? 'short' : ''} />
            {!lab && <Resource type="pollen" value={pollen} className={s.p < pollen ? 'short' : ''} />}
          </button>
        )}
      </div>
    </article>
  )
}
function Orders({ s, act }) {
  return (
    <>
      {contracts.map(([name, art, , , , seconds], i) => {
        const o = s.orders[i]
        return (
          <article className="order" key={name}>
            <div className="row">
              <Art name={art} size={52} />
              <h3>{name}</h3>
              <Resource type="jelly" plus value={reward(s, i)} />
            </div>
            {o.wait > 0 ? (
              <>
                <p className="row">
                  <Clock3 size={18} /> Next order in {Math.ceil(o.wait)}s
                </p>
                <GoalBar value={seconds - o.wait} max={seconds} />
              </>
            ) : (
              <div className="row">
                <Resource value={o.h} className={s.h < o.h ? 'short' : ''} />
                <Resource value={o.p} type="pollen" className={s.p < o.p ? 'short' : ''} />
                <button className="gold" disabled={s.h < o.h || s.p < o.p} onClick={() => act('deliver', i)}>
                  Deliver
                </button>
              </div>
            )}
          </article>
        )
      })}
      <p className="footnote">
        <Info size={16} /> Orders use your honey and pollen. Spend the royal jelly you earn in the Lab.
      </p>
    </>
  )
}
export function Workshop({ s, r, open, act, tab, selectTab }) {
  const [batch, setBatch] = useState(1)
  const list = useRef(null)
  useEffect(() => {
    list.current.scrollTop = 0
  }, [tab])
  const isLab = tab === 'Lab',
    isBuild = tab === 'Build'
  const owned = isLab ? s.lab : s.up,
    all = isLab ? techs : upgrades
  const alerts = [
    false,
    upgrades.some(([id, , , h, p]) => s.h >= h && s.p >= p && !s.up.includes(id)),
    s.orders.some((o) => !o.wait && s.h >= o.h && s.p >= o.p),
    techs.some(([id, , , j]) => s.j >= j && !s.lab.includes(id)),
  ]
  const auto = s.lab.some((id) => ['pulse', 'trade', 'auto'].includes(id))
  return (
    <aside>
      <nav>
        {['Build', 'Upgrades', 'Orders', 'Lab'].map((name, i) => (
          <button key={name} onClick={() => selectTab(name)} aria-pressed={tab === name}>
            <ColoredIcon name={name} />
            {name}
            {alerts[i] && tab !== name && <i className="dot" />}
          </button>
        ))}
      </nav>
      <div className="shop-head">
        <h2>{isBuild ? 'Producers' : isLab ? 'Research' : tab === 'Orders' ? 'Orders' : 'Upgrades'}</h2>
        {auto && (
          <button
            className="automation"
            aria-label="Automation"
            title="Automation settings"
            onClick={() => open('auto')}
          >
            <SlidersHorizontal size={19} />
            {!isBuild && 'Auto'}
          </button>
        )}
        {isBuild ? (
          <div className="batch">
            {[1, 10, 'Max'].map((b) => (
              <button key={b} aria-pressed={batch === b} onClick={() => setBatch(b)}>
                {b === 'Max' ? b : '×' + b}
              </button>
            ))}
          </div>
        ) : (
          <span className="counter">
            {tab === 'Orders' ? s.sales + ' delivered' : owned.length + ' / ' + all.length}
          </span>
        )}
      </div>
      <div className="panels" ref={list} key={tab}>
        {isBuild ? (
          buildings.map((b, i) => <Producer {...{ i, s, r, batch, act, open }} key={i} />)
        ) : tab === 'Orders' ? (
          <Orders s={s} act={act} />
        ) : (
          <>
            {isLab && (
              <p className="footnote">
                <Art name="jelly" size={24} />
                Research lasts across seasons. Earn royal jelly from orders and achievements.
              </p>
            )}
            {all
              .map((a, i) => i)
              .sort((a, b) => +owned.includes(all[a][0]) - +owned.includes(all[b][0]))
              .map((i) => (
                <Project s={s} i={i} key={i} act={act} lab={isLab} />
              ))}
          </>
        )}
      </div>
    </aside>
  )
}
