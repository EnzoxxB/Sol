
import './ChapterView.css'
import { useState } from 'react'
import MemoryModal from '../Memories/MemoryModal'
import ChapterEnvironment from './ChapterEnvironment'
import './ChapterEnvironment.css'

function ChapterView({
  chapter,
  memories,
  exploredMemoryIds,
  onExploreMemory,
  onBack
}) {
  const [activeMemory, setActiveMemory] = useState(null)

  return (
    <section
      className={`chapter-scene chapter-enter scene-${chapter.scene} w-full max-w-5xl px-6 py-12 mx-auto`}
    >
      <ChapterEnvironment scene={chapter.scene} />
      {/* Encabezado */}
      <div className="text-center mb-12">
        <span className="text-purple-300 tracking-[0.3em] text-xs">
          CAPÍTULO {chapter.number}
        </span>

        <h2 className="text-4xl md:text-6xl font-bold text-white mt-5 mb-4">
          {chapter.title}
        </h2>

        <p className="text-purple-200 text-lg">
          {chapter.subtitle}
        </p>

        <div className="w-20 h-px bg-purple-300/50 mx-auto mt-8" />
      </div>

      {/* Introducción */}
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-purple-100/80 text-lg leading-relaxed">
          {chapter.description}
        </p>
      </div>

      {/* Recuerdos */}
      <div className="max-w-3xl mx-auto">
        <h3 className="text-2xl text-white font-semibold text-center mb-8">
          Recuerdos de este capítulo ✨
        </h3>

        {memories?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            
          {memories.map((memory) => {
            const isExplored = exploredMemoryIds.includes(memory.id)

            return (
              <article
                key={memory.id}
                className="memory-card rounded-2xl border border-purple-300/20
                  bg-purple-950/40 backdrop-blur-md overflow-hidden
                  hover:border-purple-300/50 transition-all duration-300
                  cursor-pointer hover:-translate-y-1"
                onClick={() => {
                  setActiveMemory(memory)
                  onExploreMemory(memory)
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveMemory(memory)
                    onExploreMemory(memory)
                  }
                }}
              >
                {memory.image && (
                  <img
                    src={memory.image}
                    alt={memory.title}
                    className="memory-card-image w-full object-cover"
                  />
                )}

                <div className="memory-card-body p-6">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-purple-300 text-xs uppercase tracking-widest">
                      {memory.type === 'image' && '📷 Fotografía'}
                      {memory.type === 'letter' && '💌 Carta'}
                      {memory.type === 'song' && '🎵 Canción'}
                      {memory.type === 'video' && '🎬 Video'}
                    </span>

                    {memory.date && (
                      <span className="text-purple-300/60 text-xs">
                        {memory.date}
                      </span>
                    )}
                  </div>

                  <h4 className="memory-card-title text-white text-xl font-semibold mb-3">
                    {memory.title}
                  </h4>

                  <p className="memory-card-description text-purple-200/80 leading-relaxed">
                    {memory.description}
                  </p>

                  <div className={`mt-auto pt-4 text-xs ${
                    isExplored
                      ? 'text-purple-300'
                      : 'text-purple-300/50'
                  }`}>
                    {isExplored ? '✦ Descubierto' : '✧ Por descubrir'}
                  </div>
                </div>
              </article>
            )
          })}
          </div>
        ) : (
          <div className="text-center rounded-2xl border border-purple-300/20
            bg-purple-950/30 backdrop-blur-md p-10">
            <span className="text-4xl">🌙</span>
            <p className="text-purple-200 mt-4">
              Todavía quedan recuerdos por agregar a este capítulo.
            </p>
            <p className="text-purple-300/60 text-sm mt-2">
              Esta historia seguirá creciendo con el tiempo...
            </p>
          </div>
        )}
      </div>

      {/* Volver */}
      <div className="text-center mt-14">
        <button
          onClick={onBack}
          className="px-7 py-3 rounded-full border border-purple-300/40
          text-purple-200 hover:bg-purple-400/20
          hover:border-purple-200 transition-all duration-300"
        >
          ← Volver al universo
        </button>
      </div>

      {/* Modal */}
      <MemoryModal
        memory={activeMemory}
        onClose={() => setActiveMemory(null)}
      />
    </section>
  )
}

export default ChapterView
