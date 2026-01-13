import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-id">ID</span>
          <span className="logo-text">SOLUTIONS</span>
        </Link>
        
        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className={`navbar-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          <Link 
            to="/product" 
            className={`navbar-link ${isActive('/product') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Product
          </Link>
          <Link 
            to="/demo" 
            className={`navbar-link ${isActive('/demo') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Demo
          </Link>
          <Link 
            to="/clients" 
            className={`navbar-link ${isActive('/clients') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Clients
          </Link>
          <Link 
            to="/terms" 
            className={`navbar-link ${isActive('/terms') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Terms
          </Link>
          <Link 
            to="/payment-terms" 
            className={`navbar-link ${isActive('/payment-terms') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Payment Terms
          </Link>
          <Link 
            to="/contact" 
            className={`navbar-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </div>

        <div className="navbar-toggle" onClick={toggleMenu}>
          <span className={`bar ${isOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isOpen ? 'active' : ''}`}></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
