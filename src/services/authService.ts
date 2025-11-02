import type { User, PurchaseHistory } from '../interfaces/gym.interfaces'

// Simular base de datos en localStorage
const USERS_KEY = 'gymfitweb_users';
const CURRENT_USER_KEY = 'gymfitweb_current_user';
const PURCHASE_HISTORY_KEY = 'gymfitweb_purchase_history';

// Usuario admin por defecto
const DEFAULT_ADMIN: User = {
  id: 1,
  email: 'admin@gymfitweb.com',
  password: '123456',
  name: 'Administrador',
  isAdmin: true,
  createdAt: new Date()
};

export const authService = {
  // Inicializar datos por defecto
  initializeData: () => {
    const users = localStorage.getItem(USERS_KEY);
    if (!users) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_ADMIN]));
    } else {
      // Siempre reemplazar el admin para asegurar las credenciales correctas
      const existingUsers = JSON.parse(users);
      
      // Filtrar cualquier admin anterior (por email o por ser admin)
      const filteredUsers = existingUsers.filter((user: User) => 
        user.email !== 'admin@gymfitweb.com' && 
        user.email !== 'admin' && 
        !user.isAdmin
      );
      
      // Agregar el admin correcto
      filteredUsers.push(DEFAULT_ADMIN);
      localStorage.setItem(USERS_KEY, JSON.stringify(filteredUsers));
    }
    if (!localStorage.getItem(PURCHASE_HISTORY_KEY)) {
      localStorage.setItem(PURCHASE_HISTORY_KEY, JSON.stringify([]));
    }
  },

  // Obtener usuarios
  getUsers: (): User[] => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  },

  // Guardar usuarios
  saveUsers: (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  // Registrar usuario
  register: (name: string, email: string, password: string): { success: boolean; error?: string } => {
    const users = authService.getUsers();
    const existingUser = users.find(user => user.email === email);
    
    if (existingUser) {
      return { success: false, error: 'El correo ya está registrado' };
    }
    
    const newUser: User = {
      id: Date.now(),
      email,
      password,
      name,
      isAdmin: false,
      createdAt: new Date()
    };
    
    users.push(newUser);
    authService.saveUsers(users);
    return { success: true };
  },

  // Iniciar sesión
  login: (email: string, password: string): { success: boolean; user?: User; error?: string } => {
    const users = authService.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return { success: false, error: 'Credenciales incorrectas' };
    }
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return { success: true, user };
  },

  // Cerrar sesión
  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Obtener usuario actual
  getCurrentUser: (): User | null => {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  // Verificar si está autenticado
  isAuthenticated: (): boolean => {
    return !!authService.getCurrentUser();
  },

  // Guardar historial de compra
  savePurchase: (userId: number, products: any[], totalAmount: number): void => {
    const history = authService.getPurchaseHistory();
    const newPurchase: PurchaseHistory = {
      id: Date.now(),
      userId,
      products,
      totalAmount,
      purchaseDate: new Date(),
      status: 'completed'
    };
    
    history.push(newPurchase);
    localStorage.setItem(PURCHASE_HISTORY_KEY, JSON.stringify(history));
  },

  // Obtener historial de compras
  getPurchaseHistory: (): PurchaseHistory[] => {
    const history = localStorage.getItem(PURCHASE_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  },

  // Obtener historial de un usuario específico
  getUserPurchaseHistory: (userId: number): PurchaseHistory[] => {
    const history = authService.getPurchaseHistory();
    return history.filter(purchase => purchase.userId === userId);
  },

  // Limpiar todos los datos (para desarrollo)
  clearAllData: () => {
    localStorage.removeItem(USERS_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem(PURCHASE_HISTORY_KEY);
    authService.initializeData();
  },

  // Forzar actualización del admin
  forceUpdateAdmin: () => {
    const users = authService.getUsers();
    const filteredUsers = users.filter((user: User) => 
      user.email !== 'admin@gymfitweb.com' && 
      user.email !== 'admin' && 
      !user.isAdmin
    );
    filteredUsers.push(DEFAULT_ADMIN);
    localStorage.setItem(USERS_KEY, JSON.stringify(filteredUsers));
  }
};
