import React from 'react';
import { FaGraduationCap, FaCode, FaLaptopCode } from 'react-icons/fa';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="about">
      <motion.div 
        className="container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="about-text">
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 1.5rem', transform: 'none', left: 0 }}>&#x2014; ABOUT ME</h2>
          <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>About Me</h3>
          <p>
            Hello! I am <strong>Kevin Patel</strong>, a motivated Information Technology student currently pursuing my B.Tech degree at Uka Tarsadia University.
          </p>
          <p>
            My journey in tech began with a deep curiosity about how things work on the internet. Since then, I've specialized in Frontend Development, with a strong focus on ReactJS. I love transforming complex problems into simple, beautiful, and intuitive designs.
          </p>
        </div>
        <div className="about-info">
          <div className="info-card" style={{ background: 'var(--bg-color)' }}>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Education & Courses</h4>
            <div className="info-item">
              <div className="info-icon" style={{ padding: '0.5rem', background: 'transparent', color: 'var(--secondary-color)', boxShadow: 'none', fontSize: '1.2rem' }}>
                <FaGraduationCap />
              </div>
              <div className="info-details">
                <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>B.Tech in Information Technology</h4>
                <p style={{ fontSize: '0.9rem' }}>Uka Tarsadia University</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon" style={{ padding: '0.5rem', background: 'transparent', color: 'var(--secondary-color)', boxShadow: 'none', fontSize: '1.2rem' }}>
                <FaCode />
              </div>
              <div className="info-details">
                <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>Frontend Specialization</h4>
                <p style={{ fontSize: '0.9rem' }}>Deep learning in HTML, CSS, JavaScript, ReactJS and modern tools.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
