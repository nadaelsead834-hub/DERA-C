import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count, setIsOpen } = useCart();

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        Logo
      </Link>
      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/food">Food</NavLink>
        <NavLink to="/drinks">Drinks</NavLink>
        <button type="button" className="cart-btn" onClick={() => setIsOpen(true)}>
          Cart ({count})
        </button>
      </nav>
    </header>
  );
}