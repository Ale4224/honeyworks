import React, { memo } from 'react'

const ink = '#52301f'
const black = '#39231d'
const gold = '#ffcb28'
const light = '#fff59c'

function Ground({ y = 71, rx = 34 }) {
  return <ellipse cx="40" cy={y} rx={rx} ry="5" stroke="none" fill="#613314" opacity=".17" />
}

function Sparkle({ x, y, size = 1, color = '#fffdf1' }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      stroke="none"
      fill={color}
      d="M0 -7Q1 -1 6 0Q1 1 0 7Q-1 1 -6 0Q-1 -1 0 -7Z"
    />
  )
}

function Bee({ queen = false }) {
  return (
    <g
      transform={queen ? 'translate(3 5) scale(.94) rotate(-5 40 40)' : 'rotate(-12 40 40)'}
      stroke={black}
      strokeWidth="3.3"
    >
      <g fill="#ceefff" className="bee-wings">
        <path d="M33 31C24 7 39 1 45 8C50 14 43 25 36 31Z" />
        <path d="M35 32C24 34 8 25 10 15C13 2 34 11 35 32Z" />
        <g fill="none" stroke="#fff" strokeWidth="4">
          <path d="M16 19C13 13 19 13 22 15M36 15Q37 10 40 11" />
        </g>
      </g>
      <g fill={black} strokeWidth="2.5">
        <path d="M15 39L3 45Q1 46 3 47L16 52Z" />
        <path d="M31 62Q25 72 22 67Q20 64 25 60M44 65Q42 74 38 72Q35 71 38 64M58 62Q59 71 54 70Q51 69 52 64" />
      </g>
      {!queen && (
        <g fill="none">
          <path d="M55 29Q57 19 54 14M62 30Q64 18 69 19" />
          <g fill={black} stroke="none">
            <circle cx="54" cy="14" r="3.7" />
            <circle cx="69" cy="19" r="3.6" />
          </g>
        </g>
      )}
      <path fill={gold} d="M11 46C11 32 28 24 46 25C63 25 73 32 73 46C73 61 59 68 43 68C25 68 11 60 11 46Z" />
      <g stroke="none">
        <path fill="#f6971e" d="M13 46C21 60 57 65 71 46Q71 65 43 66C24 66 13 58 13 46Z" />
        <path fill={light} d="M15 42C21 26 48 24 60 30C41 28 32 30 15 42Z" />
        <path
          fill="#45281e"
          d="M22 30Q10 49 27 65L37 67Q18 48 34 26Z M41 25Q25 48 46 68L54 66C39 57 37 37 51 25Z"
        />
        <path fill="#795042" d="M21 36Q22 32 31 29L29 32ZM40 29L47 28L44 31L38 32Z" />
        <path fill={black} d="M20 53Q22 60 27 64L35 66L28 56ZM36 57Q41 65 46 67L53 66L45 57Z" />
        <ellipse cx="51" cy="51" rx="4.3" ry="2.8" fill="#ff8658" />
        <ellipse cx="68" cy="50" rx="3" ry="2.6" fill="#ff8658" />
        <g fill={black}>
          <ellipse cx="53" cy="44" rx="2.7" ry="3.8" />
          <ellipse cx="66" cy="43" rx="2.6" ry="3.7" />
        </g>
        <g fill="#fff">
          <circle cx="53.6" cy="42.7" r=".95" />
          <circle cx="66.7" cy="41.7" r=".95" />
        </g>
      </g>
      <path d="M57 49Q60 54 63 48.5" strokeWidth="2.2" fill="none" />
      {queen && (
        <g transform="rotate(10 56 24)" strokeWidth="2.9">
          <path d="M42 28L38 9L49 16L55 2L62 15L74 7L70 28Q57 33 42 28Z" fill="#ffac12" />
          <path d="M41 13L49 18L55 5L62 17L71 11L69 19C58 23 50 22 43 21Z" stroke="none" fill="#ffec49" />
          <path d="M55 15L60 21L55 27L50 21Z" fill="#f168a4" strokeWidth="2" />
          <path d="M45 25L47 25M63 25L66 25" stroke="#fff7a4" />
        </g>
      )}
    </g>
  )
}

