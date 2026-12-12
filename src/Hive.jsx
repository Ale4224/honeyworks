import React from 'react'

const lines = [
  [145, 109, 348, 104],
  [113, 152, 381, 148],
  [87, 197, 404, 196],
  [73, 248, 417, 247],
  [59, 302, 432, 301],
  [61, 355, 433, 356],
]
const rings = [
  'M150 91 Q160 55 245 54 Q335 53 346 93 C354 122 313 126 241 126 C168 125 141 119 150 91Z',
  'M114 137 C117 104 174 97 239 99 C312 92 372 101 380 138 C388 168 350 174 243 176 C138 177 107 166 114 137Z',
  'M87 184 C94 149 155 145 241 147 C316 143 396 141 405 185 C412 218 376 227 244 229 C131 229 77 223 87 184Z',
  'M72 235 C78 193 141 197 243 199 C330 196 408 188 418 232 C429 269 383 276 244 279 C124 280 60 275 72 235Z',
  'M57 285 C66 239 146 245 240 249 C326 249 423 230 433 282 C441 321 394 328 243 331 C116 333 45 329 57 285Z',
  'M56 341 C59 297 122 297 226 301 Q295 303 367 296 C411 292 435 313 437 338 C445 380 383 389 253 390 C113 394 51 388 56 341Z',
]
function Tier({ index: i }) {
  const [l, y, r, b] = lines[i]
  return (
    <g>
      <clipPath id={'tier' + i}>
        <path d={rings[i]} />
      </clipPath>
      <g clipPath={'url(#tier' + i + ')'} stroke="none">
        <path d={rings[i]} fill="url(#straw)" />
        <path
          fill="#cb601b"
          opacity=".58"
          d={`M${l - 10} ${y - 32} Q${l + 4} ${y + 12} ${l + 88} ${y + 5} C280 ${b + 6} ${r - 9} ${b + 6} ${r - 27} ${b - 58} L480 ${b - 45} V420 H22Z`}
        />
        <path
          d={`M${l - 14} ${y - 25} Q${l} ${y + 17} 241 ${y + 13} Q${r} ${y + 12} ${r + 8} ${b - 39} V412 H22Z`}
          fill="#a94a19"
          opacity=".46"
        />
        <path
          d={`M${l + 22} ${y - 19} Q${l + 40} ${y - 39} ${l + 115} ${y - 32} Q${l + 60} ${y - 26} ${l + 28} ${y - 12} Q${l + 9} ${y - 5} ${l + 22} ${y - 19}`}
          fill="#fff394"
        />
        <path
          d={`M${l + 21} ${y - 22} C${l + 61} ${y - 42} 268 ${y - 25} ${r - 58} ${b - 35}`}
          fill="none"
          stroke="#fff299"
          strokeWidth="5"
        />
        <ellipse
          cx={l + 14}
          cy={y - 5}
          rx="6"
          ry="3.6"
          transform={`rotate(-38 ${l + 14} ${y - 5})`}
          fill="#fff9bc"
        />
        {Array.from({ length: 14 }, (_, j) => {
          const x = l + 13 + ((j * 37 + i * 28) % (r - l - 36)),
            v = y - 16 + ((j * 13) % 25)
          return (
            <path
              key={j}
              d={`M${x} ${v} q7 ${x > 250 ? 0 : 3} ${6 + (j % 4) * 3} ${x > 250 ? -2 : 1}`}
              stroke={j % 3 ? '#ae5311' : '#fff895'}
              opacity={j % 3 ? '.36' : '.8'}
              strokeWidth={j % 3 ? 2.3 : 3}
            />
          )
        })}
        <path
          d={`M${r - 36} ${b - 27} q18 13 10 24 m-16 -9 l10 5 m-18 0 l9 5`}
          fill="none"
          stroke="#ab4b1a"
          opacity=".55"
          strokeWidth="3.4"
        />
      </g>
      <path d={rings[i]} stroke="#673514" strokeWidth="6.5" fill="none" />
    </g>
  )
}

