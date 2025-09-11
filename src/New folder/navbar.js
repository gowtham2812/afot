import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar.css';
import logo from '../assets/images/AfotLogo20F8259Dc801E95Ae3E7311.png';
import SideNav from './SideNav';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sidenavOpen, setSidenavOpen] = useState(false);
  const location = useLocation();

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close sidenav when route changes
  useEffect(() => {
    setSidenavOpen(false);
  }, [location]);

  // Prevent body scroll when sidenav is open
  useEffect(() => {
    if (sidenavOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [sidenavOpen]);

  const toggleSidenav = () => {
    setSidenavOpen(!sidenavOpen);
  };

  const scrollToServices = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      window.location.href = '/#services';
    } else {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
        setSidenavOpen(false);
      }
    }
  };

  // Check if link is active
  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    if (path === '#services' && location.hash === '#services') return true;
    return false;
  };

  return (
    <>
      <SideNav isOpen={sidenavOpen} onClose={() => setSidenavOpen(false)} />
      
      <header className={`ogrelix-navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo and Text (Left-aligned) */}
          <Link to="/" className="logo-container">
            <img src={logo} alt="All For One Tech Logo" className="logo" />
            <span className="logo-text">All For One Tech</span>
          </Link>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-toggle ${sidenavOpen ? 'active' : ''}`} 
            onClick={toggleSidenav}
            aria-label="Toggle mobile menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Desktop Navigation (Right-aligned) */}
          <nav className="desktop-nav">
            <ul>
              <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
              <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link></li>
              <li><a href="#services" onClick={scrollToServices} className={location.hash === '#services' ? 'active' : ''}>Services</a></li>
              <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Navbar;