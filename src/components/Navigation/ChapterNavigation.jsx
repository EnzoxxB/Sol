
function ChapterNavigation({ chapters, onSelect }) {
  return (
    <section className="w-full max-w-5xl px-6 py-12">
      <div className="text-center mb-12">
        <p className="text-purple-300 tracking-[0.35em] uppercase text-xs mb-4">
          Un universo creado para nosotros
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Nuestra historia
        </h2>

        <p className="text-purple-200/80 max-w-xl mx-auto">
          Cada estrella guarda un momento.
          Cada mundo, una parte de nuestra historia.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {chapters.map((chapter) => (
          <button
            key={chapter.id}
            onClick={() => onSelect(chapter)}
            disabled={!chapter.available}
            className="group text-left p-6 rounded-2xl
              border border-purple-300/20
              bg-purple-950/40 backdrop-blur-md
              hover:bg-purple-900/50
              hover:border-purple-300/60
              hover:-translate-y-1
              transition-all duration-300
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="text-purple-300 text-sm tracking-widest">
              CAPÍTULO {chapter.number}
            </span>

            <h3 className="text-xl font-semibold text-white mt-4 mb-2
              group-hover:text-purple-200 transition-colors">
              {chapter.title}
            </h3>

            <p className="text-sm text-purple-200/70 mb-5">
              {chapter.subtitle}
            </p>

            <span className="text-purple-300 text-sm">
              Explorar capítulo →
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ChapterNavigation
