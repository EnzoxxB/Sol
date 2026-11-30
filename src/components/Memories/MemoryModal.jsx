
import { useState } from 'react'
import './MemoryModal.css'
import SpotifyPlayer from './SpotifyPlayer'
import AudioPlayer from '../Audio/AudioPlayer'

const memoryTypes = {
  image: { icon: '📷', label: 'Fotografía' },
  letter: { icon: '💌', label: 'Carta' },
  song: { icon: '🎵', label: 'Canción' },
  playlist: { icon: '🎧', label: 'Playlist' },
  video: { icon: '🎬', label: 'Video' }
}

function MemoryModal({ memory, onClose }) {
  const [imageExpanded, setImageExpanded] = useState(false)
  const [activeLetterIndex, setActiveLetterIndex] = useState(null)

  if (!memory) return null

  const type = memoryTypes[memory.type] || {
    icon: '✨',
    label: 'Recuerdo especial'
  }

  return (
    <div
      className="memory-modal-overlay"
      onClick={onClose}
    >
      <article
        className={`memory-modal memory-modal-${memory.type}`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-title"
      >
        <button
          onClick={onClose}
          className="memory-modal-close"
          aria-label="Cerrar recuerdo"
        >
          ✕
        </button>

        <div className="memory-modal-content">

          <span className="text-purple-300 text-xs uppercase tracking-widest">
            {type.icon} {type.label}
          </span>

          <h2
            id="memory-title"
            className="text-3xl font-bold text-white mt-3 mb-2"
          >
            {memory.title}
          </h2>

          {memory.subtitle && (
            <p className="text-purple-200/80 text-sm mb-3">
              {memory.subtitle}
            </p>
          )}

          {memory.date && (
            <p className="text-purple-300/60 text-sm mb-6">
              {memory.date}
            </p>
          )}

          {memory.image && (
            <button
              className="memory-image-button"
              onClick={() => setImageExpanded(true)}
              aria-label="Ampliar fotografía"
            >
              <img
                src={memory.image}
                alt={memory.title}
                className="memory-modal-image"
              />
              <span>✧ Toca para ampliar ✧</span>
            </button>
          )}

          {memory.description && (
            <p className="text-purple-100/80 leading-relaxed mt-5">
              {memory.description}
            </p>
          )}

          {memory.letters && (
            <div className="memory-letters">
              {activeLetterIndex === null ? (
                <>
                  <p className="memory-letters-intro">
                    Dos cartas, escritas desde dos lugares distintos,
                    pero con el corazón contando la misma historia. 💜
                  </p>

                  <div className="memory-letters-list">
                    {memory.letters.map((letter, index) => (
                      <button
                        key={index}
                        className="memory-envelope"
                        onClick={() => setActiveLetterIndex(index)}
                      >
                        <span className="memory-envelope-icon">💌</span>
                        <span className="memory-envelope-author">
                          {letter.author}
                        </span>
                        <span className="memory-envelope-title">
                          {letter.title}
                        </span>
                        <span className="memory-envelope-action">
                          Abrir carta ✧
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="memory-letter-view">
                  <button
                    className="memory-letter-back"
                    onClick={() => setActiveLetterIndex(null)}
                  >
                    ← Volver a las cartas
                  </button>

                  <span className="memory-letter-author">
                    {memory.letters[activeLetterIndex].author}
                  </span>

                  <h3>{memory.letters[activeLetterIndex].title}</h3>

                  <div className="memory-letter-content">
                    {memory.letters[activeLetterIndex].content}
                  </div>

                  {activeLetterIndex === 0 && memory.letters.length > 1 && (
                    <button
                      className="memory-letter-next"
                      onClick={() => setActiveLetterIndex(1)}
                    >
                      Leer la carta de Enzo 💜
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {memory.type === 'letter' && memory.content && (
            <div className="memory-letter">
              {memory.content}
            </div>
          )}

          {memory.type === 'song' && memory.song && (
            <p className="text-purple-200/80 mt-5">
              ♫ {memory.song}
            </p>
          )}

          {memory.type === 'playlist' && memory.spotifyEmbedUrl && (
            <div className="memory-playlist">
              <iframe
                src={memory.spotifyEmbedUrl}
                title={memory.title || 'Playlist de Spotify'}
                width="100%"
                height="352"
                style={{ borderRadius: '12px', border: 0 }}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />

              {memory.spotifyPlaylistUrl && (
                <a
                  href={memory.spotifyPlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="memory-playlist-link"
                >
                  Abrir playlist en Spotify ↗
                </a>
              )}
            </div>
          )}

          {memory.location && (
            <p className="text-purple-200/60 text-sm mt-4">
              📍 {memory.location}
            </p>
          )}

          {memory.surprise && (
            <div className="memory-surprise">
              <span>✧ Un detalle para ti ✧</span>
              <p>{memory.surprise}</p>
            </div>
          )}

          {memory.audio && (
            <AudioPlayer
              key={memory.id}
              src={memory.audio}
              title={memory.song || memory.title}
            />
          )}

          {memory.embedUrl && (
            <SpotifyPlayer
              key={memory.id}
              url={memory.embedUrl}
              title={memory.song || memory.title}
            />
          )}

        </div>

        {imageExpanded && (
          <div
            className="memory-image-lightbox"
            onClick={() => setImageExpanded(false)}
          >
            <button
              className="lightbox-close"
              onClick={() => setImageExpanded(false)}
              aria-label="Cerrar fotografía"
            >
              ✕
            </button>

            <img
              src={memory.image}
              alt={memory.title}
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        )}
      </article>
    </div>
  )
}

export default MemoryModal