function Daisy({ x, y, scale = 1, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`} strokeWidth="3.6">
      <g stroke="#754320">
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${(i * 360) / 7})`}
            d="M-5 -3 C-26 -34 17 -38 11 -15 Q7 -3 1 -2"
            fill="#ffffec"
          />
        ))}
        <circle r="12" fill="#ffb521" />
        <path d="M-7 -1Q-6 -7 0 -7" stroke="#fff28c" fill="none" />
      </g>
    </g>
  )
}
function Sprig({ x, y, scale = 1, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`} stroke="#466327" strokeWidth="4.3">
      <path d="M0 0 Q-50 -9 -43 -50 Q-3 -50 0 0Z" fill="#83b936" />
      <path d="M-1 -4 Q-16 -30 11 -71 Q39 -24 -1 -4Z" fill="#a4cf38" />
      <path d="M0 -3 Q-2 -41 47 -41 Q45 -3 0 -3Z" fill="#6ba934" />
      <path d="M-29 -34 L0 -2 L28 -25 M0 -2 L8 -47" fill="none" stroke="#4e8028" strokeWidth="3.6" />
    </g>
  )
}
function Stump() {
  return (
    <g>
      <ellipse cx="249" cy="450" rx="245" ry="31" fill="#455327" opacity=".2" stroke="none" />
      <ellipse cx="251" cy="448" rx="208" ry="23" fill="#374729" opacity=".38" stroke="none" />
      <Sprig x={77} y={414} angle={-31} scale={0.94} />
      <Sprig x={423} y={416} angle={31} />
      <path
        d="M68 358 L429 358 Q421 414 448 443 Q428 459 357 460 L337 453 L319 463 Q178 475 95 454 L91 445 L73 450 Q46 447 52 433 Q69 398 68 358Z"
        fill="url(#bark)"
      />
      <path
        d="M89 386 Q92 435 74 447 L92 443 L96 452 Q110 435 101 398 M138 397 Q136 440 149 460 Q159 462 163 461 Q153 433 161 405 M231 399 Q240 439 234 463 L248 465 Q258 435 249 411 M355 397 Q346 446 360 458 L391 455 Q370 424 378 397 M393 387 Q390 440 424 448 L444 441 L424 383"
        fill="#754027"
        stroke="none"
        opacity=".8"
      />
      <path
        d="M100 388 Q108 423 92 443 M132 403 Q131 434 138 445 M181 402 L183 438 L177 454 M203 451 Q196 443 200 431 M249 423 L248 458 M282 448 L287 460 M310 417 L312 445 M335 408 Q329 436 337 454 M399 398 Q398 424 412 438"
        strokeWidth="4.5"
        fill="none"
      />
      <path
        d="M116 409 Q117 425 111 438 M153 414 L155 435 M189 423 L189 429 M217 435 L216 454 M274 424 L272 441 M325 414 L323 431 M367 408 L371 434"
        stroke="#f8b25a"
        strokeWidth="5"
      />
      <path d="M50 357 C58 322 433 314 444 357 Q449 390 381 397 Q230 422 83 389 Q50 383 50 357Z" fill="#eda04a" />
      <path
        d="M67 350 C74 320 423 323 432 351 C452 390 272 395 185 390 Q51 383 67 350"
        fill="#9c4a21"
        stroke="#ffd277"
        strokeWidth="8"
      />
      <path
        d="M50 360 q9 -14 28 -3 q4 -18 33 -7 q8 18 42 17 q26 13 12 23 q-10 6 -28 0 q-19 4 -20 11 q-7 12 -23 2 q-18 4 -26 -12 q-28 1 -18 -31Z M337 386 q-12 -17 22 -17 q7 -21 38 -11 q17 -17 31 -6 q31 12 13 29 q-7 14 -19 12 q-6 15 -20 8 q-9 12 -25 -3 q-19 3 -17 -7 q-12 8 -23 -5Z"
        fill="#7bad32"
        stroke="#455623"
        strokeWidth="5.3"
      />
      <path
        d="M56 366 Q64 355 78 366 T111 360 M381 374 Q395 361 409 369 Q417 355 431 364"
        stroke="#c6df4a"
        strokeWidth="7"
        fill="none"
      />
    </g>
  )
}
export default function Hive({ crowned = false }) {
  return (
    <svg
      viewBox="0 0 500 500"
      width="100%"
      height="100%"
      fill="none"
      stroke="#4c2b18"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="straw" cx=".35" cy=".35" r=".75">
          <stop stopColor="#ffe65d" />
          <stop offset=".46" stopColor="#ffc12c" />
          <stop offset=".87" stopColor="#f79919" />
          <stop offset="1" stopColor="#ed7c10" />
        </radialGradient>
        <linearGradient id="bark">
          <stop stopColor="#94512b" />
          <stop offset=".3" stopColor="#c97b39" />
          <stop offset=".8" stopColor="#a15833" />
          <stop offset="1" stopColor="#7d4024" />
        </linearGradient>
        <linearGradient id="drip" x2="0" y2="1">
          <stop stopColor="#ffdc30" />
          <stop offset=".7" stopColor="#ffa411" />
          <stop offset="1" stopColor="#ff730a" />
        </linearGradient>
        <linearGradient id="door" x2="0" y2="1">
          <stop stopColor="#291811" />
          <stop offset=".72" stopColor="#4a2617" />
          <stop offset="1" stopColor="#87451e" />
        </linearGradient>
      </defs>
      <Stump />
      <g>
        <path d="M214 73 C197 -7 299 -8 281 73 L260 71 C277 17 218 20 235 74Z" fill="#ea9823" />
        <path d="M218 47 Q220 21 244 21" stroke="#ffe46e" strokeWidth="6" />
        <path
          d="M211 42 l18 6 M223 22 l12 13 M249 14 l-2 17 M274 26 l-14 10 M282 47 l-16 5"
          strokeWidth="4"
          stroke="#8a481c"
        />
      </g>
      {rings.map((_, i) => (
        <Tier index={i} key={i} />
      ))}
      <path
        d="M148 103Q139 73 183 64 Q205 53 232 55 M115 148 Q106 120 152 108 M89 196 Q77 164 119 155 M73 251 Q60 217 93 204 M59 303 Q49 275 76 256 M63 362 Q47 330 64 313 M345 107 Q352 80 325 68 M378 151 Q384 122 342 109 M402 200 Q415 158 374 154 M415 250 Q427 215 396 203 M431 304 Q440 273 412 255 M430 360 Q447 337 426 310"
        strokeWidth="7.5"
      />
      <g strokeWidth="5.5" stroke="#93400e" fill="url(#drip)">
        <path d="M289 103 C321 100 350 103 368 120 Q386 135 373 150 Q365 159 365 182 C365 207 341 202 342 184 L342 141 C341 126 323 125 322 140 L321 150 C319 166 299 166 300 150 L300 135 Q300 124 287 123 C271 122 272 106 289 103Z" />
        <path d="M67 275 C79 257 100 254 137 257 C154 257 151 272 140 275 Q126 274 126 292 C126 310 106 309 106 294 C106 279 91 286 91 298 L91 327 C91 347 70 345 70 328 L70 302 Q60 290 67 275Z" />
        <path d="M360 310 Q389 299 409 310 Q432 320 423 339 Q411 346 411 365 C411 387 387 383 389 364 L389 348 Q386 336 375 345 Q359 355 355 339 Q341 322 360 310Z" />
        <path
          d="M290 112 Q325 109 349 118 M351 152 L351 178 M308 144 V149 M80 278 Q91 267 111 267 M78 311 V324 M361 321 Q372 314 392 316 M398 356 V364"
          fill="none"
          stroke="#fff39a"
          strokeWidth="5.8"
        />
      </g>
      <path d="M169 365 L170 303 C170 197 315 199 322 294 L325 369Z" fill="#a34813" stroke="none" opacity=".55" />
      <path d="M179 355 V301 A67 67 0 0 1 313 301 V355Z" fill="#f3a322" strokeWidth="7.4" />
      <path d="M187 320 V300 Q193 241 249 244" stroke="#ffdb4d" strokeWidth="7" />
      <path d="M195 354 V305 A51 51 0 0 1 297 305 V354Z" fill="url(#door)" />
      <path d="M180 349 L307 349 L334 369 L332 384 Q250 396 163 384 L161 370Z" fill="#ad5a27" />
      <path
        d="M181 346 L308 346 L334 366 Q338 375 327 375 Q235 381 165 374 Q154 372 161 364Z"
        fill="#ed9843"
        strokeWidth="5.6"
      />
      <path d="M174 367 Q238 372 324 367" stroke="#ffcd75" strokeWidth="5" />
      <path d="M194 356 l34 -1 M273 361 l27 -2 M201 385 l6 -8 M309 378 l2 6" strokeWidth="3.5" stroke="#8b401f" />
      <g transform="translate(246 187)">
        <path
          d="M-11 -38 Q0 -46 10 -39 L33 -26 Q39 -23 39 -14 V16 Q39 24 30 30 L7 43 Q0 47 -10 42 L-34 28 Q-40 23 -40 16 V-13 Q-40 -23 -32 -26Z"
          fill="#a05016"
          stroke="#81401c"
          opacity=".7"
          transform="translate(0 6)"
        />
        <path
          d="M-11 -38 Q0 -46 10 -39 L33 -26 Q39 -23 39 -14 V14 Q39 23 30 28 L7 41 Q0 45 -10 40 L-34 26 Q-40 21 -40 14 V-13 Q-40 -23 -32 -26Z"
          fill="#ffda64"
          strokeWidth="6"
        />
        <path d="M-31 6 V-15 L-1 -33 L16 -24" stroke="#fff5aa" strokeWidth="6" />
        <path
          d="M-1 -23 C-7 -12 -21 -1 -19 9 A19 18 0 0 0 19 9 Q20 0 12 -9Z"
          fill="#f68410"
          stroke="#884219"
          strokeWidth="4.3"
        />
        <path d="M-10 8 Q-10 3 -6 -1" stroke="#fff6a0" strokeWidth="5" />
      </g>
      <Sprig x={147} y={126} angle={-28} scale={0.91} />
      <Daisy x={143} y={117} scale={1.21} angle={20} />
      <Daisy x={176} y={100} scale={0.77} angle={-14} />
      <Sprig x={85} y={456} angle={-28} scale={0.97} />
      <Daisy x={64} y={420} angle={21} scale={1.07} />
      <Daisy x={107} y={431} angle={-14} scale={0.78} />
      <Sprig x={403} y={456} angle={14} scale={1.03} />
      <Daisy x={413} y={410} scale={1.07} angle={26} />
      <Daisy x={374} y={438} scale={0.65} />
      <g strokeWidth="4.5">
        <path
          d="M312 461 q6 -15 -3 -28 l18 -4 q8 13 2 32 Q319 468 312 461Z M340 460 L345 440 L357 442 L352 463Z"
          fill="#fff3cd"
        />
        <path
          d="M294 434 Q285 407 308 402 Q330 394 340 422 Q343 428 337 431 Q315 439 298 438Z M334 441 Q338 426 351 427 Q366 428 368 445 Q368 451 357 449 L337 447Z"
          fill="#ef6640"
        />
        <path d="M303 416 L306 414 M322 423 l1 1 M348 436 l-1 1" stroke="#fff9d6" strokeWidth="7.6" />
      </g>
      {crowned && (
        <path d="M200 59 L188 10 L221 34 L246 4 L273 32 L305 10 L293 59Z" fill="#ffce1d" stroke="#733f12" />
      )}
    </svg>
  )
}
