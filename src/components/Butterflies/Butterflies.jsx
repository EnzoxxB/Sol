import './Butterflies.css'

const butterflies = [
  { left: '12%', top: '35%', size: 42, duration: '22s', delay: '-3s' },
  { left: '76%', top: '29%', size: 55, duration: '27s', delay: '-12s' },
  { left: '87%', top: '62%', size: 34, duration: '19s', delay: '-7s' },
  { left: '25%', top: '67%', size: 48, duration: '25s', delay: '-16s' },
  { left: '56%', top: '44%', size: 29, duration: '21s', delay: '-9s' },
]

function Butterfly({ butterfly, index }) {
  const gradientId = `butterfly-gradient-${index}`

  return (
    <div
      className="butterfly"
      style={{
        '--left': butterfly.left,
        '--top': butterfly.top,
        '--size': `${butterfly.size}px`,
        '--duration': butterfly.duration,
        '--delay': butterfly.delay,
      }}
    >
      <svg
        viewBox="0 0 100 85"
        width={butterfly.size}
        height={butterfly.size}
        className="butterfly-wings"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4dfff" />
            <stop offset="45%" stopColor="#c18aff" />
            <stop offset="100%" stopColor="#8050dc" />
          </linearGradient>
        </defs>

        {/* Alas izquierdas */}
        <g className="wing wing-left">
          <path
            d="M49 40 C37 20 16 3 8 17 C0 32 13 49 45 51 Z"
            fill={`url(#${gradientId})`}
            stroke="#e9caff"
            strokeWidth="1.2"
          />
          <path
            d="M47 47 C29 41 12 47 18 65 C24 79 40 68 49 53 Z"
            fill={`url(#${gradientId})`}
            stroke="#e9caff"
            strokeWidth="1.2"
          />
        </g>

        {/* Alas derechas */}
        <g className="wing wing-right">
          <path
            d="M51 40 C63 20 84 3 92 17 C100 32 87 49 55 51 Z"
            fill={`url(#${gradientId})`}
            stroke="#e9caff"
            strokeWidth="1.2"
          />
          <path
            d="M53 47 C71 41 88 47 82 65 C76 79 60 68 51 53 Z"
            fill={`url(#${gradientId})`}
            stroke="#e9caff"
            strokeWidth="1.2"
          />
        </g>

        {/* Cuerpo */}
        <path
          d="M50 37 Q46 48 50 61 Q54 48 50 37"
          fill="#4d286f"
          stroke="#e8c9ff"
          strokeWidth="1.2"
        />

        {/* Antenas */}
        <path
          d="M49 39 Q39 23 35 25 M51 39 Q61 23 65 25"
          fill="none"
          stroke="#e9caff"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export default function Butterflies() {
  return (
    <div className="butterflies-container" aria-hidden="true">
      {butterflies.map((butterfly, index) => (
        <Butterfly
          key={index}
          butterfly={butterfly}
          index={index}
        />
      ))}
    </div>
  )
}
