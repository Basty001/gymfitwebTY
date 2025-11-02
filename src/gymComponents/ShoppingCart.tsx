import { useState } from 'react'
import type { ProductProps } from '../interfaces/gym.interfaces'

interface CartItem {
  product: ProductProps;
  quantity: number;
}

interface Props {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  onPurchaseComplete: () => void;
  onClose: () => void;
}

export const ShoppingCart = ({ cartItems, onUpdateQuantity, onRemoveItem, onClearCart, onPurchaseComplete, onClose }: Props) => {
  const [isCheckout, setIsCheckout] = useState(false);

  const totalPrice = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  const handleCheckout = () => {
    setIsCheckout(true);
    // Simular proceso de pago
    setTimeout(() => {
      alert('¡Compra realizada con éxito!');
      // Guardar historial de compra
      onPurchaseComplete();
      // Limpiar el carrito completamente después de la compra
      onClearCart();
      onClose();
    }, 2000);
  };

  if (isCheckout) {
    return (
      <div className="cart-modal">
        <div className="cart-content">
          <div className="checkout-animation">
            <div className="loading-spinner"></div>
            <h3>Procesando tu compra...</h3>
            <p>Por favor espera mientras procesamos tu pedido</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-modal">
      <div className="cart-content">
        <div className="cart-header">
          <h3>🛒 Carrito de Compras</h3>
          <div className="cart-header-actions">
            <button className="btn-back" onClick={onClose}>
              ← Continuar Comprando
            </button>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Tu carrito está vacío</p>
            <button className="btn-continue-shopping" onClick={onClose}>
              Continuar Comprando
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.product.id} className="cart-item">
                  <img src={item.product.image} alt={item.product.name} className="cart-item-image" />
                  <div className="cart-item-info">
                    <h4>{item.product.name}</h4>
                    <p className="cart-item-category">{item.product.category}</p>
                    <div className="cart-item-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= item.product.stock}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-price">
                    <span className="price">${(item.product.price * item.quantity).toFixed(2)}</span>
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.product.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-footer">
              <div className="cart-total">
                <h3>Total: ${totalPrice.toFixed(2)}</h3>
              </div>
              <div className="cart-actions">
                <button className="btn-continue-shopping" onClick={onClose}>
                  Continuar Comprando
                </button>
                <button className="btn-checkout" onClick={handleCheckout}>
                  Finalizar Compra
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
