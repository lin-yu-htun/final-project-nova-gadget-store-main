import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logo} alt="NovaTech Logo" />
              <span>NovaTech</span>
            </div>

            <p className="footer-text">
              Premium tech gadgets for creators, gamers and everyday explorers.
            </p>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              <li>
                <Link to="/shop">All Products</Link>
              </li>
              <li>
                <Link to="/categories">Categories</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Account</h4>
            <ul>
              <li>
                <Link to="/signin">Sign In</Link>
              </li>
              <li>
                <Link to="/signup">Sign Up</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© 2026 NovaTech. All rights reserved.</p>
          <p>Built by Learnex & Learners</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
