import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const ProductList = () => {
  const { filteredProducts, loading, error, deleteProduct, searchTerm, setSearchTerm } = useContext(ProductContext);

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="product-list-container">
      <div className="list-header">
        <h1>Our Products</h1>
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.thumbnail} alt={product.title} />
              <div className="product-category">{product.category}</div>
            </div>
            <div className="product-info">
              <h3>{product.title}</h3>
              <p className="price">Rs {product.price}</p>
              <div className="product-actions">
                <Link to={`/product/${product.id}`} className="btn-view">View</Link>
                <Link to={`/edit/${product.id}`} className="btn-edit">Edit</Link>
                <button onClick={() => deleteProduct(product.id)} className="btn-delete">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && <p className="no-products">No products found matching your search.</p>}
    </div>
  );
};

export default ProductList;