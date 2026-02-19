import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../images/logo.png"; 
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`main-navbar navbar navbar-expand-lg fixed-top ${scrolled ? "scrolled shadow-sm" : ""}`}>
      <div className="container position-relative">
        
        {/* Logo - Perfectly Centered Circle Badge */}
        <NavLink to="/" className="navbar-brand logo-badge">
          <div className="logo-circle">
            <img src={logo} alt="Aber Al-Khayal Logo" className="img-fluid" />
          </div>
        </NavLink>

        {/* Hamburger Menu for Mobile */}
        <button 
          className="navbar-toggler border-0 shadow-none" 
          type="button" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink to="/" className="nav-link custom-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about-us" className="nav-link custom-link" onClick={() => setMenuOpen(false)}>About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/our-services" className="nav-link custom-link" onClick={() => setMenuOpen(false)}>Services</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/clients-page" className="nav-link custom-link" onClick={() => setMenuOpen(false)}>Clients</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact-page" className="nav-link custom-link ms-lg-3" onClick={() => setMenuOpen(false)}>
                <span className="btn-contact">Contact Us</span>
              </NavLink>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;