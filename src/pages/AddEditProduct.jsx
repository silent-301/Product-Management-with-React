import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const AddEditProduct = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { setProducts, products } = useContext(ProductContext);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    thumbnail: 'https://via.placeholder.com/150',
    rating: 0,
    stock: 0,
    brand: ''
  });

  useEffect(() => {
    if (id && products.length > 0) {
      const existingProduct = products.find(p => p.id === id);
      if (existingProduct) {
        setFormData(existingProduct);
      }
    }
  }, [id, products]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isEdit = !!id;
    const method = isEdit ? 'PATCH' : 'POST';
    const url = isEdit ? `https://product-management-with-react-backe.vercel.app/Product/${id}` : 'https://product-management-with-react-backe.vercel.app/Product';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await res.json();

      if (res.ok) {
        if (isEdit) {
          const updatedProduct = { ...result.data, id: result.data._id };
          setProducts(products.map(p => p.id === id ? updatedProduct : p));
        } else {
          const newProduct = { ...result.product, id: result.product._id };
          setProducts([newProduct, ...products]);
        }
        navigate('/');
      } else {
        alert(result.error || "Failed to save product");
      }
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>
        {id ? '✏️ Edit Product' : '✨ Add New Product'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Title</label>
          <input 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            placeholder="Enter product title" 
            required 
          />
        </div>

        <div className="form-group">
          <label>Price (Rs)</label>
          <input 
            name="price" 
            type="number" 
            value={formData.price} 
            onChange={handleChange} 
            placeholder="0.00" 
            required 
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <input 
            name="category" 
            value={formData.category} 
            onChange={handleChange} 
            placeholder="e.g. electronics, home-decor" 
            required 
          />
        </div>

        <div className="form-group">
          <label>Thumbnail URL</label>
          <input 
            name="thumbnail" 
            value={formData.thumbnail} 
            onChange={handleChange} 
            placeholder="https://example.com/image.jpg" 
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea 
            name="description" 
            rows="4"
            value={formData.description} 
            onChange={handleChange} 
            placeholder="Tell us about the product..." 
          />
        </div>

        <button type="submit" className="btn-submit">
          {id ? 'Update Product' : 'Create Product'}
        </button>
        
        <button 
          type="button" 
          onClick={() => navigate('/')}
          className="btn"
          style={{ marginTop: '1rem', background: 'transparent', color: 'var(--text-secondary)' }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddEditProduct;
