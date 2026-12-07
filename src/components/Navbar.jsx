import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

import { SOCIAL_LINKS } from '../constants/socialLinks';

export default function Navbar({ onOpenDonate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleDropdownClick = (targetPath, targetHash) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);

    if (location.pathname === targetPath && targetHash) {
      const el = document.getElementById(targetHash.replace('#', ''));
      if (el) {
        const headerOffset = 110;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <div className={`header-wrapper ${isScrolled ? 'header-scrolled' : ''}`}>
      {/* Top Announcement Bar */}
      <div className="top-bar">
        <div className="container-wide top-bar-inner">
          <div className="top-contacts">
            <a href="mailto:subhadratrust@gmail.com" className="top-contact-item">
              <i className="fa-solid fa-envelope"></i>
              <span>subhadratrust@gmail.com</span>
            </a>
            <a href="tel:+91-9439112233" className="top-contact-item">
              <i className="fa-solid fa-phone"></i>
              <span>+91-9439112233</span>
            </a>
            <span className="top-pill">
              <i className="fa-solid fa-certificate"></i> Registered NGO | 80G Tax Exempt
            </span>
          </div>

          <div className="top-socials">
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Follow Our Impact:</span>
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                target="_blank"
                rel="noreferrer noopener"
                className="social-icon"
                aria-label={soc.ariaLabel}
                title={soc.name}
              >
                <i className={soc.icon}></i>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="main-nav-bar">
        <div className="container-wide nav-container">
          {/* Logo */}
          <Link to="/" className="brand-logo">
            <img src="https://www.subhadracharitabletrust.org/img/logo.jpg" alt="Subhadra Charitable Trust Logo" className="brand-logo-img" />
            <div className="brand-info">
              <span className="brand-title">SUBHADRA</span>
              <span className="brand-tagline">Charitable Trust</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav>
            <ul className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
              <li className="nav-item">
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  About SCT
                </NavLink>
              </li>

              {/* Wings Dropdown */}
              <li className={`nav-item has-dropdown ${openDropdown === 'wings' ? 'dropdown-open' : ''}`}>
                <NavLink 
                  to="/wings" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => {
                    if (window.innerWidth <= 768) {
                      e.preventDefault();
                      toggleDropdown('wings');
                    }
                  }}
                >
                  Our Wings <i className="fa-solid fa-chevron-down"></i>
                </NavLink>
                <ul className="dropdown-menu">
                  <li className="dropdown-item">
                    <Link to="/wings#cohen" onClick={() => handleDropdownClick('/wings', '#cohen')}>
                      <i className="fa-solid fa-school"></i> Cohen International School
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/wings#vidwan" onClick={() => handleDropdownClick('/wings', '#vidwan')}>
                      <i className="fa-solid fa-graduation-cap"></i> Vidwan Classes
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/wings#science" onClick={() => handleDropdownClick('/wings', '#science')}>
                      <i className="fa-solid fa-flask"></i> Science Movement
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/wings#opttri" onClick={() => handleDropdownClick('/wings', '#opttri')}>
                      <i className="fa-solid fa-chalkboard-user"></i> OPTTRI Teachers Institute
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/wings#nimer" onClick={() => handleDropdownClick('/wings', '#nimer')}>
                      <i className="fa-solid fa-square-root-variable"></i> NIMER Math Research
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/wings#publications" onClick={() => handleDropdownClick('/wings', '#publications')}>
                      <i className="fa-solid fa-book-open"></i> Vidwan Publications
                    </Link>
                  </li>
                </ul>
              </li>

              {/* What We Do / Causes Dropdown */}
              <li className={`nav-item has-dropdown ${openDropdown === 'causes' ? 'dropdown-open' : ''}`}>
                <NavLink 
                  to="/causes" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => {
                    if (window.innerWidth <= 768) {
                      e.preventDefault();
                      toggleDropdown('causes');
                    }
                  }}
                >
                  What We Do <i className="fa-solid fa-chevron-down"></i>
                </NavLink>
                <ul className="dropdown-menu">
                  <li className="dropdown-item">
                    <Link to="/causes#child-care" onClick={() => handleDropdownClick('/causes', '#child-care')}>
                      <i className="fa-solid fa-children"></i> Holistic Child Care
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/causes#health-nutrition" onClick={() => handleDropdownClick('/causes', '#health-nutrition')}>
                      <i className="fa-solid fa-heart-pulse"></i> Health & Nutrition
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/causes#livelihood" onClick={() => handleDropdownClick('/causes', '#livelihood')}>
                      <i className="fa-solid fa-person-digging"></i> Livelihood & Capacity
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/causes#women-empowerment" onClick={() => handleDropdownClick('/causes', '#women-empowerment')}>
                      <i className="fa-solid fa-venus"></i> Women Empowerment
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/causes#skill-dev" onClick={() => handleDropdownClick('/causes', '#skill-dev')}>
                      <i className="fa-solid fa-laptop-code"></i> Skill Development
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/causes#environment" onClick={() => handleDropdownClick('/causes', '#environment')}>
                      <i className="fa-solid fa-leaf"></i> Environment & Sustainability
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/causes#wash" onClick={() => handleDropdownClick('/causes', '#wash')}>
                      <i className="fa-solid fa-faucet-drip"></i> WASH (Water & Hygiene)
                    </Link>
                  </li>
                  <li className="dropdown-item">
                    <Link to="/causes#relief" onClick={() => handleDropdownClick('/causes', '#relief')}>
                      <i className="fa-solid fa-kit-medical"></i> Emergency Relief
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <NavLink to="/programs" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Programs & Benchmark
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/gallery" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Gallery
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Action CTAs */}
          <div className="nav-actions">
            <Link to="/donate" className="btn btn-gold" onClick={() => onOpenDonate && onOpenDonate(1000)}>
              <i className="fa-solid fa-heart pulse-heart"></i>
              <span>Donate Now</span>
            </Link>

            <button 
              className="mobile-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
