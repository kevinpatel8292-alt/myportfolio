import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer" style={{ padding: '2rem 0', borderTop: '1px solid var(--border-color)', background: 'var(--bg-color)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-color)' }}>
          KP Portfolio
        </div>
        
        <div className="social-links" style={{ margin: 0, gap: '2rem', display: 'flex' }}>
          <a href="https://www.linkedin.com/in/kevin-patel-96674a323/" target="_blank" rel="noreferrer" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>LinkedIn</a>
          <a href="https://github.com/kevinpatel8292-alt" target="_blank" rel="noreferrer" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>GitHub</a>
        </div>
        
        <button className="back-to-top" onClick={scrollToTop} aria-label="Back to Top" style={{ margin: 0, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', width: '40px', height: '40px' }}>
          <FaArrowUp style={{ fontSize: '1rem' }} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
