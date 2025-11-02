import type { ProductProps } from '../interfaces/gym.interfaces'

interface Props {
  products: ProductProps[];
  onAddToCart: (productId: number) => void;
  onViewProduct: (productId: number) => void;
}

export const ProductsList = ({ products, onAddToCart, onViewProduct }: Props) => {
  return (
    <div className="products-container">
      <h2 className="section-title">Productos de Gimnasio</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              {product.isPopular && (
                <div className="popular-badge">🔥 Popular</div>
              )}
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <p className="product-description">{product.description}</p>
              <div className="product-price">
                <span className="price">${product.price}</span>
                <span className="stock">Stock: {product.stock}</span>
              </div>
              <div className="product-actions">
                <button 
                  className="btn-view"
                  onClick={() => onViewProduct(product.id)}
                >
                  Ver Detalles
                </button>
                <button 
                  className="btn-add-cart"
                  onClick={() => onAddToCart(product.id)}
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
