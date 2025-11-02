import { useState } from 'react'
import type { User } from '../interfaces/gym.interfaces'

interface Props {
  onSectionChange: (section: string) => void;
  activeSection: string;
  user: User | null;
  onLogin: () => void;
  onRegister: () => void;
  onProfile: () => void;
  onLogout: () => void;
  onClearData: () => void;
  onGoHome: () => void;
}

export const Navigation = ({ onSectionChange, activeSection, user, onLogin, onRegister, onProfile, onLogout, onClearData, onGoHome }: Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'trainers', label: 'Entrenadores', icon: '💪' },
    { id: 'products', label: 'Productos', icon: '🛍️' },
    { id: 'plans', label: 'Planes', icon: '📋' },
    { id: 'contact', label: 'Contacto', icon: '💬' }
  ];

  if (user?.isAdmin) {
    navItems.push({ id: 'admin', label: 'Admin', icon: '👑' });
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo" onClick={onGoHome} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">💪</span>
          <span className="logo-text">GymFitWeb</span>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'nav-menu-open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'nav-item-active' : ''}`}
              onClick={() => {
                onSectionChange(item.id);
                setIsMenuOpen(false);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="nav-actions">
          {user ? (
            <div className="user-actions">
              <span className="user-name">Hola, {user.name}</span>
              <button className="btn-profile" onClick={onProfile}>
                👤
              </button>
              <button className="btn-logout" onClick={onLogout}>
                🚪
              </button>
            </div>
          ) : (
            <div className="auth-actions">
              <button className="btn-login" onClick={onLogin}>
                🔐
              </button>
              <button className="btn-register" onClick={onRegister}>
                📝
              </button>
            </div>
          )}
          
          {/* Botón temporal para limpiar datos */}
          <button 
            className="btn-clear-data" 
            onClick={onClearData}
            title="Limpiar datos (solo desarrollo)"
          >
            🗑️
          </button>
        </div>

        <button 
          className="nav-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </button>
      </div>
    </nav>
  )
}