function Drop() {
  return (
    <>
      <path
        d="M37 5Q40 1 43 5C49 19 69 32 69 48A29 28 0 1 1 11 48C11 32 31 19 37 5Z"
        fill="#f58b13"
        strokeWidth="4.4"
      />
      <path d="M40 9C33 24 16 32 16 47C16 65 40 70 54 61C77 45 47 24 40 9Z" fill="#ffcb16" stroke="none" />
      <path d="M40 11Q43 17 51 26Q43 22 31 31Z" fill="#ffeb60" stroke="none" />
      <path d="M23 45Q24 38 32 32" stroke="#fffad1" strokeWidth="7.5" fill="none" />
      <circle cx="25" cy="54" r="3.5" fill="#fffad1" stroke="none" />
      <path d="M45 67Q57 64 60 55" stroke="#ffb414" strokeWidth="4" fill="none" />
    </>
  )
}

function Jelly() {
  return (
    <g stroke="#582853" strokeWidth="3.8">
      <path
        fill="#913be0"
        d="M44 5C50 26 69 29 69 49C69 64 55 75 40 75C24 75 10 65 10 49C10 31 30 23 37 6Q41 0 44 5Z"
      />
      <g stroke="none">
        <path fill="#d776fe" d="M41 6L53 24L61 43L49 61L26 59L12 46L20 32L35 15Z" />
        <path fill="#ffb7ff" d="M41 6L36 24L20 32L30 21L36 14Z" />
        <path fill="#f38fff" d="M41 6L51 23L36 24Z" />
        <path fill="#b14dff" d="M51 23L60 31L67 45L53 43L36 24Z" />
        <path fill="#ec91ff" d="M20 32L36 24L29 46L13 47Z" />
        <path fill="#e471fa" d="M29 46L36 24L53 43L44 60Z" />
        <path fill="#ad44ed" d="M29 46L44 60L22 61L12 47Z" />
        <path fill="#7937c8" d="M44 60L53 43L67 45L62 59Z" />
        <path fill="#6528a1" d="M44 60L62 59L54 68L38 73Z" />
        <path fill="#d97dff" d="M23 62L44 60L38 73Z" />
        <path fill="#fcbfff" d="M23 62L32 62L38 73L25 67Z" />
        <Sparkle x="29" y="33" size="1.45" />
        <Sparkle x="53" y="51" size=".8" />
        <circle cx="21" cy="44" r="2.4" fill="white" />
      </g>
      <path
        fill="none"
        d="M44 5C50 26 69 29 69 49C69 64 55 75 40 75C24 75 10 65 10 49C10 31 30 23 37 6Q41 0 44 5Z"
      />
      <Sparkle x="65" y="14" size="1.1" color="#f0a5fc" />
    </g>
  )
}

