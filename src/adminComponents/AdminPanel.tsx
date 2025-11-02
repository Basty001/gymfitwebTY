import { useState } from 'react'
import type { ProductProps } from '../interfaces/gym.interfaces'

interface Props {
  products: ProductProps[];
  onAddProduct: (product: Omit<ProductProps, 'id'>) => void;
  onUpdateProduct: (id: number, product: Partial<ProductProps>) => void;
  onDeleteProduct: (id: number) => void;
}

export const AdminPanel = ({ products, onAddProduct, onUpdateProduct, onDeleteProduct }: Props) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductProps | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: 0,
    image: '',
    description: '',
    stock: 0,
    isPopular: false
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.category && newProduct.price > 0) {
      onAddProduct(newProduct);
      setNewProduct({
        name: '',
        category: '',
        price: 0,
        image: '',
        description: '',
        stock: 0,
        isPopular: false
      });
      setShowAddForm(false);
    }
  };

  const handleEditProduct = (product: ProductProps) => {
    setEditingProduct(product);
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, editingProduct);
      setEditingProduct(null);
    }
  };

  const handleDeleteProduct = (id: number) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      onDeleteProduct(id);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>👑 Panel de Administración</h2>
        <button 
          className="btn-add-product"
          onClick={() => setShowAddForm(true)}
        >
          ➕ Agregar Producto
        </button>
      </div>

      {showAddForm && (
        <div className="admin-modal">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h3>Agregar Nuevo Producto</h3>
              <div className="modal-header-actions">
                <button className="btn-back" onClick={() => setShowAddForm(false)}>
                  ← Volver al Panel
                </button>
                <button className="close-btn" onClick={() => setShowAddForm(false)}>×</button>
              </div>
            </div>
            <form onSubmit={handleAddProduct} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre del Producto</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                    required
                  >
                    <option value="">Seleccionar categoría</option>
                    <option value="Suplementos">Suplementos</option>
                    <option value="Equipamiento">Equipamiento</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Ropa">Ropa</option>
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Precio ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value) || 0})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input
                    type="number"
                    min="0"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({...newProduct, stock: parseInt(e.target.value) || 0})}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>URL de Imagen</label>
                <input
                  type="url"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                  placeholder="https://ejemplo.com/imagen.jpg"
                />
              </div>
              
              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  rows={3}
                />
              </div>
              
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={newProduct.isPopular}
                    onChange={(e) => setNewProduct({...newProduct, isPopular: e.target.checked})}
                  />
                  Producto Popular
                </label>
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={() => setShowAddForm(false)}>
                  Cancelar
                </button>
                <button type="submit">Agregar Producto</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingProduct && (
        <div className="admin-modal">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h3>Editar Producto</h3>
              <div className="modal-header-actions">
                <button className="btn-back" onClick={() => setEditingProduct(null)}>
                  ← Volver al Panel
                </button>
                <button className="close-btn" onClick={() => setEditingProduct(null)}>×</button>
              </div>
            </div>
            <form onSubmit={handleUpdateProduct} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre del Producto</label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                    required
                  >
                    <option value="Suplementos">Suplementos</option>
                    <option value="Equipamiento">Equipamiento</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Ropa">Ropa</option>
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Precio ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value) || 0})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input
                    type="number"
                    min="0"
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({...editingProduct, stock: parseInt(e.target.value) || 0})}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>URL de Imagen</label>
                <input
                  type="url"
                  value={editingProduct.image}
                  onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                  rows={3}
                />
              </div>
              
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={editingProduct.isPopular}
                    onChange={(e) => setEditingProduct({...editingProduct, isPopular: e.target.checked})}
                  />
                  Producto Popular
                </label>
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={() => setEditingProduct(null)}>
                  Cancelar
                </button>
                <button type="submit">Actualizar Producto</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="products-table">
        <h3>Gestión de Productos</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Popular</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img src={product.image} alt={product.name} className="product-thumb" />
                  </td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td>{product.isPopular ? '🔥' : '❌'}</td>
                  <td>
                    <button 
                      className="btn-edit"
                      onClick={() => handleEditProduct(product)}
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteProduct(product.id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

//admin@gymfitweb.com
//123456
//jajalol