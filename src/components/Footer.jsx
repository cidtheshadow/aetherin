import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer-main">
            <div className="container">
                <div className="footer-logo">Aetherin.</div>
                
                <div className="footer-nav" style={{ display: 'flex', justifyContent: 'center', gap: '3rem', margin: '3rem 0', opacity: 0.6 }}>
                    <Link to="/about">CONCEPT</Link>
                    <Link to="/team">ELITE</Link>
                    <Link to="/contact">CONNECT</Link>
                </div>
                
                <div className="footer-credits">
                    &copy; 2026 AETHERIN DIGITAL LABORATORY / ALL RIGHTS RESERVED
                </div>
            </div>
            
            <style jsx="true">{`
                .footer-nav a {
                    font-family: var(--font-sub);
                    font-weight: 800;
                    font-size: 0.7rem;
                    color: #FFF;
                    letter-spacing: 0.2em;
                    text-decoration: none;
                }
            `}</style>
        </footer>
    );
};

export default Footer;
