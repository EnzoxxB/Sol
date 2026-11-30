import ChapterConstellation from './ChapterConstellation'

const destinations = {
  universe: {
    icon: '🌌',
    position: 'md:col-start-2 md:row-start-1',
  },
  beginning: {
    icon: '🦋',
    position: 'md:col-start-1 md:row-start-2',
  },
  memories: {
    icon: '✨',
    position: 'md:col-start-3 md:row-start-2',
  },
  distance: {
    icon: '🌙',
    position: 'md:col-start-1 md:row-start-3',
  },
  future: {
    icon: '💜',
    position: 'md:col-start-3 md:row-start-3',
  },
}

function WorldMap({
  chapters,
  onSelect,
  visitedChapterIds = [],
  memories = [],
  exploredMemoryIds = [],
}) {
  return (
    <section className="w-full max-w-5xl px-6 py-12 mx-auto">

      <header className="text-center mb-12">
        <p className="text-purple-300 text-xs tracking-[0.35em] uppercase mb-4">
          Un universo creado para nosotros
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Nuestro pequeño universo
        </h2>

        <p className="text-purple-200/80">
          Hay lugares que solo existen cuando los recorremos juntos.
        </p>
      </header>

      <div className="
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
        md:grid-rows-3 gap-5 md:gap-8
        max-w-4xl mx-auto
      ">

        {chapters.map((chapter) => {
          const destination = destinations[chapter.id] || {
            icon: '⭐',
            position: '',
          }

          const isVisited = visitedChapterIds.includes(chapter.id)

          const chapterMemories = memories.filter(
            (memory) => memory.chapterId === chapter.id
          )

          const totalMemories = chapterMemories.length

          const discoveredMemories = chapterMemories.filter(
            (memory) => exploredMemoryIds.includes(memory.id)
          ).length

          const progress = totalMemories > 0
            ? (discoveredMemories / totalMemories) * 100
            : 0

          const isCompleted =
            totalMemories > 0 &&
            discoveredMemories === totalMemories

          return (
            <button
              key={chapter.id}
              onClick={() => onSelect(chapter)}
              disabled={!chapter.available}
              aria-label={`${chapter.title}: ${discoveredMemories} de ${totalMemories} recuerdos descubiertos`}
              className={`
                ${destination.position}
                group relative min-h-44
                rounded-[2rem] p-6
                flex flex-col items-center justify-center
                text-center border backdrop-blur-md
                ${
                  isCompleted
                    ? 'border-yellow-200/50 bg-gradient-to-br from-purple-800/80 to-indigo-950/90 shadow-[0_0_40px_rgba(253,224,71,0.18)]'
                    : isVisited
                      ? 'border-purple-300/50 bg-gradient-to-br from-purple-800/70 to-indigo-950/90 shadow-[0_0_35px_rgba(168,85,247,0.25)]'
                      : 'border-purple-300/20 bg-gradient-to-br from-purple-900/70 to-indigo-950/80 shadow-[0_0_25px_rgba(147,51,234,0.12)]'
                }
                hover:border-purple-300/60
                hover:shadow-[0_0_35px_rgba(168,85,247,0.3)]
                hover:-translate-y-2
                transition-all duration-500
                disabled:opacity-40 disabled:cursor-not-allowed
              `}
            >

              {/* Estado del capítulo */}
              {isCompleted ? (
                <span className="absolute top-4 right-5 text-yellow-200 text-xl drop-shadow-[0_0_10px_rgba(253,224,71,0.9)]">
                  🌟
                </span>
              ) : isVisited ? (
                <span className="absolute top-4 right-5 text-purple-200 text-lg">
                  ✦
                </span>
              ) : null}

              {/* Icono */}
              <span className="
                text-5xl mb-4
                drop-shadow-[0_0_12px_rgba(192,132,252,0.8)]
                group-hover:scale-125
                transition-transform duration-500
              ">
                {destination.icon}
              </span>
              <ChapterConstellation
                chapterId={chapter.id}
                progress={progress}
                isVisited={isVisited}
              />
              <span className="text-purple-300 text-xs tracking-widest mb-2">
                {chapter.number}
              </span>

              <h3 className="text-white font-semibold text-lg mb-2">
                {chapter.title}
              </h3>

              <p className="text-purple-200/70 text-sm">
                {chapter.subtitle}
              </p>

              {/* Progreso de recuerdos */}
              <div className="w-full mt-5">
                <div className="flex justify-between text-xs text-purple-200/70 mb-2">
                  <span>
                    {isCompleted
                      ? 'Capítulo descubierto'
                      : 'Recuerdos descubiertos'}
                  </span>

                  <span>
                    {discoveredMemories}/{totalMemories}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-purple-950/80 overflow-hidden">
                  <div
                    className={`
                      h-full rounded-full transition-all duration-700
                      ${isCompleted
                        ? 'bg-gradient-to-r from-yellow-300 to-purple-300'
                        : 'bg-gradient-to-r from-purple-500 to-pink-300'
                      }
                    `}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <span className="mt-4 text-purple-300 text-xs opacity-80 group-hover:opacity-100">
                {isCompleted
                  ? '🌟 Volver a explorar'
                  : isVisited
                    ? '✦ Continuar explorando'
                    : 'Explorar destino ✦'}
              </span>

            </button>
          )
        })}

      </div>

      <p className="text-center text-purple-200/50 text-sm mt-10">
        ✧ Nuestro universo todavía tiene muchos lugares por descubrir ✧
      </p>

    </section>
  )
}

export default WorldMap
