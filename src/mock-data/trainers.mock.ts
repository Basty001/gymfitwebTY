import type { TrainerProps } from '../interfaces/gym.interfaces'

export const trainersMock: TrainerProps[] = [
  {
    id: 1,
    name: "Carlos Mendoza",
    specialty: "Musculación",
    experience: 8,
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=face",
    bio: "Especialista en musculación con más de 8 años de experiencia. Certificado en entrenamiento funcional y nutrición deportiva.",
    pricePerHour: 50,
    isAvailable: true
  },
  {
    id: 2,
    name: "Ana García",
    specialty: "CrossFit",
    experience: 6,
    rating: 4.8,
    avatar: "https://images.unsplash.com/photo-1594824388852-8a0b4a1b8b8b?w=300&h=300&fit=crop&crop=face",
    bio: "Entrenadora de CrossFit certificada. Especializada en entrenamientos de alta intensidad y preparación física integral.",
    pricePerHour: 45,
    isAvailable: true
  },
  {
    id: 3,
    name: "Miguel Torres",
    specialty: "Yoga",
    experience: 10,
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "Instructor de Yoga con 10 años de experiencia. Especializado en Hatha y Vinyasa Yoga para todos los niveles.",
    pricePerHour: 40,
    isAvailable: false
  },
  {
    id: 4,
    name: "Sofia López",
    specialty: "Pilates",
    experience: 5,
    rating: 4.7,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    bio: "Instructora de Pilates certificada. Especializada en rehabilitación y fortalecimiento del core.",
    pricePerHour: 35,
    isAvailable: true
  }
]
