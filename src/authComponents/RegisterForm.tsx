import { useState } from 'react'

interface Props {
  onRegister: (name: string, email: string, password: string) => void;
  onSwitchToLogin: () => void;
  onClose: () => void;
  isLoading: boolean;
  error: string | null;
}

export const RegisterForm = ({ onRegister, onSwitchToLogin, onClose, isLoading, error }: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      return;
    }
    if (name.trim() && email.trim() && password.trim()) {
      onRegister(name, email, password);
    }
  };

  return (
    <div className="auth-modal">
      <div className="auth-content">
        <div className="auth-header">
          <h2>📝 Registrarse</h2>
          <p>Crea tu cuenta en GymFitWeb</p>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="name">Nombre Completo</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre completo"
              required
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              required
              minLength={6}
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repite tu contraseña"
              required
              disabled={isLoading}
            />
            {password && confirmPassword && password !== confirmPassword && (
              <span className="password-error">Las contraseñas no coinciden</span>
            )}
          </div>
          
          <button 
            type="submit" 
            className="btn-register"
            disabled={isLoading || password !== confirmPassword}
          >
            {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
          </button>
        </form>
        
        <div className="auth-footer">
          <p>¿Ya tienes cuenta?</p>
          <button 
            className="btn-switch"
            onClick={onSwitchToLogin}
            disabled={isLoading}
          >
            Inicia sesión aquí
          </button>
        </div>
      </div>
    </div>
  )
}
