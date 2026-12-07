import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS } from '../constants/socialLinks';

export default function Footer({ onShowToast }) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    if (onShowToast) {
      onShowToast(`💌 Thank you! Subscribed with ${email}. You will receive our monthly impact bulletin.`);
    }
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Widget 1: About */}
          <div className="footer-about">
            <div className="brand-logo" style={{ marginBottom: '18px' }}>
              <img 
                src="https://www.subhadracharitabletrust.org/img/logo.jpg" 
                alt="Subhadra Charitable Trust Logo" 
                className="brand-logo-img" 
                style={{ filter: 'brightness(1.1)' }} 
              />
              <div className="brand-info">
                <span className="brand-title" style={{ color: '#ffffff' }}>SUBHADRA</span>
                <span className="brand-tagline" style={{ color: 'var(--accent-400)' }}>Charitable Trust</span>
              </div>
            </div>
            <p>
              Subhadra Charitable Trust (SCT) is an Indian non-profit registered entity founded in 2011, dedicated to fostering scientific temper, universal primary education, child health, women empowerment, and disaster relief across Odisha and India.
            </p>
            <div className="top-socials">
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

          {/* Widget 2: Program Highlights */}
          <div>
            <h4 className="footer-widget-title">Program Highlights</h4>
            <ul className="footer-links-list">
              <li><Link to="/programs"><i className="fa-solid fa-chevron-right"></i> Learning Recovery Program</Link></li>
              <li><Link to="/programs"><i className="fa-solid fa-chevron-right"></i> PM SHRI Jharkhand 2026</Link></li>
              <li><Link to="/wings"><i className="fa-solid fa-chevron-right"></i> Science Movement Labs</Link></li>
              <li><Link to="/wings"><i className="fa-solid fa-chevron-right"></i> Teachers Training (OPTTRI)</Link></li>
              <li><Link to="/wings"><i className="fa-solid fa-chevron-right"></i> Math Olympiads (NIMER)</Link></li>
              <li><Link to="/causes"><i className="fa-solid fa-chevron-right"></i> Emergency Cyclone Relief</Link></li>
            </ul>
          </div>

          {/* Widget 3: Quick Links */}
          <div>
            <h4 className="footer-widget-title">Quick Links</h4>
            <ul className="footer-links-list">
              <li><Link to="/about"><i className="fa-solid fa-chevron-right"></i> About Our History</Link></li>
              <li><Link to="/wings"><i className="fa-solid fa-chevron-right"></i> Cohen International School</Link></li>
              <li><Link to="/wings"><i className="fa-solid fa-chevron-right"></i> Vidwan Classes</Link></li>
              <li><Link to="/gallery"><i className="fa-solid fa-chevron-right"></i> Media & Photo Gallery</Link></li>
              <li><Link to="/donate"><i className="fa-solid fa-chevron-right"></i> 80G Tax Exemption</Link></li>
              <li><Link to="/contact"><i className="fa-solid fa-chevron-right"></i> Contact & Volunteer</Link></li>
            </ul>
          </div>

          {/* Widget 4: Newsletter */}
          <div>
            <h4 className="footer-widget-title">Impact Newsletter</h4>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8', marginBottom: '14px' }}>
              Subscribe to receive periodic impact reports, scientific workshop updates, and stories of change.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <div className="newsletter-input-wrap">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address" 
                  required 
                />
                <button type="submit" aria-label="Subscribe"><i className="fa-solid fa-paper-plane"></i></button>
              </div>
            </form>
            <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '10px' }}>
              <i className="fa-solid fa-lock"></i> 100% Privacy guaranteed. No spam ever.
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>
            &copy; 2026 <strong>Subhadra Charitable Trust</strong>. All Rights Reserved. Reg. No. 2011 / Odisha.
          </div>
          <div>
            Made by{' '}
            <a
              href="https://briskodetechnology.com"
              target="_blank"
              rel="noreferrer noopener"
            >
              Briskode Technology Pvt. Ltd.
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
