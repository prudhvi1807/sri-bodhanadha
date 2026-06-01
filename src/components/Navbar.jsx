import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/annadanam', label: 'Annadanam' },
    { path: '/guru-parampara', label: 'Guru' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/events', label: 'Events' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          <div className="logo-icon">🕉</div>
          <div className="logo-text">
            <span className="logo-telugu">పరమార్థ సాధన</span>
            <span className="logo-english">Bodhananda Trust</span>
          </div>
        </Link>

        <div className={`nav-links ${mobileOpen ? 'nav-open' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'nav-active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/donations" className="btn btn-primary nav-donate-btn">Donate Now</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <span className={`hamburger ${mobileOpen ? 'hamburger-open' : ''}`}></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