function PollenBall({ x, y, r = 15, fill = '#ffb24c' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 15})`} strokeWidth="2.9">
      <circle r="15" fill="#e96a28" />
      <path d="M-13 2A13.2 13.2 0 0 1 10 -9C17 3 3 16 -9 9Q-12 6 -13 2Z" fill={fill} stroke="none" />
      <path d="M-9 -3Q-7 -9 -2 -9" stroke="#fff1a8" strokeWidth="4" fill="none" />
      <circle cx="4" cy="-7.5" r="1.8" fill="#ffe68b" stroke="none" />
      <circle cx="8" cy="3" r="1.6" fill="#e86929" stroke="none" />
    </g>
  )
}

function Pollen() {
  return (
    <>
      <g fill="#69b943">
        <path d="M39 39Q38 11 70 6Q71 40 39 39Z" />
        <path d="M37 39Q28 19 8 21Q10 43 37 39Z" />
        <path d="M43 32Q44 16 66 9Z" stroke="none" fill="#bde85a" />
        <path d="M41 37L59 19M30 37L18 29" strokeWidth="2.4" fill="none" />
      </g>
      <PollenBall x={36} y={31} r={16} fill="#ffc549" />
      <PollenBall x={20} y={47} r={16} />
      <PollenBall x={58} y={45} r={17} fill="#ff9e45" />
      <PollenBall x={39} y={56} r={18} fill="#ffc348" />
      <circle cx="68" cy="66" r="4.4" fill="#ffa72b" strokeWidth="2.4" />
      <circle cx="13" cy="68.5" r="3.6" fill="#ffcb39" strokeWidth="2.2" />
    </>
  )
}

function Cell({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeWidth="3.2">
      <path
        fill="#ffca27"
        d="M-3 -18Q0 -20 3 -18L14 -12Q17 -10 17 -7V7Q17 10 14 12L3 18Q0 20 -3 18L-14 12Q-17 10 -17 7V-7Q-17 -10 -14 -12Z"
      />
      <path fill="#f68b18" d="M0 -12L10 -6V6L0 12L-10 6V-6Z" stroke="#ad5318" strokeWidth="2" />
      <path fill="#ffb017" d="M-8 1Q0 -4 9 2V5L0 10L-8 5Z" stroke="none" />
      <path d="M-12 -9L-2 -15" fill="none" stroke="#fff7ac" strokeWidth="3" />
    </g>
  )
}

function Comb() {
  return (
    <>
      <g transform="translate(0 -4)">
        <path d="M37 39H43L40 44Z" fill={ink} />
        <Cell x={23} y={31} />
        <Cell x={57} y={31} />
        <Cell x={40} y={60} scale={0.99} />
        <Sparkle x="64" y="17" size="1.25" />
      </g>
    </>
  )
}

function Jar() {
  return (
    <g strokeWidth="3.4">
      <path fill="#fff7d9" d="M20 17H60V23Q69 27 69 38V61Q69 74 55 75H25Q11 75 11 61V38Q11 27 20 23Z" />
      <g stroke="none">
        <rect x="14" y="27" width="52" height="45" rx="11" fill="#ea7d17" />
        <path d="M15 38C15 26 21 28 33 29H56C60 29 62 32 62 38V57Q61 66 52 66H27Q15 66 15 56Z" fill="#ffbf13" />
        <path d="M14 38V34Q18 25 25 26H56Q65 26 66 39Q56 36 51 39Q43 43 35 38Q30 35 23 38Z" fill="#f19719" />
        <path d="M16 58Q18 65 27 65L49 67Q30 70 23 67Q16 65 16 58Z" fill="#ffdf4f" />
        <path d="M18 45V54M22 63L24 64" fill="none" stroke="#fff4b1" strokeWidth="4" />
        <path d="M62 45V54" stroke="#fff4a8" strokeWidth="2.3" />
      </g>
      <path d="M40 35L54 42V57L40 65L26 57V42Z" fill="#fff4bd" strokeWidth="2.7" />
      <path
        d="M40 42C39 45 34 48 34 52A6 6 0 0 0 46 52C46 48 41 45 40 42Z"
        fill="#ffaf10"
        stroke="#9e4513"
        strokeWidth="1.9"
      />
      <path
        d="M18 14Q20 5 28 5H52Q61 5 62 14L67 22C73 30 63 35 57 30C50 36 44 33 40 30C34 35 27 34 23 30C17 35 6 31 13 22Z"
        fill="#e9523a"
      />
      <path
        d="M17 25L23 14L22 26Q20 31 16 29ZM30 24L33 17L35 25Q30 31 26 27ZM48 19L51 27Q46 30 43 26L44 20Z"
        fill="#ff8d63"
        stroke="none"
      />
      <path d="M25 10Q27 8 42 9" stroke="#ffac87" strokeWidth="3.2" />
      <path d="M23 30L26 23M57 30L54 23M40 30V23" fill="none" strokeWidth="2" />
      <rect x="16" y="14" width="48" height="6.5" rx="3" fill="#fcb45d" strokeWidth="2.6" />
      <path d="M22 17H36" stroke="#fff4bf" strokeWidth="2.2" />
    </g>
  )
}

function Daisy({ x, y, scale = 1, angle = 0, color = '#fffdf2' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`} strokeWidth="2.7">
      <path
        d="M-7 -10C-7 -24 7 -24 7 -10C19 -17 26 -2 13 1C25 8 15 20 7 11C6 24 -7 24 -7 11C-18 20 -25 6 -13 1C-26 -4 -18 -17 -7 -10Z"
        fill={color}
      />
      <path
        d="M-17 5Q-14 11 -7 6Q-1 24 6 6Q13 11 17 6Q15 15 6 9Q0 28 -6 9Q-14 15 -17 5Z"
        fill="#eccca9"
        stroke="none"
      />
      <circle r="7.5" fill="#ffb01b" strokeWidth="2.4" />
      <path d="M-4 -1Q-3 -4 0 -4" stroke="#fff390" strokeWidth="2.6" fill="none" />
    </g>
  )
}

