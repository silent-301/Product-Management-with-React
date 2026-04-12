import React, { createContext, useState, useEffect } from 'react';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const API_URL = "https://product-management-with-react-backe.vercel.app/Product"; 

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Server error");
      const result = await res.json();
      
     const mappedProducts = result.data.map(p => ({
        ...p,
        id: p._id 
      }));
      
      setProducts(mappedProducts); 
      setLoading(false);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch products. Is the backend running?");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => 
    p.title && p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setProducts(products.filter(p => p.id !== id));
        } else {
          alert("Failed to delete product");
        }
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  return (
    <ProductContext.Provider value={{ 
      products,
      filteredProducts, 
      loading, 
      error, 
      searchTerm, 
      setSearchTerm, 
      deleteProduct,
      setProducts,
      fetchProducts 
    }}>
      {children}
    </ProductContext.Provider>
  );
};
