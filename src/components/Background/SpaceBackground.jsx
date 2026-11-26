import './SpaceBackground.css'
import Butterflies from '../Butterflies/Butterflies'
import ShootingStars from './ShootingStars'
import StarConstellation from './StarConstellation'

function SpaceBackground() {
  return (
    <div className="space-background">
      <div className="nebula"></div>

      <div className="horizon-glow"></div>
      <div className="ambient-light"></div>

      <div className="mountains mountains-far"></div>
      <div className="stars stars-back"></div>
      <div className="stars stars-front"></div>

      <StarConstellation />

      <ShootingStars />

      <div className="mountains mountains-back"></div>
      <div className="mountains mountains-front"></div>
      <Butterflies />
    </div>
  )
}

export default SpaceBackground
