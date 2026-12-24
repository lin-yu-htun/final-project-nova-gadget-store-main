import { Link, NavLink } from "react-router";
import Logo from "../../assets/logo.png";
import "./Navbar.css";
import { navLinks } from "../../common/nav-links";
import CartIcon from "../../assets/icons/CartIcon";
import MenuIcon from "../../assets/icons/MenuIcon";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import Menu from "../Menu/Menu";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const { cartItems } = useCart();

  const handleOpenMenu = () => {
    setOpenMenu(true);
  };

  const handleCloseMenu = () => {
    setOpenMenu(false);
  };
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
              {cartItems.length !== 0 && (
                <span className="cart-count">{cartItems.length}</span>
              )}
            </Link>
            <Link to="/signin" className="btn-ghost">
              SignIn
            </Link>
            <Link to="/signup" className="btn-primary">
              SignUp
            </Link>

            <button className="menu-toggle" onClick={handleOpenMenu}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <Menu openMenu={openMenu} handleCloseMenu={handleCloseMenu} />
    </>
  );
};

export default Navbar;
