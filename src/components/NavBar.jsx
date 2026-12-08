import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartItemCount } from '../features/cart/CartSlice.jsx';

export default function NavBar() {
  const itemCount = useSelector(selectCartItemCount);

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar-brand">
        <span className="navbar-logo" aria-hidden="true">
          🌿
        </span>
        Paradise Nursery
      </NavLink>

      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink to="/home" className="navbar-link">
          Home
        </NavLink>
        <NavLink to="/about" className="navbar-link">
          About Us
        </NavLink>
        <NavLink to="/products" className="navbar-link">
          Products
        </NavLink>
        <NavLink to="/cart" className="navbar-link navbar-cart">
          Cart
          <span className="cart-count" aria-label={`${itemCount} items in cart`}>
            {itemCount}
          </span>
        </NavLink>
      </nav>
    </header>
  );
}
