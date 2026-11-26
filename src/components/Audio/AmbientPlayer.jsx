
import { useEffect, useRef, useState } from 'react'
import './AmbientPlayer.css'

function AmbientPlayer() {
  const audioRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)

  const [isMuted, setIsMuted] = useState(
    () => localStorage.getItem('ambient-muted') === 'true'
  )

  const [volume, setVolume] = useState(
    () => Number(localStorage.getItem('ambient-volume') ?? 35)
  )

  useEffect(() => {
    localStorage.setItem('ambient-muted', String(isMuted))
  }, [isMuted])

  useEffect(() => {
    localStorage.setItem('ambient-volume', String(volume))
  }, [volume])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
      audioRef.current.muted = isMuted
    }
  }, [volume, isMuted])

  const togglePlayback = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (isPlaying) {
      audio.pause()
      return
    }

    try {
      await audio.play()
    } catch (error) {
      console.error('No se pudo reproducir el audio:', error)
    }
  }

  const handleVolumeChange = (event) => {
    setVolume(Number(event.target.value))
  }

  return (
    <div className="ambient-player">
      <audio
        ref={audioRef}
        src="/audio/ambient.mp3"
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div className="ambient-player-info">
        <span className={`ambient-player-icon ${isPlaying ? 'music-playing' : ''}`}>
          ♫
        </span>

        <div>
          <p className="ambient-player-title">
            Nuestro universo
          </p>
          <p className="ambient-player-subtitle">
            Música ambiental
          </p>
        </div>
      </div>

      <div className="ambient-player-controls">
        <button
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
          title={isPlaying ? 'Pausar' : 'Reproducir'}
          className="ambient-play-button"
        >
          {isPlaying ? 'Ⅱ' : '▶'}
        </button>

        <button
          onClick={() => setIsMuted(!isMuted)}
          aria-label={isMuted ? 'Activar sonido' : 'Silenciar música'}
          title={isMuted ? 'Activar sonido' : 'Silenciar'}
          className="ambient-volume-button"
        >
          {isMuted || volume === 0 ? '×' : '♪'}
        </button>

        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={handleVolumeChange}
          aria-label="Volumen de la música"
          className="ambient-volume-slider"
        />

        <span className="ambient-volume-value">
          {volume}%
        </span>
      </div>
    </div>
  )
}

export default AmbientPlayer
