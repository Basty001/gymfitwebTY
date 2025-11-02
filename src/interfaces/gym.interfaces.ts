export interface TrainerProps {
  id: number;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  avatar: string;
  bio: string;
  pricePerHour: number;
  isAvailable: boolean;
}

export interface ProductProps {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  stock: number;
  isPopular: boolean;
}

export interface PlanProps {
  id: number;
  name: string;
  duration: number; // en semanas
  price: number;
  description: string;
  features: string[];
  trainerId: number;
}

export interface MessageProps {
  id: number;
  trainerId: number;
  userId: number;
  message: string;
  timestamp: Date;
  isFromUser: boolean;
}

export interface ResponseProps {
  ok: boolean;
  statusCode: number;
  data: any;
}

export interface CartItem {
  product: ProductProps;
  quantity: number;
}

export interface PurchasedPlan {
  plan: PlanProps;
  purchaseDate: Date;
  status: 'active' | 'completed' | 'cancelled';
}

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  isAdmin: boolean;
  createdAt: Date;
}

export interface PurchaseHistory {
  id: number;
  userId: number;
  products: CartItem[];
  totalAmount: number;
  purchaseDate: Date;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
