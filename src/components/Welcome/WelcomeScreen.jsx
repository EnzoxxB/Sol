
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

        <p className="welcome-message">
          Hay encuentros que parecen escritos por el destino.
          <br />
          Historias que comienzan de una manera inesperada
          <br />
          y que terminan convirtiéndose en algo extraordinario.
        </p>

        <p className="welcome-dedication">
          Este pequeño universo es para ti, mi Sol. 💜
        </p>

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