function Turf({ x = 40, y = 70, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-28 1C-34 1 -34 -8 -27 -8Q-28 -19 -15 -15C-10 -25 6 -21 10 -16Q21 -23 23 -10Q35 -9 31 -2C29 3 -18 4 -28 1Z"
        fill="#72ae38"
      />
      <path
        d="M-29 -6Q-26 -6 -23 -10Q-23 -16 -15 -12L-9 -16Q-12 -8 -22 -8Q-24 -5 -29 -6ZM11 -13Q20 -18 20 -9L23 -6Q18 -11 11 -13Z"
        stroke="none"
        fill="#c6e86a"
      />
    </g>
  )
}

function Flower() {
  return (
    <>
      <Ground />
      <path d="M37 67Q42 47 35 25M42 67Q42 53 60 40M30 66Q30 56 18 42" strokeWidth="6.8" fill="none" />
      <path
        d="M37 67Q42 47 35 25M42 67Q42 53 60 40M30 66Q30 56 18 42"
        strokeWidth="2.6"
        stroke="#a9d943"
        fill="none"
      />
      <path d="M34 57Q15 53 13 15Q37 23 34 57ZM44 44Q46 18 67 14Q67 43 44 44Z" fill="#77b63f" />
      <path d="M50 33Q53 23 63 18L60 23Z" stroke="none" fill="#b9e659" />
      <Daisy x="35" y="24" scale={1.04} angle={-11} />
      <Daisy x="19" y="44" scale={0.81} angle={18} />
      <Daisy x="58" y="43" scale={0.94} angle={10} />
      <path
        d="M33 72Q13 74 6 56Q23 55 31 63Q28 54 35 45Q45 50 43 62Q52 53 60 55L57 62Q64 56 74 57Q70 75 49 73Z"
        fill="#88c834"
      />
      <path
        d="M10 58Q23 58 30 67Q16 62 10 58M36 49L36 66L32 57ZM56 65Q62 61 70 60L64 64Z"
        fill="#d5ef66"
        stroke="none"
      />
      <path d="M36 72Q33 67 22 64M45 73Q49 67 56 63" fill="none" stroke="#507e31" strokeWidth="2.2" />
    </>
  )
}

function TinyBee({ x, y, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} strokeWidth="1.8">
      <path fill="#d7f4ff" d="M-2 -2C-9 -8 -2 -12 0 -6C3 -12 8 -6 2 -2Z" />
      <ellipse rx="5.8" ry="3.9" fill="#ffdc27" />
      <path d="M-1 -3V3" strokeWidth="2.5" />
      <circle cx="3" cy="-.5" r=".95" stroke="none" fill={ink} />
    </g>
  )
}

