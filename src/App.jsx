
import { useState } from 'react'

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

  const startJourney = () => {
    setIsTransitioning(true)

    setTimeout(() => {
      setHasEntered(true)
      setIsTransitioning(false)
    }, 1200)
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
        ) : !selectedChapter ? (
          <div className="flex flex-col items-center justify-center">
            <header className="text-center pt-16 pb-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                A un Mundo de Ti ✨
              </h1>

              <p className="text-purple-200 mt-4">
                Una historia que ni la distancia pudo separar.
              </p>
            </header>

            <WorldMap
              chapters={chapters}
              onSelect={setSelectedChapter}
            />
          </div>
        ) : (
          <ChapterView
            chapter={selectedChapter}
            memories={memories.filter(
              (memory) => memory.chapterId === selectedChapter.id
            )}
            onBack={() => setSelectedChapter(null)}
          />
        )}

      </main>

      <AmbientPlayer />
    </>
  )
}

export default App
