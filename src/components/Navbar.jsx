import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">🛒 ProductManager</Link>
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Products
        </Link>
        <Link 
          to="/add" 
          className={`nav-link ${location.pathname === '/add' ? 'active' : ''}`}
        >
          + Add Product
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;