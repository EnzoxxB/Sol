
import './WelcomeScreen.css'

function WelcomeScreen({ onStart, isLeaving }) {
  return (
    <section
      className={`welcome-screen ${isLeaving ? 'welcome-leaving' : ''}`}
    >

      <div className="welcome-content">

        <span className="welcome-eyebrow">
          ✦ UN UNIVERSO CREADO PARA TI ✦
        </span>

        <div className="welcome-symbol">
          ✨
        </div>

        <h1 className="welcome-title">
          A un Mundo de Ti
        </h1>

        <p className="welcome-subtitle">
          Una historia que ni la distancia pudo separar.
        </p>

        <div className="welcome-divider">
          <span>✧</span>
        </div>

        <div className="welcome-dedication">
          <p>
            Tú y yo, a un mundo de distancia,
            unidos por un lazo que traspasó
            el tiempo y la distancia.
          </p>

          <p className="dedication-personal">
            Este espacio es para ti, mi amor.
            Espero que lo disfrutes tanto como yo
            disfruté creándolo para ti.
          </p>

          <p className="dedication-love">
            Te amo mucho mi Sol. 💜
          </p>
        </div>

        <button
          className="welcome-button"
          onClick={onStart}
        >
          <span>Comenzar nuestro viaje</span>
          <span className="welcome-button-icon">✦</span>
        </button>

        <span className="welcome-footer">
          UNA HISTORIA EN CONSTANTE CRECIMIENTO
        </span>

      </div>
    </section>
  )
}

export default WelcomeScreen
