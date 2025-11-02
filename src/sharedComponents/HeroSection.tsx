interface Props {
  onGetStarted: () => void;
}

export const HeroSection = ({ onGetStarted }: Props) => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Transforma tu cuerpo con los 
            <span className="highlight"> mejores entrenadores</span>
          </h1>
          <p className="hero-description">
            Contrata entrenadores profesionales, compra productos de calidad 
            y alcanza tus objetivos fitness desde casa.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={onGetStarted}
            >
              Comenzar Ahora
            </button>
            <button className="btn-secondary">
              Ver Entrenadores
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-card">
            <div className="card-content">
              <div className="stats">
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Entrenadores</span>
                </div>
                <div className="stat">
                  <span className="stat-number">1000+</span>
                  <span className="stat-label">Productos</span>
                </div>
                <div className="stat">
                  <span className="stat-number">10k+</span>
                  <span className="stat-label">Clientes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-background">
        <div className="floating-element element-1">💪</div>
        <div className="floating-element element-2">🏋️</div>
        <div className="floating-element element-3">🥇</div>
        <div className="floating-element element-4">⚡</div>
      </div>
    </section>
  )
}
