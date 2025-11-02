import { useState } from 'react'
import type { PlanProps } from '../interfaces/gym.interfaces'

interface Props {
  plans: PlanProps[];
  onSelectPlan: (planId: number) => void;
  onClose: () => void;
}

export const PlanSelection = ({ plans, onSelectPlan, onClose }: Props) => {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSelectPlan = (planId: number) => {
    setSelectedPlan(planId);
  };

  const handleConfirmPlan = () => {
    if (selectedPlan) {
      setIsProcessing(true);
      // Simular proceso de contratación
      setTimeout(() => {
        alert('¡Plan contratado con éxito! Tu entrenador se pondrá en contacto contigo pronto.');
        onSelectPlan(selectedPlan);
        onClose();
      }, 2000);
    }
  };

  if (isProcessing) {
    return (
      <div className="plan-modal">
        <div className="plan-content">
          <div className="processing-animation">
            <div className="loading-spinner"></div>
            <h3>Procesando tu plan...</h3>
            <p>Conectando con tu entrenador</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="plan-modal">
      <div className="plan-content">
        <div className="plan-header">
          <h3>💪 Selecciona tu Plan de Entrenamiento</h3>
          <div className="plan-header-actions">
            <button className="btn-back" onClick={onClose}>
              ← Volver a Entrenadores
            </button>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
        </div>
        
        <div className="plans-selection">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`plan-option ${selectedPlan === plan.id ? 'selected' : ''}`}
              onClick={() => handleSelectPlan(plan.id)}
            >
              <div className="plan-option-header">
                <h4>{plan.name}</h4>
                <div className="plan-price">${plan.price}</div>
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
              <div className="plan-duration">{plan.duration} semanas</div>
            </div>
          ))}
        </div>
        
        <div className="plan-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button 
            className="btn-confirm-plan"
            onClick={handleConfirmPlan}
            disabled={!selectedPlan}
          >
            {selectedPlan ? 'Contratar Plan' : 'Selecciona un Plan'}
          </button>
        </div>
      </div>
    </div>
  )
}
