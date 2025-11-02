import type { TrainerProps } from '../interfaces/gym.interfaces'

interface Props {
  trainers: TrainerProps[];
  onContactTrainer: (trainerId: number) => void;
  onViewPlans: (trainerId: number) => void;
}

export const TrainersList = ({ trainers, onContactTrainer, onViewPlans }: Props) => {
  return (
    <div className="trainers-container">
      <h2 className="section-title">Nuestros Entrenadores</h2>
      <div className="trainers-grid">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="trainer-card">
            <div className="trainer-image">
              <img src={trainer.avatar} alt={trainer.name} />
              <div className={`availability-badge ${trainer.isAvailable ? 'available' : 'unavailable'}`}>
                {trainer.isAvailable ? 'Disponible' : 'Ocupado'}
              </div>
            </div>
            <div className="trainer-info">
              <h3 className="trainer-name">{trainer.name}</h3>
              <p className="trainer-specialty">{trainer.specialty}</p>
              <div className="trainer-rating">
                <span className="stars">⭐</span>
                <span className="rating-value">{trainer.rating}</span>
                <span className="experience">({trainer.experience} años exp.)</span>
              </div>
              <p className="trainer-bio">{trainer.bio}</p>
              <div className="trainer-price">
                <span className="price">${trainer.pricePerHour}/hora</span>
              </div>
              <div className="trainer-actions">
                <button 
                  className="btn-contact"
                  onClick={() => onContactTrainer(trainer.id)}
                  disabled={!trainer.isAvailable}
                >
                  Contactar
                </button>
                <button 
                  className="btn-plans"
                  onClick={() => onViewPlans(trainer.id)}
                >
                  Ver Planes
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
