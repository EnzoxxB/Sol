
import { useEffect, useRef, useState } from 'react'

let spotifyApiPromise

function loadSpotifyAPI() {
  if (window.SpotifyIframeApi) {
    return Promise.resolve(window.SpotifyIframeApi)
  }

  if (!spotifyApiPromise) {
    spotifyApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onSpotifyIframeApiReady

      window.onSpotifyIframeApiReady = (api) => {
        window.SpotifyIframeApi = api
        previousCallback?.(api)
        resolve(api)
      }

      let script = document.querySelector(
        'script[data-spotify-iframe-api]'
      )

      if (!script) {
        script = document.createElement('script')
        script.src = 'https://open.spotify.com/embed/iframe-api/v1'
        script.async = true
        script.dataset.spotifyIframeApi = 'true'
        script.onerror = reject
        document.body.appendChild(script)
      }
    })
  }

  return spotifyApiPromise
}

function SpotifyPlayer({ url, title }) {
  const containerRef = useRef(null)
  const controllerRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    const initializePlayer = async () => {
      try {
        const api = await loadSpotifyAPI()

        if (cancelled || !containerRef.current) return

        api.createController(
          containerRef.current,
          {
            width: '100%',
            height: 152,
            url
          },
          (controller) => {
            if (cancelled) {
              controller.destroy()
              return
            }

            controllerRef.current = controller

            controller.addListener('ready', () => {
              if (cancelled) return

              setReady(true)

              // Intentar iniciar la canción automáticamente.
              controller.play()
            })
          }
        )
      } catch (error) {
        console.error('No se pudo cargar Spotify:', error)
      }
    }

    initializePlayer()

    return () => {
      cancelled = true
      setReady(false)

      if (controllerRef.current) {
        controllerRef.current.pause()
        controllerRef.current.destroy()
        controllerRef.current = null
      }
    }
  }, [url])

  return (
    <div className="memory-spotify">
      <p className="memory-spotify-title">
        ♫ Banda sonora de este recuerdo
      </p>

      {!ready && (
        <p className="memory-spotify-loading">
          Preparando nuestra canción...
        </p>
      )}

      <div
        ref={containerRef}
        aria-label={`Reproductor de ${title}`}
      />
    </div>
  )
}

export default SpotifyPlayer
