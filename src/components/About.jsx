import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const About = () => {
  return (
    <div className="about-card" style={{ background: 'var(--card-bg)', borderRadius: '16px', padding: '3rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
      <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-color)' }}>About Me</h3>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
          I'm a passionate frontend developer with a love for creating modern, responsive, and interactive web applications. I enjoy turning ideas into real products that make a difference.
        </p>
      </div>
    </div>
  );
};

export default About;
