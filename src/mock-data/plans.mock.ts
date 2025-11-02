import type { PlanProps } from '../interfaces/gym.interfaces'

export const plansMock: PlanProps[] = [
  {
    id: 1,
    name: "Plan Básico",
    duration: 4,
    price: 199.99,
    description: "Plan de entrenamiento básico para principiantes",
    features: [
      "4 sesiones de entrenamiento",
      "Plan de alimentación básico",
      "Seguimiento semanal",
      "Acceso a app móvil"
    ],
    trainerId: 1
  },
  {
    id: 2,
    name: "Plan Intermedio",
    duration: 8,
    price: 349.99,
    description: "Plan de entrenamiento intermedio con seguimiento personalizado",
    features: [
      "8 sesiones de entrenamiento",
      "Plan de alimentación personalizado",
      "Seguimiento diario",
      "Acceso a app móvil",
      "Consultas ilimitadas"
    ],
    trainerId: 2
  },
  {
    id: 3,
    name: "Plan Premium",
    duration: 12,
    price: 499.99,
    description: "Plan premium con entrenamiento completo y seguimiento 24/7",
    features: [
      "12 sesiones de entrenamiento",
      "Plan de alimentación premium",
      "Seguimiento 24/7",
      "Acceso a app móvil",
      "Consultas ilimitadas",
      "Análisis de composición corporal"
    ],
    trainerId: 1
  }
]
