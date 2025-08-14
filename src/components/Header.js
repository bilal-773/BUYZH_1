import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const headerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const header = headerRef.current;
      
      // Header animation on scroll
      gsap.set(header, { y: -100 });
      gsap.to(header, {
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
      });

      // Scroll effect for header
      const handleScroll = () => {
        if (window.scrollY > 100) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    } catch (error) {
      console.log('Header animation error:', error);
    }
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsMenuOpen(false);
    // Navigate to home route (HashRouter will resolve to #/)
    if (location.pathname !== '/') {
      navigate('/');
    }
    // Scroll to top without reloading the page
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, 0);
  };

  return (
    <header ref={headerRef} className="header">
      <div className="container">
        <div className="header-content">
          <a href="#/" className="logo" onClick={handleLogoClick} aria-label="Go to home">
            <img src={`${process.env.PUBLIC_URL}/Transparent logo.png`} alt="BUYZH logo" className="logo-image" />
          </a>
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); if (location.pathname !== '/') { navigate('/?scroll=home'); } else { document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth'}); } setIsMenuOpen(false); }}>Home</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); if (location.pathname !== '/') { navigate('/?scroll=services'); } else { document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth'}); } setIsMenuOpen(false); }}>Services</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); if (location.pathname !== '/') { navigate('/?scroll=about'); } else { document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth'}); } setIsMenuOpen(false); }}>About</a></li>
              <li><Link to="/team" onClick={() => { setIsMenuOpen(false); }}>Team</Link></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); if (location.pathname !== '/') { navigate('/?scroll=contact'); } else { document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth'}); } setIsMenuOpen(false); }}>Contact</a></li>
            </ul>
          </nav>

          <div className="header-actions"></div>

          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
