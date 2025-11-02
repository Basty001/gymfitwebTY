import { useState } from 'react'
import type { User, PurchaseHistory } from '../interfaces/gym.interfaces'

interface Props {
  user: User;
  purchaseHistory: PurchaseHistory[];
  onLogout: () => void;
}

export const UserProfile = ({ user, purchaseHistory, onLogout }: Props) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'history'>('profile');

  return (
    <div className="profile-modal">
      <div className="profile-content">
        <div className="profile-header">
          <h2>👤 Mi Perfil</h2>
          <div className="profile-header-actions">
            <button className="btn-back" onClick={() => window.history.back()}>
              ← Volver
            </button>
            <button className="close-btn" onClick={onLogout}>Cerrar Sesión</button>
          </div>
        </div>
        
        <div className="profile-tabs">
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Perfil
          </button>
          <button 
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            Historial ({purchaseHistory.length})
          </button>
        </div>
        
        {activeTab === 'profile' && (
          <div className="profile-info">
            <div className="user-card">
              <div className="user-avatar">
                <span>{user.name.charAt(0).toUpperCase()}</span>
              </div>
              <div className="user-details">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <span className="user-role">
                  {user.isAdmin ? '👑 Administrador' : '👤 Usuario'}
                </span>
                <p className="join-date">
                  Miembro desde: {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'history' && (
          <div className="purchase-history">
            {purchaseHistory.length === 0 ? (
              <div className="empty-history">
                <p>No tienes compras registradas</p>
              </div>
            ) : (
              <div className="history-list">
                {purchaseHistory.map((purchase) => (
                  <div key={purchase.id} className="history-item">
                    <div className="history-header">
                      <span className="purchase-date">
                        {new Date(purchase.purchaseDate).toLocaleDateString()}
                      </span>
                      <span className={`purchase-status ${purchase.status}`}>
                        {purchase.status}
                      </span>
                    </div>
                    <div className="history-products">
                      {purchase.products.map((item, index) => (
                        <div key={index} className="history-product">
                          <img src={item.product.image} alt={item.product.name} />
                          <div className="product-info">
                            <h4>{item.product.name}</h4>
                            <p>Cantidad: {item.quantity}</p>
                            <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="history-total">
                      Total: ${purchase.totalAmount.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
