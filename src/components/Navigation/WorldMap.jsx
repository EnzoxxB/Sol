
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

function WorldMap({ chapters, onSelect }) {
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

          return (
            <button
              key={chapter.id}
              onClick={() => onSelect(chapter)}
              disabled={!chapter.available}
              className={`
                ${destination.position}
                group relative min-h-44
                rounded-[2rem] p-6
                flex flex-col items-center justify-center
                text-center
                border border-purple-300/20
                bg-gradient-to-br from-purple-900/70 to-indigo-950/80
                backdrop-blur-md
                shadow-[0_0_25px_rgba(147,51,234,0.12)]
                hover:border-purple-300/60
                hover:shadow-[0_0_35px_rgba(168,85,247,0.3)]
                hover:-translate-y-2
                transition-all duration-500
                disabled:opacity-40 disabled:cursor-not-allowed
              `}
            >
              <span className="
                text-5xl mb-4
                drop-shadow-[0_0_12px_rgba(192,132,252,0.8)]
                group-hover:scale-125
                transition-transform duration-500
              ">
                {destination.icon}
              </span>

              <span className="text-purple-300 text-xs tracking-widest mb-2">
                {chapter.number}
              </span>

              <h3 className="text-white font-semibold text-lg mb-2">
                {chapter.title}
              </h3>

              <p className="text-purple-200/70 text-sm">
                {chapter.subtitle}
              </p>

              <span className="mt-4 text-purple-300 text-xs opacity-70 group-hover:opacity-100">
                Explorar destino ✦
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
