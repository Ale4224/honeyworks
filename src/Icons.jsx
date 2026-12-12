import React from 'react'

export function ColoredIcon({ name, size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      stroke="#57321e"
      strokeWidth="3.1"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
      aria-hidden="true"
    >
      {name === 'Build' && (
        <g transform="rotate(39 24 24)">
          <path d="M19 11 L30 11 L29 40 Q29 47 23 46 Q17 45 18 40Z" fill="#c7772f" />
          <path d="M22 22 V39" stroke="#ffb752" strokeWidth="2.8" />
          <path
            d="M5 5 H14 L16 8 L19 5 H29 Q40 6 46 17 Q38 13 32 15 L29 20 H18 L15 17 L14 20 H5Z"
            fill="#94a7ba"
          />
          <path d="M9 10 H13 M22 9 H29" stroke="#eef8ff" strokeWidth="3" />
          <path d="M15 10 V15" strokeWidth="2.2" />
        </g>
      )}
      {name === 'Upgrades' && (
        <g>
          <path d="M6 38 L6 30 L24 17 L42 30 V41 L24 30 L6 42Z" fill="#60b85c" />
          <path d="M6 27 L6 16 L24 3 L42 16 V27 L24 15Z" fill="#a4db51" />
          <path d="M11 18 L24 9 L31 14" stroke="#ecff9d" strokeWidth="2.8" />
        </g>
      )}
      {name === 'Orders' && (
        <g transform="rotate(8 24 24)">
          <rect x="7" y="6" width="34" height="38" rx="5" fill="#df9050" />
          <rect x="12" y="11" width="24" height="28" rx="2" fill="#fff7d9" strokeWidth="2" />
          <path d="M17 7 Q17 4 21 5 Q23 -1 27 5 Q32 4 32 8 V12 H17Z" fill="#ffc632" />
          <path d="M17 20 L19 22 L22 18 M17 30 L19 32 L22 28" stroke="#588f45" strokeWidth="2.7" />
          <path d="M26 21 H31 M26 31 H31" stroke="#9e6842" strokeWidth="2.7" />
        </g>
      )}
      {name === 'Lab' && (
        <g transform="rotate(10 24 24)">
          <path d="M18 7 H30 V19 L42 36 Q46 43 37 44 H10 Q2 43 7 35 L18 19Z" fill="#fffdf2" />
          <path
            d="M16 24 Q20 21 25 25 Q28 27 32 25 L40 37 Q42 42 36 42 H11 Q6 42 9 37Z"
            stroke="none"
            fill="#ab80ea"
          />
          <rect x="14" y="4" width="20" height="6" rx="3" fill="#dabff4" />
          <path d="M18 29 L14 36" stroke="#fef9fe" strokeWidth="3.2" />
          <circle cx="27" cy="33" r="3" stroke="none" fill="#e1c7ff" />
        </g>
      )}
      {name === 'map' && (
        <g>
          <path d="M3 11 L17 5 L31 10 L45 5 V37 L31 43 L17 38 L3 43Z" fill="#ffefae" />
          <path d="M9 23 L24 16 L39 22 V33 L31 36 L17 32 L9 35Z" fill="#8fc555" stroke="none" />
          <path d="M17 7 V37 M31 12 V40" stroke="#926227" strokeWidth="2" />
          <path d="M38 14 Q38 21 27 31 Q16 21 16 14 A11 11 0 1 1 38 14Z" fill="#ef6640" />
          <circle cx="27" cy="14" r="4" fill="#ffefb4" strokeWidth="2.2" />
        </g>
      )}
      {name === 'trophy' && (
        <g>
          <path d="M15 10 H3 Q2 25 18 26 M34 10 H45 Q46 25 30 26" strokeWidth="4" stroke="#63371c" />
          <path d="M10 5 H38 Q37 25 28 29 V35 L34 38 H14 L20 35 V29 Q11 25 10 5" fill="#ffbd1a" />
          <path d="M15 10 Q16 19 19 22" stroke="#fff499" strokeWidth="4" />
          <path d="M13 38 H35 L37 44 H11Z" fill="#a85a28" />
        </g>
      )}
      {name === 'bolt' && (
        <g transform="rotate(7 24 24)">
          <path d="M23 3 L7 27 H21 L17 45 L41 18 H27 L33 3Z" strokeWidth="4" fill="#fff6a2" />
          <path d="M25 8 L15 22 H22" stroke="#fff" strokeWidth="3.4" />
        </g>
      )}
    </svg>
  )
}
