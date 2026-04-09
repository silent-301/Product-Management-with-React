import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ProductProvider } from './context/ProductContext';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';
import AddEditProduct from './pages/AddEditProduct';

function App() {
  return (
    <ProductProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/add" element={<AddEditProduct />} />
              <Route path="/edit/:id" element={<AddEditProduct />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ProductProvider>
  );
}

export default App;