function Hive() {
  return (
    <>
      <Ground />
      <Turf scale={1.08} />
      <path d="M16 59L67 56V67L57 69V64L28 67V73H16Z" fill="#b66a36" />
      <path d="M12 30L30 10L47 28V65L12 61Z" fill="#ffbe47" />
      <path d="M47 29L68 25V59L47 65Z" fill="#e28329" />
      <path d="M14 31L30 16L45 31V39L30 25L14 38ZM49 31L67 26V35L49 40Z" fill="#c36321" stroke="none" />
      <path d="M13 44L47 48L68 43M13 33L47 37L67 32" strokeWidth="2.4" fill="none" />
      <path d="M17 37L40 40M17 48L26 49M17 27L30 15" stroke="#ffe597" strokeWidth="2.5" />
      <path d="M51 40L63 37M52 56L64 53" stroke="#b65c22" strokeWidth="2.5" />
      <path d="M30 10L51 6L74 26L51 33Z" fill="#e65634" />
      <path d="M42 12L55 24M53 12L63 21" stroke="#ff9662" strokeWidth="2.4" />
      <path d="M6 27L26 9Q29 6 33 9L55 29Q58 33 55 36L51 38L30 18L10 34Q7 36 5 31Z" fill="#ff7952" />
      <path d="M11 27L28 12" stroke="#ffc28d" strokeWidth="2.5" />
      <path d="M23 60V55Q23 50 29 50Q35 50 35 56V61" fill="#44291d" strokeWidth="2.1" />
      <path d="M22 58L36 60L41 64L40 68L16 65L16 62Z" fill="#e98c35" strokeWidth="2.5" />
      <path d="M22 61L35 63" stroke="#ffda75" strokeWidth="2.4" />
      <TinyBee x="11" y="13" angle="13" />
      <TinyBee x="70" y="44" angle="-20" />
    </>
  )
}

function Windmill() {
  return (
    <>
      <Ground />
      <Turf scale={1.1} />
      <path d="M23 30H55L63 67Q46 74 15 67Z" fill="#ffdd99" />
      <path d="M43 32H54L61 66L49 68Z" fill="#d38843" stroke="none" />
      <path d="M24 33L56 32L57 40Q41 46 22 42Z" stroke="none" fill="#b76734" />
      <path d="M29 70V60Q29 53 36 53Q43 53 43 60V70Z" fill="#9b562e" />
      <path d="M35 58V69" strokeWidth="1.8" />
      <circle cx="39" cy="63" r="1.2" fill="#ffdb4a" stroke="none" />
      <path d="M14 32Q39 -17 63 32Z" fill="#e65d38" />
      <path d="M38 10Q51 17 55 30L47 29Z" stroke="none" fill="#b23e30" />
      <rect x="14" y="29" width="49" height="7" rx="3" fill="#f79443" />
      <g transform="translate(39 34) rotate(34) scale(.91)">
        <g className="sails">
          {[0, 90, 180, 270].map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M0 -3V-32H-12L-9 -12H0" fill="#fffae2" strokeWidth="2.9" />
              <path d="M-10 -25H-2M-9 -19H-2" stroke="#c48b51" strokeWidth="2.3" />
            </g>
          ))}
          <circle r="7" fill="#ffa62a" />
          <circle r="2" fill={ink} stroke="none" />
        </g>
      </g>
      <Turf x={15} y={71} scale={0.39} />
      <Turf x={63} y={71} scale={0.38} />
    </>
  )
}

