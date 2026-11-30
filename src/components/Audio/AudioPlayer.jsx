
import { useEffect, useRef, useState } from 'react'
import './AudioPlayer.css'

function AudioPlayer({ src, title }) {
  const audioRef = useRef(null)
  const fadeRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [needsInteraction, setNeedsInteraction] = useState(false)

  // Volumen final: 18%. Subida gradual durante aproximadamente 3 segundos.
  const targetVolume = 0.18

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let cancelled = false

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration || 0)
    const handleEnded = () => setIsPlaying(false)

    const startWithFade = async () => {
      audio.volume = 0

      try {
        await audio.play()

        if (cancelled) {
          audio.pause()
          return
        }

        setIsPlaying(true)
        setNeedsInteraction(false)

        let volume = 0

        fadeRef.current = setInterval(() => {
          volume = Math.min(volume + 0.01, targetVolume)
          audio.volume = volume

          if (volume >= targetVolume) {
            clearInterval(fadeRef.current)
            fadeRef.current = null
          }
        }, 170)
      } catch (error) {
        if (!cancelled) {
          setNeedsInteraction(true)
          setIsPlaying(false)
          console.info('El navegador requiere interacción para reproducir audio.')
        }
      }
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)

    startWithFade()

    return () => {
      cancelled = true
      clearInterval(fadeRef.current)
      audio.pause()
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [src])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        audio.volume = 0
        await audio.play()

        setIsPlaying(true)
        setNeedsInteraction(false)

        clearInterval(fadeRef.current)

        let volume = 0
        fadeRef.current = setInterval(() => {
          volume = Math.min(volume + 0.01, targetVolume)
          audio.volume = volume

          if (volume >= targetVolume) {
            clearInterval(fadeRef.current)
            fadeRef.current = null
          }
        }, 170)
      } catch (error) {
        console.error('No se pudo reproducir el audio:', error)
      }
    } else {
      audio.pause()
      clearInterval(fadeRef.current)
      setIsPlaying(false)
    }
  }

  const handleSeek = (event) => {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration)) return

    audio.currentTime = Number(event.target.value)
    setCurrentTime(audio.currentTime)
  }

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return '0:00'

    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)

    return `${minutes}:${String(seconds).padStart(2, '0')}`
  }

  return (
    <div className="memory-audio">
      <audio ref={audioRef} src={src} preload="auto" />

      <div className="audio-heading">
        <span className="audio-note">♫</span>
        <div>
          <span className="audio-eyebrow">BANDA SONORA</span>
          <p className="audio-title">{title}</p>
        </div>
        <span className={`audio-indicator ${isPlaying ? 'playing' : ''}`}>
          {isPlaying ? '♪' : '♫'}
        </span>
      </div>

      <div className="audio-controls">
        <button
          className="audio-play-button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
        >
          {isPlaying ? 'Ⅱ' : '▶'}
        </button>

        <div className="audio-track">
          <input
            className="audio-progress"
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            style={{
              '--progress': duration
                ? `${(currentTime / duration) * 100}%`
                : '0%'
            }}
            aria-label="Progreso de la canción"
          />

          <div className="audio-time">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {needsInteraction && (
        <p className="audio-hint">
          Toca reproducir para escuchar nuestra canción 💜
        </p>
      )}
    </div>
  )
}

export default AudioPlayer
