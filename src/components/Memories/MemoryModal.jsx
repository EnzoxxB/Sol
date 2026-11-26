
import './MemoryModal.css'

function MemoryModal({ memory, onClose }) {
  if (!memory) return null

  return (
    <div
      className="memory-modal-overlay"
      onClick={onClose}
    >
      <article
        className="memory-modal"
        onClick={(event) => event.stopPropagation()}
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
            {memory.type === 'image' && '📷 Fotografía'}
            {memory.type === 'letter' && '💌 Carta'}
            {memory.type === 'song' && '🎵 Canción'}
            {memory.type === 'video' && '🎬 Video'}
          </span>

          <h2 className="text-3xl font-bold text-white mt-3 mb-2">
            {memory.title}
          </h2>

          {memory.date && (
            <p className="text-purple-300/60 text-sm mb-6">
              {memory.date}
            </p>
          )}

          {memory.image && (
            <img
              src={memory.image}
              alt={memory.title}
              className="memory-modal-image"
            />
          )}

          <p className="text-purple-100/80 leading-relaxed mt-5">
            {memory.description}
          </p>

          {memory.type === 'letter' && memory.content && (
            <div className="memory-letter">
              {memory.content}
            </div>
          )}

          {(memory.type === 'song' || memory.type === 'video') &&
            memory.url && (
              <a
                href={memory.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 text-purple-300 hover:text-white"
              >
                {memory.type === 'song'
                  ? '▶ Escuchar canción'
                  : '▶ Ver video'}
              </a>
            )}
        </div>
      </article>
    </div>
  )
}

export default MemoryModal
