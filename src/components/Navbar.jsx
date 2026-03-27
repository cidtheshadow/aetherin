import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="nav-glass">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
            <span className="logo-text">Aetherin<span>.</span></span>
        </Link>
        <div className="nav-links-center">
          <Link to="/about" className="nav-link-elite">CONCEPT</Link>
          <Link to="/team" className="nav-link-elite">ELITE</Link>
          <Link to="/contact" className="nav-link-elite">CONTACT</Link>
        </div>
        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center' }}>
          <a href="/AETHERIN.pdf" download className="nav-download">[ DRIVE / DOWNLOAD ]</a>
          <Link to="/contact" className="nav-cta-minimal">BOOK NOW</Link>
        </div>
      </div>

      <style jsx="true">{`
        .logo-text {
            font-family: var(--font-sub);
            font-weight: 800;
            font-size: 1rem;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: #FFF !important;
            transition: 0.3s var(--easing);
        }
        .logo-text span { color: var(--accent-orange); }
        .nav-link-elite {
            font-family: var(--font-sub);
            font-weight: 800;
            font-size: 0.65rem;
            letter-spacing: 0.25em;
            color: rgba(255,255,255,0.4);
            text-decoration: none;
            transition: 0.3s var(--easing);
        }
        .nav-link-elite:hover { color: #FFF; }
        .nav-logo:hover .logo-text { letter-spacing: 0.25em; opacity: 0.8; }
      `}</style>
    </nav>
  );
};

export default Navbar;
