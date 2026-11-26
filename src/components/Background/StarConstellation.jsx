
import './StarConstellation.css'

function StarConstellation() {
  return (
    <div className="constellation" aria-hidden="true">
      <svg viewBox="0 0 300 180">
        <g className="constellation-lines">
          <path d="M35 100 L90 45 L155 75 L215 25 L265 95" />
          <path d="M90 45 L110 135 L155 75" />
        </g>

        <g className="constellation-stars">
          <circle cx="35" cy="100" r="3" />
          <circle cx="90" cy="45" r="4" />
          <circle cx="155" cy="75" r="3" />
          <circle cx="215" cy="25" r="4" />
          <circle cx="265" cy="95" r="3" />
          <circle cx="110" cy="135" r="2.5" />
        </g>
      </svg>
    </div>
  )
}

export default StarConstellation
