
import './ShootingStars.css'

const shootingStars = [
  { id: 1, top: '12%', delay: '1s', duration: '8s' },
  { id: 2, top: '28%', delay: '5s', duration: '10s' },
  { id: 3, top: '8%', delay: '12s', duration: '9s' },
]

function ShootingStars() {
  return (
    <div className="shooting-stars" aria-hidden="true">
      {shootingStars.map((star) => (
        <span
          key={star.id}
          className="shooting-star"
          style={{
            top: star.top,
            '--delay': star.delay,
            '--duration': star.duration,
          }}
        />
      ))}
    </div>
  )
}

export default ShootingStars
