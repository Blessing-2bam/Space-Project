import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import "./Navbar.css";

const Navbar = ({ page }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`navbar ${page}-nav`}>
      {/* Logo (left) */}
      <img src={logo} alt="Logo" className="logo" />

      {/* hr in the middle (stretches) */}
      <hr className="desktop-hr" />

      {/* Desktop / Mobile nav links (single UL used for both) */}
      {/* Add class "open" when menuOpen is true so CSS can show the panel */}
      <ul className={`nav-link ${menuOpen ? "open" : ""}`}>
        <li>
          <Link to="/" onClick={() => setMenuOpen(false)}><span>00</span> Home</Link>
        </li>
        <li>
          <Link to="/destination" onClick={() => setMenuOpen(false)}><span>01</span> Destination</Link>
        </li>
        <li>
          <Link to="/crew" onClick={() => setMenuOpen(false)}><span>02</span> Crew</Link>
        </li>
        <li>
          <Link to="/technology" onClick={() => setMenuOpen(false)}><span>03</span> Technology</Link>
        </li>
      </ul>

      {/* Mobile: show burger only when menu is closed */}
      {!menuOpen && (
        <button
          className="mobile-menu-btn"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      )}

      {/* Mobile: show close button only when menu is open */}
      {menuOpen && (
        <button
          className="close-btn"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          &times;
        </button>
      )}
    </nav>
  );
};

export default Navbar;





