import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching:', searchTerm); // You can replace this with routing or filtering
    setSearchTerm('');
  };

  return (
    <nav>
      <div className="navbar-container">
        <div className="navbar-logo">
          <NavLink to="/" onClick={closeMenu}>Logo</NavLink>
        </div>

        {/* Search bar (desktop only) */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {/* Burger Icon */}
        <div className={`burger ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
          <span></span><span></span><span></span>
        </div>

        {/* Nav Links */}
        <ul className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <li><NavLink to="/about" onClick={closeMenu}>About Us</NavLink></li>
          <li><NavLink to="/contacts" onClick={closeMenu}>Contact Us</NavLink></li>
          <li><NavLink to="/products" onClick={closeMenu}>Products</NavLink></li>
          <li><NavLink to="/register" onClick={closeMenu}>Register</NavLink></li>
          <li><NavLink to="/login" onClick={closeMenu}>Login</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
