import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();

  const linkClass = ({ isActive }) => "navlink" + (isActive ? " navlink--active" : "");

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="brand">
          🛍️ Capstone<span>Shop</span>
        </NavLink>
        <nav className="navbar__links">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
