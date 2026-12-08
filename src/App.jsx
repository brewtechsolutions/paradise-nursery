import { Routes, Route, useNavigate } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import AboutUs from './components/AboutUs.jsx';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';
import './App.css';

/**
 * Hero / landing page for Paradise Nursery.
 * The background photograph is applied through the `.hero` rule in App.css,
 * which points at the real image file shipped in /public/background.jpg.
 */
export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero" id="hero">
      <div className="hero-overlay">
        <h1 className="hero-title">Paradise Nursery</h1>
        <p className="hero-tagline">
          Your indoor garden starts here &mdash; hand-picked houseplants,
          succulents and tropical foliage delivered with care.
        </p>
        <button
          type="button"
          className="btn btn-primary get-started"
          onClick={() => navigate('/products')}
        >
          Get Started
        </button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/home" element={<Hero />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<CartItem />} />
          <Route path="*" element={<Hero />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Paradise Nursery &mdash; Brew Tech Solutions</p>
      </footer>
    </div>
  );
}
