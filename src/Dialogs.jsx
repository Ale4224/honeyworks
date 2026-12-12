import React, { useEffect, useRef, useState } from 'react'
import {
  X,
  Check,
  LockKeyhole,
  ChevronRight,
  Download,
  Upload,
  RotateCcw,
  Volume2,
  Music2,
  Sparkles,
  MapPin,
  Play,
  Pause,
  Lightbulb,
} from 'lucide-react'
import { Art } from './art'
import { Resource, GoalBar, Yields } from './GameView'
import * as E from './engine'
import { trails, ports, follow } from './trails'
import { parseSave, serialize } from './save'
const { fmt, duration } = E
const units = ['drop', 'pollen', 'jelly']
function Prizes({ values }) {
  return (
    <div className="prizes">
      {values.map((n, i) => (n ? <Resource value={n} key={i} plus type={units[i]} /> : null))}
    </div>
  )
}
function Switch({ label, checked, onChange }) {
  return (
    <button
      role="switch"
      aria-label={label}
      aria-checked={checked}
      className="switch"
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  )
}
function Goal({ s, act, open, selectTab }) {
  const [name, goal, key, max, ...rewards] = E.quests[s.quest]
  const n = Math.min(E.questValue(s, key), max)
  const isMap = typeof key === 'string' && key.startsWith('map')
  const last = key === 'crown'
  const destination = { orders: 'Orders', upgrades: 'Upgrades', tech: 'Lab' }[key] || 'Build'
  const jump = () => {
    if (isMap) open('map')
    else {
      selectTab(destination)
      if (typeof key === 'number')
        requestAnimationFrame(() =>
          document.querySelectorAll('.producer')[key]?.scrollIntoView({ block: 'nearest' }),
        )
    }
  }
  return (
    <div className="quest-dialog">
      <Art name={last ? 'queen' : 'chest'} size={105} />
      <h2>{name}</h2>
      <p>{goal}</p>
      {!last ? (
        <>
          <div className="row">
            <GoalBar value={n} max={max} />
            {n} / {max}
          </div>
          <h4>Reward</h4>
          <Prizes values={rewards} />
        </>
      ) : (
        <div className="bill">
          {E.crownCost.map((cost, i) => {
            const value = [s.h, s.p, s.j][i]
            return (
              <div key={i} className="row">
                <Resource value={Math.min(cost, value)} type={units[i]} /> / {fmt(cost)}
                <GoalBar value={value} max={cost} />
              </div>
            )
          })}
          <p>
            Pause automatic purchases if you need to save up. Donating crowns your queen and completes this season.
          </p>
        </div>
      )}
      {n === max ? (
        <button className="gold wide" onClick={() => act('claim')}>
          {last ? 'Donate & crown the queen' : 'Claim reward'}
        </button>
      ) : !last ? (
        <button className="gold wide" onClick={jump}>
          {isMap ? 'Open map' : 'Go to ' + destination}
          <ChevronRight size={17} />
        </button>
      ) : (
        <button className="plain wide" onClick={() => open(null)}>
          Keep gathering
        </button>
      )}
    </div>
  )
}
function ProducerDetails({ s, r, act, i }) {
  const u = r.units[i],
    b = E.buildings[i],
    amount = s.counts[i]
  const next = E.milestone(amount)
  return (
    <>
      <div className="detail-heading">
        <Art name={b.art} size={86} />
        <div>
          <h3>{amount} owned</h3>
          <Yields u={u} detail />
        </div>
      </div>
      <p>{b.about}</p>
      {amount > 0 && (
        <div className="row summary">
          <b>Total output</b>
          {u.paused ? 'Paused' : <Yields u={u} count={amount * (u.use ? r.load : 1)} detail />}
        </div>
      )}
      {u.use > 0 && amount > 0 && (
        <button className="plain" onClick={() => act('pause', i === 3 ? 0 : 1)}>
          {u.paused ? <Play size={16} /> : <Pause size={16} />}
          {u.paused ? 'Resume' : 'Pause'} processing
        </button>
      )}
      <div className="row">
        Next milestone{' '}
        <strong>
          {amount} / {next}
        </strong>
      </div>
      <GoalBar value={amount} max={next} />
      <p>
        At {next} owned, each {b.name} makes twice as much. The current multiplier is ×{fmt(u.multiplier)}.
      </p>
      {s.total >= b.threshold ? (
        <button className="gold wide" disabled={s.h < E.cost(s, i)} onClick={() => act('buy', i, 1)}>
          Buy one <Resource value={E.cost(s, i)} />
        </button>
      ) : (
        <div>
          <p>Unlocks at {fmt(b.threshold)} honey earned this season.</p>
          <GoalBar value={s.total} max={b.threshold} />
        </div>
      )}
    </>
  )
}
function Map({ s, act, open }) {
  return (
    <>
      <p>Travel for free and keep your entire colony. Only the current meadow’s bonus applies.</p>
      {s.counts[2] > 0 && (
        <button className="plain wide" onClick={() => open('trail')}>
          <Art name="flower" size={27} />
          Flower trails · {s.solved.filter(Boolean).length} / 4<ChevronRight size={16} />
        </button>
      )}
      {E.maps.map(({ need, art, name, perk }, i) => {
        const locked = need > s.total,
          current = i === s.map
        return (
          <button
            className={'destination' + (current ? ' here' : '')}
            key={i}
            disabled={current || locked}
            onClick={() => act('travel', i)}
          >
            <Art name={art} size={56} />
            <span>
              <b>{name}</b>
              <span>{perk}</span>
              {locked && (
                <>
                  <strong>
                    {fmt(s.total)} / {fmt(need)} honey earned
                  </strong>
                  <GoalBar value={s.total} max={need} />
                </>
              )}
            </span>
            {current ? <MapPin size={22} /> : locked ? <LockKeyhole size={21} /> : <ChevronRight size={20} />}
          </button>
        )
      })}
    </>
  )
}
function Stats({ s, r, selectTab }) {
  return (
    <>
      <div className="stats">
        <div>
          <Art name="jar" size={40} />
          <strong>Honey</strong>
          <Resource value={s.h} precision={1} />
        </div>
        <div>
          Each harvest<strong>{fmt(r.tap, 2)}</strong>
        </div>
        <div>
          Production<strong>+{fmt(r.h, 2)}/s</strong>
        </div>
        <div>
          Total earned<strong>{fmt(s.total)}</strong>
        </div>
        <div>
          <Art name="pollen" size={40} />
          <strong>Pollen</strong>
          <Resource value={s.p} type="pollen" precision={1} />
        </div>
        <div>
          Growing<strong>+{fmt(r.supply, 2)}/s</strong>
        </div>
        <div>
          Processing<strong>−{fmt(r.demand * r.load, 2)}/s</strong>
        </div>
        <div>
          Mills & factories<strong>{r.demand ? fmt(r.load * 100, 1) + '% speed' : 'Idle'}</strong>
        </div>
        <div>
          <Art name="jelly" size={40} />
          <strong>Royal jelly</strong>
          <Resource value={s.j} type="jelly" />
        </div>
        <div>
          Orders delivered<strong>{s.sales}</strong>
        </div>
        <div>
          Season {s.season + 1} · {duration(s.time)}
          <strong>×{1 + s.season * 0.5} output</strong>
        </div>
      </div>
      <p>
        Honey buys producers. Spend honey and pollen on upgrades or exchange them for royal jelly to fund research.
      </p>
      <button className="gold wide" onClick={() => selectTab('Orders')}>
        View orders
      </button>
    </>
  )
}
function Badges({ s, act }) {
  const ready = (i) => !s.trophies.includes(i) && E.badges[i][3](s) >= E.badges[i][4]
  return (
    <>
      {E.badges
        .map((_, i) => i)
        .sort((a, b) => +ready(b) - +ready(a))
        .map((i) => {
          const [name, text, art, get, max, reward] = E.badges[i],
            n = Math.min(max, get(s))
          return (
            <div className="badge" key={i}>
              <Art name={art} size={53} />
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
                {n < max && (
                  <span className="row">
                    <GoalBar value={n} max={max} />
                    {fmt(n)}/{fmt(max)}
                  </span>
                )}
              </div>
              {s.trophies.includes(i) ? (
                <span className="check">
                  <Check size={18} />
                </span>
              ) : (
                <button
                  className="gold"
                  disabled={n < max}
                  aria-label={'Claim ' + name}
                  onClick={() => act('badge', i)}
                >
                  <Resource type="jelly" value={reward} plus />
                </button>
              )}
            </div>
          )
        })}
    </>
  )
}
const guide = [
  [
    'bee',
    'Start with the hive',
    'Tap or hold the hive to gather honey. Buy Worker Bees for steady income and Flower Patches for pollen. Use Honey Rush to multiply production, and catch flying chests for a bonus.',
  ],
  [
    'chest',
    'Follow the quests',
    'Open the chest in the corner to check your quest and claim rewards. Complete all 21 to crown your queen. The trophy holds bonus challenges.',
  ],
  [
    'windmill',
    'Manage production',
    'Tap a producer’s picture to see its stats or pause a mill or factory. Their speed drops when pollen runs out. At 10, 25, 50 and every 50 after, output doubles for that producer.',
  ],
  [
    'jelly',
    'Automate the colony',
    'Buy upgrades to boost your harvest. Deliver orders for royal jelly, then research automatic orders, building and boosts in the Lab. Use the sliders beside the shop title to manage them.',
  ],
  [
    'flower',
    'Connect the flowers',
    'Building a Bee House opens Flower Trails. Rotate the paths in each meadow to connect your bee to the flowers. Each puzzle awards a bonus for the whole season.',
  ],
  [
    'airship',
    'Explore & replay',
    'Use the map to travel as you earn more honey. The season ends with a royal donation. Keep your colony growing or begin again with research, spare jelly and another 50% production bonus.',
  ],
]
function Guide({ open }) {
  return (
    <>
      {guide.map(([art, title, body]) => (
        <div className="guide-row" key={art}>
          <Art name={art} size={55} />
          <div>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        </div>
      ))}
      <button className="gold wide" onClick={() => open(null)}>
        Back to the hive
      </button>
    </>
  )
}
function Automation({ s, act }) {
  return (
    <>
      {E.techs
        .filter(([id]) => ['pulse', 'trade', 'auto'].includes(id) && s.lab.includes(id))
        .map(([id, name, art]) => (
          <div className="row" key={id}>
            <Art name={art} size={40} />
            <span>{{ pulse: 'Auto Honey Rush', trade: 'Auto delivery', auto: 'Auto build' }[id]}</span>
            <Switch label={name} checked={s.auto[id]} onChange={(v) => act('auto', id, v)} />
          </div>
        ))}
      {(s.lab.includes('trade') || s.lab.includes('auto')) && (
        <>
          <div className="row">
            <b>Reserve per purchase</b>
            <strong>{s.auto.reserve}%</strong>
          </div>
          <input
            type="range"
            min="0"
            max="90"
            value={s.auto.reserve}
            step="10"
            aria-label="Reserve per purchase"
            onChange={(e) => act('auto', 'reserve', Number(e.target.value))}
          />
          <p>
            Every 4 seconds, couriers check orders and managers buy one producer. Before each action, they set
            aside the selected share of your current stock. Managers spend up to 12% of the rest.
          </p>
        </>
      )}
      {s.lab.includes('auto') && (
        <>
          <b>Allow automatic purchases</b>
          <div className="choices">
            {E.buildings.map((b, i) => (
              <button key={i} aria-pressed={s.auto.buy[i]} onClick={() => act('toggleBuy', i)}>
                <Art name={b.art} size={33} />
                {b.name}
                {s.auto.buy[i] && <Check size={17} />}
              </button>
            ))}
          </div>
        </>
      )}
      <p>Unlocked through Lab research. Active automations continue while you are away.</p>
    </>
  )
}
function SettingsPanel({ s, open, setting }) {
  const file = useRef()
  const [problem, setProblem] = useState(false)
  function download() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([serialize(s)], { type: 'application/json' }))
    a.download = 'Honeyworks-season-' + (s.season + 1) + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }
  async function restore(e) {
    const data = e.target.files[0]
    if (!data) return
    try {
      if (data.size > 100000) throw Error()
      open('import', parseSave(await data.text()))
    } catch {
      setProblem(true)
    }
    e.target.value = ''
  }
  return (
    <>
      {[
        [Volume2, 'Sound effects', 'sfx'],
        [Music2, 'Music', 'music'],
        [Sparkles, 'Animations', 'motion'],
      ].map(([Icon, label, key]) => (
        <div className="row" key={key}>
          <Icon size={22} />
          {label}
          <Switch label={label} checked={s.prefs[key]} onChange={(v) => setting(key, v)} />
        </div>
      ))}
      <hr />
      <p>
        Your colony saves automatically on this device and keeps working for up to {E.offlineLimit(s) / 3600} hours
        away.
      </p>
      <div className="file-buttons">
        <button className="plain" onClick={download}>
          <Download size={17} />
          Export save
        </button>
        <button className="plain" onClick={() => file.current.click()}>
          <Upload size={17} />
          Import save
        </button>
        <input hidden ref={file} type="file" accept=".json,application/json" onChange={restore} />
      </div>
      {problem && (
        <p role="alert" className="short">
          Couldn’t read this file. Choose a Honeyworks save.
        </p>
      )}
      <button className="danger" onClick={() => open('reset')}>
        <RotateCcw size={16} /> Reset all progress
      </button>
    </>
  )
}
function Ending({ s, open }) {
  return (
    <div className="quest-dialog">
      <Art name="queen" size={126} />
      <h2>Your queen is crowned!</h2>
      <p>
        From one worker to a royal colony. You finished season {s.season + 1} in {duration(s.cleared)} with all{' '}
        {E.quests.length} quests complete.
      </p>
      <div className="prizes">
        <Resource value={s.total} />
        <Resource value={s.totalP} type="pollen" />
        {s.sales} orders
      </div>
      <p>
        Start another season with ×{1 + (s.season + 1) * 0.5} production. You’ll keep your research and unspent
        jelly.
      </p>
      <button className="gold wide" onClick={() => open('season')}>
        Start next season
      </button>
      <button className="plain wide" onClick={() => open(null)}>
        Keep playing
      </button>
    </div>
  )
}
function Away({ data, open }) {
  return (
    <div className="quest-dialog">
      <Art name="bee" size={92} />
      <h2>Busy while you were away!</h2>
      <p>
        Your colony worked for {duration(data.seconds)}. Here’s the change in your stores after processing and
        automatic spending.
      </p>
      <Prizes values={[data.h, data.p, data.j]} />
      {!!data.sales && <p>{data.sales} orders delivered</p>}
      <button className="gold wide" onClick={() => open(null)}>
        Back to the meadow
      </button>
    </div>
  )
}
export function Dialogs(props) {
  const {
    s,
    modal: { name, data },
    open,
    act,
  } = props
  const dialog = useRef(null)
  useEffect(() => {
    const d = dialog.current
    d.showModal()
    return () => d.close()
  }, [])
  const title = {
    trail: 'Flower trails',
    map: 'Travel map',
    stats: 'Colony stats',
    guide: 'Field guide',
    quest: 'Quest ' + (s.quest + 1) + ' of ' + E.quests.length,
    settings: 'Settings',
    auto: 'Automation',
    badges: 'Achievements',
    won: 'Honey Crown',
    away: 'Welcome back',
    producer: E.buildings[data]?.name,
    season: 'Next season',
    reset: 'Reset your colony?',
    import: 'Import this save?',
  }[name]
  const Body = {
    trail: Trail,
    map: Map,
    stats: Stats,
    guide: Guide,
    quest: Goal,
    settings: SettingsPanel,
    auto: Automation,
    badges: Badges,
    won: Ending,
    away: Away,
    producer: ProducerDetails,
  }[name]
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        open(null)
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) open(null)
      }}
      aria-labelledby="modal-title"
    >
      <div className="modal-frame">
        <div className="modal-top">
          <h2 id="modal-title">{title}</h2>
          <button className="round close" aria-label="Close" onClick={() => open(null)}>
            <X />
          </button>
        </div>
        <div className="modal-inner">
          {Body ? (
            <Body {...props} i={data} data={data} />
          ) : (
            <>
              <p>
                {name === 'reset'
                  ? 'This erases your entire game on this device, including all research and seasons. Export a save first if you want to keep a copy.'
                  : name === 'season'
                    ? 'Your colony, stock, upgrades and quests start over. Keep your research, jelly and season bonuses.'
                    : `Replace your current game with season ${data.season + 1}, with ${fmt(data.total)} honey earned and ${data.quest} quests complete?`}
              </p>
              <button className="gold wide" onClick={() => act(name === 'import' ? 'restore' : name, data)}>
                {name === 'reset'
                  ? 'Erase everything'
                  : name === 'season'
                    ? 'Begin new season'
                    : 'Replace current game'}
              </button>
              <button className="plain wide" onClick={() => open(name === 'season' ? 'won' : 'settings')}>
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}

function Trail({ s, act, open }) {
  const [hint, setHint] = useState(false)
  const t = trails[s.map],
    tiles = s.tiles[s.map],
    done = s.solved[s.map]
  const lit = follow(t, tiles)
  const next = t.path.slice(1, -1).find((i) => tiles[i] !== t.answer[i])
  return (
    <>
      <div className="row">
        <b>{E.maps[s.map].name}</b>
        <Resource type="jelly" plus value={t.jelly} />
      </div>
      <p>
        {done
          ? 'Trail complete! Your bee found the flowers.'
          : 'Rotate the tiles to connect your bee to the flowers. The trail turns gold as you go.'}
      </p>
      <div className="puzzle" style={{ gridTemplateColumns: 'repeat(' + t.n + ', 1fr)' }}>
        {tiles.map((v, i) => {
          const bee = i === 0,
            flower = i === tiles.length - 1,
            endpoint = bee || flower
          const angle = (bee ? t.start : flower ? t.end : v < 4 ? v : v - 4) * 90
          const path = endpoint ? 'M30 30V0' : v < 4 ? 'M30 0 Q30 30 60 30' : 'M30 0V60'
          const isLit = lit.has(i)
          const label = ports[v].map((p) => ['north', 'east', 'south', 'west'][p]).join(' to ')
          return (
            <button
              key={i}
              className={(isLit ? 'lit ' : '') + (hint && i === next ? 'hinted' : '')}
              disabled={done || endpoint}
              aria-label={
                bee ? 'Bee' : flower ? 'Flowers' : 'Rotate tile ' + i + ', ' + label + (isLit ? ', connected' : '')
              }
              onClick={() => {
                act('tile', i)
                if (i === next && tiles[i] === t.answer[i]) setHint(false)
              }}
            >
              <svg viewBox="0 0 60 60" width="100%" aria-hidden="true">
                <g transform={'rotate(' + angle + ' 30 30)'} fill="none">
                  <path d={path} stroke={isLit ? '#b16319' : '#9e7a41'} strokeWidth="20" />
                  <path d={path} stroke={isLit ? '#ffcd24' : '#ffedb9'} strokeWidth="15" />
                  <path d={path} stroke={isLit ? '#fff67e' : '#dfbb7b'} strokeWidth="3" strokeDasharray="3 4" />
                </g>
              </svg>
              {endpoint && <Art name={bee ? 'bee' : 'flower'} size="83%" />}
            </button>
          )
        })}
      </div>
      <div className="trail-reward">
        <b>{done ? 'Season bonus active' : 'Season bonus'}</b>
        <p>{t.perk}</p>
      </div>
      {done ? (
        <button className="gold wide" onClick={() => open('map')}>
          View meadows <ChevronRight size={17} />
        </button>
      ) : (
        <button className="plain" disabled={hint} onClick={() => setHint(true)}>
          <Lightbulb size={17} />
          {hint ? 'Turn the glowing tile' : 'Show a hint'}
        </button>
      )}
    </>
  )
}
