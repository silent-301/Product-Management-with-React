import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const res = await fetch(`https://product-management-with-react-backe.vercel.app/Product/${id}`);
        const result = await res.json();
        if (res.ok) {
          setProduct(result.data);
        } else {
          console.error("Product not found");
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching product details:", err);
        setLoading(false);
      }
    };

    fetchSingleProduct();
  }, [id]);

  if (loading) return <div className="loading">Loading details...</div>;
  if (!product) return <div className="error">Product not found.</div>;

  return (
    <div className="product-details" style={{ maxWidth: '1000px', margin: '2rem auto' }}>
      <button 
        onClick={() => navigate(-1)} 
        className="btn"
        style={{ marginBottom: '2rem', width: 'auto', background: 'rgba(255,255,255,0.05)' }}
      >
        ← Back to Products
      </button>
      
      <div className="details-card" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
        gap: '3rem',
        background: 'var(--card-bg)',
        padding: '3rem',
        borderRadius: '30px',
        border: '1px solid var(--glass-border)',
        backdropFilter: 'blur(12px)'
      }}>
        <div className="details-image" style={{ borderRadius: '20px', overflow: 'hidden' }}>
          <img 
            src={product.thumbnail} 
            alt={product.title} 
            style={{ width: '100%', height: 'auto', display: 'block' }} 
          />
        </div>
        
        <div className="details-content">
          <span style={{ 
            background: 'var(--accent-color)', 
            padding: '0.4rem 1rem', 
            borderRadius: '50px', 
            fontSize: '0.8rem', 
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            {product.category}
          </span>
          
          <h1 style={{ fontSize: '2.5rem', margin: '1.5rem 0 1rem' }}>{product.title}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <span style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-color)' }}>
              Rs {product.price}
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span style={{ color: '#f1c40f' }}>⭐ {product.rating}</span>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>Description</h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              {product.description}
            </p>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '1rem',
            padding: '1.5rem',
            background: 'rgba(0,0,0,0.2)',
            borderRadius: '15px'
          }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Stock</p>
              <p style={{ fontWeight: '600' }}>{product.stock} units</p>
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Brand</p>
              <p style={{ fontWeight: '600' }}>{product.brand || 'Premium'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
