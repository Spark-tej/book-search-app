import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div className="container-fluid px-4 navbar-container">
        <Link className="navbar-brand-logo" to="/">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="4" width="8" height="26" rx="2" fill="white" opacity="0.9"/>
            <rect x="18" y="2" width="8" height="28" rx="2" fill="white" opacity="0.95"/>
            <rect x="28" y="6" width="8" height="24" rx="2" fill="white" opacity="0.85"/>
            <circle cx="20" cy="33" r="2" fill="white"/>
            <circle cx="14" cy="33" r="2" fill="white"/>
            <circle cx="26" cy="33" r="2" fill="white"/>
          </svg>
          <span className="brand-text">Readify</span>
         
        </Link>

        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`navbar-center ${isOpen ? 'active' : ''}`}>
          <Link className="nav-link nav-link-home" to="/" onClick={() => setIsOpen(false)}>
            🏠 Home
          </Link>
          <Link className="nav-link nav-link-favorites" to="/favorites" onClick={() => setIsOpen(false)}>
            ❤️ Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;