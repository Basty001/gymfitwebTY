import type { PlanProps } from '../interfaces/gym.interfaces'

interface Props {
  plans: PlanProps[];
  onSelectPlan: (planId: number) => void;
}

export const PlansList = ({ plans, onSelectPlan }: Props) => {
  return (
    <div className="plans-container">
      <h2 className="section-title">Planes de Entrenamiento</h2>
      <div className="plans-grid">
        {plans.map((plan) => (
          <div key={plan.id} className="plan-card">
            <div className="plan-header">
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-duration">{plan.duration} semanas</div>
            </div>
            <div className="plan-price">
              <span className="price">${plan.price}</span>
            </div>
            <p className="plan-description">{plan.description}</p>
            <ul className="plan-features">
              {plan.features.map((feature, index) => (
                <li key={index} className="feature-item">
                  <span className="feature-icon">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <button 
              className="btn-select-plan"
              onClick={() => onSelectPlan(plan.id)}
            >
              Seleccionar Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
