import React, { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav>
      <div className="nav-inner">
        <div className="logo-container">
          <img src="/md flowers logo.png" alt="MD Farm Logo" className="logo-img" onError={(e) => e.target.style.display = 'none'} />
          <div className="logo">MD <span>Farm</span></div>
        </div>
        
        <div className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#about" onClick={toggleMenu}>About</a></li>
          <li><a href="#events" onClick={toggleMenu}>Events</a></li>
          <li><a href="#calendar" onClick={toggleMenu}>Calendar</a></li>
          <li><a href="#packages" onClick={toggleMenu}>Packages</a></li>
          <li><a href="#booking" className="nav-book" onClick={toggleMenu}>Book Now</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
