import type { ProductProps } from '../interfaces/gym.interfaces'

export const productsMock: ProductProps[] = [
  {
    id: 1,
    name: "Proteína Whey Premium",
    category: "Suplementos",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=300&h=300&fit=crop",
    description: "Proteína de suero de leche de alta calidad para maximizar el crecimiento muscular",
    stock: 25,
    isPopular: true
  },
  {
    id: 2,
    name: "Creatina Monohidrato",
    category: "Suplementos",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
    description: "Creatina pura para aumentar la fuerza y el rendimiento en el entrenamiento",
    stock: 50,
    isPopular: true
  },
  {
    id: 3,
    name: "Mancuernas Ajustables",
    category: "Equipamiento",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
    description: "Mancuernas ajustables de 2.5kg a 25kg cada una",
    stock: 8,
    isPopular: false
  },
  {
    id: 4,
    name: "Barra de Proteína",
    category: "Snacks",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=300&fit=crop",
    description: "Barra de proteína con 20g de proteína y sabor a chocolate",
    stock: 100,
    isPopular: true
  },
  {
    id: 5,
    name: "Cinturón de Pesas",
    category: "Equipamiento",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
    description: "Cinturón de pesas para entrenamientos de fuerza y estabilidad",
    stock: 15,
    isPopular: false
  },
  {
    id: 6,
    name: "BCAA en Polvo",
    category: "Suplementos",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
    description: "Aminoácidos de cadena ramificada para recuperación muscular",
    stock: 30,
    isPopular: true
  }
]