function Tree() {
  return (
    <>
      <Ground />
      <Turf scale={0.97} />
      <path d="M22 70Q39 60 26 38L39 40L42 52L57 34L56 48Q40 64 54 70Z" fill="#b96936" />
      <path d="M32 67L36 59M42 57L49 51" stroke="#ee9c54" strokeWidth="2.2" />
      <path
        d="M17 51C1 51 -1 30 10 26Q8 11 25 13C30 -1 52 0 56 13Q72 12 70 28C82 40 71 56 58 52C55 60 44 61 39 55Q27 61 17 51Z"
        fill="#579f37"
      />
      <path
        d="M12 27Q10 14 26 15C32 0 52 5 54 15Q65 13 68 23Q63 20 60 24Q63 37 50 36Q43 46 31 42Q21 49 14 40Q9 42 7 37Q6 29 12 27"
        fill="#9bce3d"
        stroke="none"
      />
      <path d="M14 23Q15 15 27 17Q35 4 46 10Q37 11 35 15Q26 15 25 23Q17 20 14 23Z" fill="#d3ec69" stroke="none" />
      <path
        d="M10 27L15 25M25 14L24 18M56 13L55 18M70 28L65 26M17 51L19 47M38 55L42 52"
        strokeWidth="2.3"
        fill="none"
      />
      <Daisy x="22" y="33" scale={0.49} color="#ffefdc" />
      <Daisy x="41" y="20" scale={0.52} color="#fff4e0" />
      <Daisy x="56" y="39" scale={0.56} color="#ffead5" />
      <Daisy x="35" y="44" scale={0.34} color="#fff2de" />
      <Daisy x="64" y="61" scale={0.29} />
      <circle cx="58" cy="21" r="2" fill="#eb623c" stroke="none" />
      <circle cx="19" cy="63" r="2" fill="#ffdf58" stroke="none" />
    </>
  )
}

function Factory() {
  return (
    <>
      <Ground />
      <Turf scale={1.04} />
      <path d="M58 16C47 17 45 7 53 7C55 0 66 2 65 8Q75 10 69 16Z" fill="#fffdf3" strokeWidth="2.5" />
      <path d="M46 47L50 21H64L68 48Z" fill="#cc6140" />
      <path d="M51 27L63 27L64 32H50Z" fill="#ffdf92" stroke="none" />
      <rect x="47" y="15" width="20" height="8" rx="2.5" fill="#748a95" />
      <path d="M51 18H58" stroke="#dcf2f1" strokeWidth="2" />
      <path d="M9 33H50V69H9Z" fill="#ffa536" />
      <path d="M11 40H49V46H11Z" fill="#da6623" stroke="none" />
      <path d="M10 56L42 56M21 57V67" stroke="#b65c24" strokeWidth="2.2" />
      <path d="M4 35L15 21Q17 18 23 18H38Q42 18 44 21L53 35Z" fill="#638e99" />
      <path d="M16 32L23 22M30 32L31 22M43 32L38 22" stroke="#add8cc" strokeWidth="2.6" />
      <rect x="4" y="33" width="51" height="7.5" rx="2.5" fill="#8ec2be" />
      <rect x="14" y="45" width="23" height="16" rx="2" fill="#beeff5" />
      <path d="M17 56L25 48H21L16 53ZM27 59L35 51V48L24 59Z" fill="#fff" stroke="none" />
      <path d="M25 46V60" strokeWidth="2.5" />
      <path d="M47 42H67L72 50L72 64Q72 71 65 71H49Q42 71 42 64V50Z" fill="#fff2bc" />
      <path d="M44 51Q54 46 62 50L70 50V64Q70 69 65 69H49Q44 69 44 64Z" fill="#ffb512" stroke="none" />
      <path d="M65 51H70V64Q70 69 65 69H49L45 65H62Q66 64 65 51" fill="#f38009" stroke="none" />
      <path d="M48 54V60" stroke="#fff4b1" />
      <rect x="44" y="36" width="26" height="8" rx="2.5" fill="#e5723d" />
      <path d="M49 40H59" stroke="#ffcb76" strokeWidth="2.5" />
      <path d="M58 51C57 54 53 56 53 60A5 5 0 0 0 63 60C63 56 59 54 58 51Z" fill="#fff7c0" strokeWidth="2" />
    </>
  )
}

