
import { useEffect, useState } from 'react'

import SpaceBackground from './components/Background/SpaceBackground'
import WorldMap from './components/Navigation/WorldMap'
import ChapterView from './components/Chapters/ChapterView'
import WelcomeScreen from './components/Welcome/WelcomeScreen'
import AmbientPlayer from './components/Audio/AmbientPlayer'

import chapters from './data/chapters'
import memories from './data/memories'

function App() {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [selectedChapter, setSelectedChapter] = useState(null)
  const [sceneTransition, setSceneTransition] = useState('visible')

  const [exploredMemoryIds, setExploredMemoryIds] = useState(() => {
    return JSON.parse(
      localStorage.getItem('explored-memories') || '[]'
    )
  })
  

  const handleExploreMemory = (memory) => {
    setExploredMemoryIds((previous) => {
      if (previous.includes(memory.id)) {
        return previous
      }

      const updated = [...previous, memory.id]

      localStorage.setItem(
        'explored-memories',
        JSON.stringify(updated)
      )

      return updated
    })
  }
  const [visitedChapterIds, setVisitedChapterIds] = useState(() => {
    return JSON.parse(
      localStorage.getItem('visited-chapters') || '[]'
    )
  })

  const startJourney = () => {
    setIsTransitioning(true)

    setTimeout(() => {
      setHasEntered(true)
      setIsTransitioning(false)
    }, 1200)
  }

  const changeScene = (nextScene) => {
    setSceneTransition('leaving')

    setTimeout(() => {
      setSelectedChapter(nextScene)
      setSceneTransition('visible')
    }, 500)
  }

  const handleSelectChapter = (chapter) => {
    changeScene(chapter)

    setVisitedChapterIds((previous) => {
      if (previous.includes(chapter.id)) {
        return previous
      }

      const updated = [...previous, chapter.id]

      localStorage.setItem(
        'visited-chapters',
        JSON.stringify(updated)
      )

      return updated
    })
  }

  return (
    <>
      <SpaceBackground />

      <main className="relative z-10 min-h-screen overflow-hidden">

        {!hasEntered ? (
          <WelcomeScreen
            onStart={startJourney}
            isLeaving={isTransitioning}
          />
        ) : (<div
              key={selectedChapter?.id || 'world-map'}
              className={
                sceneTransition === 'leaving'
                  ? 'scene-leaving'
                  : 'scene-entering'
              }
            >        
          { !selectedChapter ? (
          <div className="flex flex-col items-center justify-center">
            <header className="text-center pt-16 pb-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                A un Mundo de Ti ✨
              </h1>

              <p className="text-purple-200 mt-4">
                Una historia que ni la distancia pudo separar.
              </p>
            </header>

            <div className="w-full flex flex-col items-center px-6">

              <div className="mb-8 text-center">
                <p className="text-purple-200 text-sm mb-3">
                  Nuestro viaje hasta ahora
                </p>

                <div className="w-64 h-2 rounded-full bg-purple-950/70 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-300 transition-all duration-700"
                    style={{
                      width: `${(visitedChapterIds.length / chapters.length) * 100}%`
                    }}
                  />
                </div>

                <p className="text-purple-300/70 text-xs mt-2">
                  {visitedChapterIds.length} de {chapters.length} capítulos explorados ✨
                </p>
              </div>

              <WorldMap
                chapters={chapters}
                onSelect={handleSelectChapter}
                visitedChapterIds={visitedChapterIds}
                memories={memories}
                exploredMemoryIds={exploredMemoryIds}
              />

            </div>
            </div>
          ) : (
            <ChapterView
              chapter={selectedChapter}
              memories={memories.filter(
                (memory) => memory.chapterId === selectedChapter.id
              )}
              exploredMemoryIds={exploredMemoryIds}
              onExploreMemory={handleExploreMemory}
              onBack={() => changeScene(null)}
            />
          )}
          </div>
        )}

      </main>

      <AmbientPlayer />
    </>
  )
}

export default App
