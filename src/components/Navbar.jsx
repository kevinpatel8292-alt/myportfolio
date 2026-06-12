import React, { useState } from 'react';
import { FaBars, FaTimes, FaRegSun, FaRegMoon } from 'react-icons/fa';

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <nav className="navbar">
      <div className="container">
        <a href="#home" className="logo" onClick={() => setActiveLink('Home')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '800' }}>
          <span style={{ color: 'var(--text-color)' }}>KP Portfolio</span>
        </a>
        
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          {links.map((link) => (
            <li key={link}>
              <a 
                href={`#${link.toLowerCase()}`} 
                onClick={() => {
                  setIsOpen(false);
                  setActiveLink(link);
                }}
                className={activeLink === link ? 'active-link' : ''}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'light' ? <FaRegMoon /> : <FaRegSun />}
          </button>
          
          <button className="icon-btn hamburger" onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