function Airship() {
  return (
    <>
      <path d="M22 44L31 65M58 44L49 65M40 43V65" fill="none" strokeWidth="2.7" />
      <path
        d="M32 54C23 47 10 40 10 26C10 12 23 4 40 4C57 4 70 12 70 26C70 39 56 48 48 54Z"
        fill="#fcda44"
        strokeWidth="3.5"
      />
      <g strokeWidth="1.8">
        <path d="M32 54C28 49 16 35 19 23Q20 11 34 5Q15 6 10 22Q7 36 25 49Z" fill="#ee6135" />
        <path d="M48 54C52 49 64 35 61 23Q60 11 46 5Q65 6 70 22Q73 36 55 49Z" fill="#c74a30" />
        <path d="M37 54C19 23 33 4 40 4C48 4 60 24 43 54Z" fill="#f17034" />
      </g>
      <path d="M25 37Q37 44 54 39L45 53H34Z" fill="#bd3d18" opacity=".35" stroke="none" />
      <path d="M13 18Q27 29 40 19Q57 28 68 18M10 30Q25 39 40 31Q56 38 69 30" strokeWidth="2" fill="none" />
      {[20, 40, 60].map((x) => (
        <circle key={x} cx={x} cy={x === 40 ? 20 : 22} r="3.3" fill="#ffef82" strokeWidth="2" />
      ))}
      <path d="M19 15L23 12M31 13L34 9" stroke="#fff3ac" strokeWidth="3.4" />
      <path d="M29 51Q40 49 51 51L49 56H31Z" fill="#a95429" />
      <path d="M28 63H52L49 74Q40 76 31 74Z" fill="#d88434" />
      <path d="M35 64V70M44 64V70" strokeWidth="2" stroke="#ffbc5e" />
      <rect x="26" y="60" width="28" height="6" rx="2" fill="#ffc352" strokeWidth="2.8" />
    </>
  )
}

function Chest() {
  return (
    <g transform="rotate(-6 40 40)" strokeWidth="3.5">
      <Ground y={70} rx={31} />
      <rect x="10" y="32" width="60" height="37" rx="6" fill="#a94c27" />
      <path d="M9 44V29Q9 15 23 15H57Q71 15 71 29V44Z" fill="#d27633" />
      <path d="M12 32V28Q13 17 23 17H57Q67 17 68 28V32Z" fill="#fca349" stroke="none" />
      <path d="M23 23H53M26 48H54" stroke="#ffb454" />
      <path d="M10 54H70M12 31H68" stroke="#78311e" strokeWidth="2.5" />
      <path d="M11 43H21V61H59V43H69V66Q69 70 65 70H15Q11 70 11 66Z" fill="#fdb527" />
      <path d="M9 39V28Q9 15 22 15H27Q20 19 20 31V39ZM71 39V28Q71 15 58 15H53Q60 19 60 31V39Z" fill="#ffdb33" />
      <rect x="6" y="35" width="68" height="10" rx="3" fill="#ffc224" />
      <path
        d="M11 39H28M53 39H68M15 27Q16 22 19 21M15 49V59M26 65H42"
        stroke="#fff69c"
        strokeWidth="2.7"
        fill="none"
      />
      <path d="M31 35L40 30L49 35L49 48L40 54L31 48Z" fill="#ffdf49" />
      <path d="M34 38L40 34L44 36" stroke="#fff7b0" strokeWidth="2.5" fill="none" />
      <circle cx="40" cy="41" r="3.5" fill={black} stroke="none" />
      <path d="M40 42V46" />
      <Sparkle x="62" y="17" size={1.2} />
    </g>
  )
}

const artwork = {
  bee: <Bee />,
  queen: <Bee queen />,
  flower: <Flower />,
  hive: <Hive />,
  windmill: <Windmill />,
  tree: <Tree />,
  factory: <Factory />,
  airship: <Airship />,
  chest: <Chest />,
  jar: <Jar />,
  pollen: <Pollen />,
  jelly: <Jelly />,
  drop: <Drop />,
  comb: <Comb />,
}

export const Art = memo(function Art({ name, size = 64, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
      focusable="false"
      className={className}
      stroke={ink}
      strokeWidth="3.1"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {artwork[name]}
    </svg>
  )
})
