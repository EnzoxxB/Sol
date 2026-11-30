
function ChapterEnvironment({ scene }) {
  return (
    <div className={`chapter-environment environment-${scene}`}>
      {scene === 'intro' && (
        <>
          <div className="environment-orb orb-one" />
          <div className="environment-orb orb-two" />
          <div className="environment-orb orb-three" />
        </>
      )}

      {scene === 'beginning' && (
        <>
          <div className="environment-glow glow-pink" />
          <div className="environment-particle particle-one">✦</div>
          <div className="environment-particle particle-two">✧</div>
          <div className="environment-particle particle-three">✦</div>
        </>
      )}

      {scene === 'memories' && (
        <>
          <div className="environment-glow glow-blue" />
          <div className="environment-particle particle-one">✧</div>
          <div className="environment-particle particle-two">✦</div>
          <div className="environment-particle particle-three">✧</div>
        </>
      )}

      {scene === 'distance' && (
        <>
          <div className="environment-horizon horizon-left" />
          <div className="environment-horizon horizon-right" />
          <div className="environment-bridge" />
        </>
      )}

      {scene === 'future' && (
        <>
          <div className="environment-glow glow-gold" />
          <div className="environment-path" />
          <div className="environment-particle particle-one">✦</div>
          <div className="environment-particle particle-two">✧</div>
        </>
      )}
    </div>
  )
}

export default ChapterEnvironment
