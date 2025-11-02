import { useState, useEffect } from 'react'
import { CustomHeader, Navigation, HeroSection } from './sharedComponents'
import { TrainersList, ProductsList, PlansList, ContactForm, ShoppingCart, PlanSelection } from './gymComponents'
import { LoginForm, RegisterForm, UserProfile } from './authComponents'
import { AdminPanel } from './adminComponents'
import { trainersMock, productsMock, plansMock } from './mock-data'
import { authService } from './services/authService'
import type { TrainerProps, ProductProps, PlanProps, CartItem, User, PurchaseHistory } from './interfaces/gym.interfaces'
import './index.css'

export const GymFitApp = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [trainers, setTrainers] = useState<TrainerProps[]>([]);
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [plans, setPlans] = useState<PlanProps[]>([]);
  const [showContactForm, setShowContactForm] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProps | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showPlanSelection, setShowPlanSelection] = useState(false);
  const [selectedTrainerForPlan, setSelectedTrainerForPlan] = useState<number | null>(null);
  
  // Estados de autenticación
  const [user, setUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [purchaseHistory, setPurchaseHistory] = useState<PurchaseHistory[]>([]);

  useEffect(() => {
    // Inicializar datos de autenticación
    authService.initializeData();
    
    // Verificar si hay usuario logueado
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setPurchaseHistory(authService.getUserPurchaseHistory(currentUser.id));
    }
    
    // Simular carga de datos
    setTrainers(trainersMock);
    setProducts(productsMock);
    setPlans(plansMock);
  }, []);

  // Función para cerrar todos los modales
  const handleCloseAllModals = () => {
    setShowContactForm(false);
    setShowCart(false);
    setShowPlanSelection(false);
    setShowLogin(false);
    setShowRegister(false);
    setShowProfile(false);
    setSelectedTrainer(null);
    setSelectedTrainerForPlan(null);
    setAuthError(null);
  };

  // Agregar listener para tecla Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseAllModals();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  const handleContactTrainer = (trainerId: number) => {
    const trainer = trainers.find(t => t.id === trainerId);
    if (trainer) {
      setSelectedTrainer(trainer);
      setShowContactForm(true);
    }
  };

  const handleOpenCart = () => {
    setShowCart(true);
  };

  const handleSendMessage = (message: string) => {
    console.log(`Mensaje enviado a ${selectedTrainer?.name}: ${message}`);
    setShowContactForm(false);
    setSelectedTrainer(null);
  };

  const handleAddToCart = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (product && product.stock > 0) {
      const existingItem = cartItems.find(item => item.product.id === productId);
      
      if (existingItem) {
        // Si ya existe, aumentar cantidad
        if (existingItem.quantity < product.stock) {
          setCartItems(cartItems.map(item => 
            item.product.id === productId 
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ));
        }
      } else {
        // Si no existe, agregar nuevo item
        setCartItems([...cartItems, { product, quantity: 1 }]);
      }
      
      // Actualizar stock del producto
      setProducts(products.map(p => 
        p.id === productId 
          ? { ...p, stock: p.stock - 1 }
          : p
      ));
      
      console.log(`Producto ${productId} agregado al carrito`);
    }
  };

  const handleViewProduct = (productId: number) => {
    console.log(`Ver detalles del producto ${productId}`);
  };

  const handleSelectPlan = (planId: number) => {
    console.log(`Plan ${planId} seleccionado`);
    setShowPlanSelection(false);
    setSelectedTrainerForPlan(null);
  };

  const handleViewPlans = (trainerId: number) => {
    setSelectedTrainerForPlan(trainerId);
    setShowPlanSelection(true);
  };

  const handleUpdateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }

    const product = products.find(p => p.id === productId);
    const cartItem = cartItems.find(item => item.product.id === productId);
    if (product && cartItem && quantity <= product.stock + cartItem.quantity) {
      setCartItems(cartItems.map(item => 
        item.product.id === productId 
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const handleRemoveFromCart = (productId: number) => {
    const item = cartItems.find(item => item.product.id === productId);
    if (item) {
      // Restaurar stock
      setProducts(products.map(p => 
        p.id === productId 
          ? { ...p, stock: p.stock + item.quantity }
          : p
      ));
      
      // Remover del carrito
      setCartItems(cartItems.filter(item => item.product.id !== productId));
    }
  };

  const handleClearCart = () => {
    // Restaurar stock de todos los productos en el carrito
    cartItems.forEach(item => {
      setProducts(products.map(p => 
        p.id === item.product.id 
          ? { ...p, stock: p.stock + item.quantity }
          : p
      ));
    });
    
    // Limpiar el carrito completamente
    setCartItems([]);
  };

  // Funciones de autenticación
  const handleLogin = async (email: string, password: string) => {
    setIsAuthLoading(true);
    setAuthError(null);
    
    const result = authService.login(email, password);
    
    if (result.success && result.user) {
      setUser(result.user);
      setPurchaseHistory(authService.getUserPurchaseHistory(result.user.id));
      setShowLogin(false);
      setAuthError(null);
      
      // Si es admin, mostrar panel de admin
      if (result.user.isAdmin) {
        setShowAdmin(true);
        setActiveSection('admin');
      }
    } else {
      setAuthError(result.error || 'Error al iniciar sesión');
    }
    
    setIsAuthLoading(false);
  };

  const handleRegister = async (name: string, email: string, password: string) => {
    setIsAuthLoading(true);
    setAuthError(null);
    
    const result = authService.register(name, email, password);
    
    if (result.success) {
      setShowRegister(false);
      setShowLogin(true);
      setAuthError(null);
    } else {
      setAuthError(result.error || 'Error al registrarse');
    }
    
    setIsAuthLoading(false);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setPurchaseHistory([]);
    setShowProfile(false);
    setShowAdmin(false);
    setActiveSection('home');
  };

  const handlePurchaseComplete = () => {
    if (user && cartItems.length > 0) {
      const totalAmount = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      authService.savePurchase(user.id, cartItems, totalAmount);
      setPurchaseHistory(authService.getUserPurchaseHistory(user.id));
    }
  };

  const handleGetStarted = () => {
    setActiveSection('trainers');
  };

  const handleGoHome = () => {
    setActiveSection('home');
    handleCloseAllModals();
  };

  // Función para limpiar datos (solo para desarrollo)
  const handleClearData = () => {
    if (confirm('¿Estás seguro de que quieres limpiar todos los datos? Esto eliminará usuarios y compras.')) {
      authService.clearAllData();
      setUser(null);
      setPurchaseHistory([]);
      setCartItems([]);
      alert('Datos limpiados. Recarga la página para aplicar los cambios.');
    }
  };


  return (
    <>
      <Navigation 
        onSectionChange={handleSectionChange}
        activeSection={activeSection}
        user={user}
        onLogin={() => setShowLogin(true)}
        onRegister={() => setShowRegister(true)}
        onProfile={() => setShowProfile(true)}
        onLogout={handleLogout}
        onClearData={handleClearData}
        onGoHome={handleGoHome}
      />
      
      {/* Carrito flotante */}
      {cartItems.length > 0 && (
        <div className="floating-cart" onClick={handleOpenCart}>
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{cartItems.reduce((total, item) => total + item.quantity, 0)}</span>
        </div>
      )}
      
      {activeSection === 'home' && (
        <>
          <CustomHeader 
            title="GymFitWeb"
            text="Tu gimnasio digital de confianza"
            subtitle="Contrata entrenadores, compra productos y alcanza tus objetivos"
          />
          <HeroSection onGetStarted={handleGetStarted} />
        </>
      )}

      {activeSection === 'trainers' && (
        <>
          <CustomHeader 
            title="Entrenadores Profesionales"
            text="Conecta con los mejores entrenadores certificados"
          />
          <TrainersList 
            trainers={trainers}
            onContactTrainer={handleContactTrainer}
            onViewPlans={handleViewPlans}
          />
        </>
      )}

      {activeSection === 'products' && (
        <>
          <CustomHeader 
            title="Productos de Gimnasio"
            text="Todo lo que necesitas para tu entrenamiento"
          />
          <ProductsList 
            products={products}
            onAddToCart={handleAddToCart}
            onViewProduct={handleViewProduct}
          />
        </>
      )}

      {activeSection === 'plans' && (
        <>
          <CustomHeader 
            title="Planes de Entrenamiento"
            text="Elige el plan que mejor se adapte a tus objetivos"
          />
          <PlansList 
            plans={plans}
            onSelectPlan={handleSelectPlan}
          />
        </>
      )}

      {activeSection === 'contact' && (
        <>
          <CustomHeader 
            title="Contacto"
            text="¿Tienes alguna pregunta? Estamos aquí para ayudarte"
          />
          <div className="contact-section">
            <div className="contact-info">
              <h3>Información de Contacto</h3>
              <p>📧 Email: info@gymfitweb.com</p>
              <p>📱 Teléfono: +1 (555) 123-4567</p>
              <p>📍 Dirección: 123 Fitness Street, Gym City</p>
            </div>
          </div>
        </>
      )}

      {activeSection === 'admin' && user?.isAdmin && (
        <>
          <CustomHeader 
            title="Panel de Administración"
            text="Gestiona productos y configuración del sistema"
          />
          <AdminPanel 
            products={products}
            onAddProduct={(product) => {
              const newProduct = { ...product, id: Date.now() };
              setProducts([...products, newProduct]);
            }}
            onUpdateProduct={(id, updates) => {
              setProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
            }}
            onDeleteProduct={(id) => {
              setProducts(products.filter(p => p.id !== id));
            }}
          />
        </>
      )}

      {showContactForm && selectedTrainer && (
        <ContactForm
          trainerName={selectedTrainer.name}
          onSendMessage={handleSendMessage}
          onClose={() => {
            setShowContactForm(false);
            setSelectedTrainer(null);
          }}
        />
      )}

      {showCart && (
        <ShoppingCart
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onPurchaseComplete={handlePurchaseComplete}
          onClose={() => setShowCart(false)}
        />
      )}

      {showLogin && (
        <LoginForm
          onLogin={handleLogin}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
          onClose={() => setShowLogin(false)}
          isLoading={isAuthLoading}
          error={authError}
        />
      )}

      {showRegister && (
        <RegisterForm
          onRegister={handleRegister}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
          onClose={() => setShowRegister(false)}
          isLoading={isAuthLoading}
          error={authError}
        />
      )}

      {showProfile && user && (
        <UserProfile
          user={user}
          purchaseHistory={purchaseHistory}
          onLogout={handleLogout}
        />
      )}

      {showPlanSelection && selectedTrainerForPlan && (
        <PlanSelection
          plans={plans.filter(plan => plan.trainerId === selectedTrainerForPlan)}
          onSelectPlan={handleSelectPlan}
          onClose={() => {
            setShowPlanSelection(false);
            setSelectedTrainerForPlan(null);
          }}
        />
      )}
    </>
  )
}
