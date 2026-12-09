import { Link, NavLink } from "react-router";
import Logo from "../../assets/logo.png";
import "./Navbar.css";
import { navLinks } from "../../common/nav-links";
import CartIcon from "../../assets/icons/CartIcon";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

const Navbar = () => {
  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="logo">
            <img src={Logo} alt="Nova Logo" className="logo-img" />
            <span className="logo-title">NovaTech</span>
          </Link>

          <nav className="nav-links">
            {navLinks.map((link) => (
              <NavLink key={link.label} to={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <ThemeToggle />

            <Link to="/cart" className="cart-btn">
              <CartIcon />
              <span className="cart-count">1</span>
            </Link>
            <Link to="/signin" className="btn-ghost">
              SignIn
            </Link>
            <Link to="/signup" className="btn-primary">
              SignUp
            </Link>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
