import React from 'react';
import { FaPaperPlane, FaReact, FaJs } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ color: 'var(--primary-color)', fontSize: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase' }}
          >
            &#x2014; KEVIN PATEL
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Crafting Digital <br/>Experiences.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            A front-end developer & UI/UX designer passionate about building interactive, accessible, and user-centric web applications and products.
          </motion.p>
          <motion.div 
            className="btn-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <a href="#projects" className="btn btn-primary">
              Explore Work
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}
        >
          <motion.div 
            className="hero-shape"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: '450px',
              height: '320px',
              borderRadius: '24px',
              border: '18px solid #ef4444',
              boxShadow: '0 0 40px rgba(239, 68, 68, 0.5), inset 0 0 40px rgba(239, 68, 68, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              background: 'rgba(15, 23, 42, 0.5)',
              backdropFilter: 'blur(5px)'
            }}
          >
            <pre style={{ textAlign: 'left', fontFamily: 'monospace', color: '#e2e8f0', fontSize: '1.1rem', lineHeight: '1.6' }}>
              <span style={{ color: '#64748b' }}>// Portfolio.jsx</span><br/>
              <span style={{ color: '#c678dd' }}>const</span> <span style={{ color: '#61afef' }}>Developer</span> <span style={{ color: '#56b6c2' }}>=</span> () <span style={{ color: '#c678dd' }}>=&gt;</span> {'{'}<br/>
              &nbsp;&nbsp;<span style={{ color: '#c678dd' }}>return</span> (<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>&lt;</span><span style={{ color: '#e5c07b' }}>Portfolio</span><span style={{ color: '#e06c75' }}>&gt;</span><br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#98c379' }}>"Kevin Patel"</span><br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>&lt;/</span><span style={{ color: '#e5c07b' }}>Portfolio</span><span style={{ color: '#e06c75' }}>&gt;</span><br/>
              &nbsp;&nbsp;);<br/>
              {'}'};
            </pre>

            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: 'absolute', top: '15%', right: '-5%', fontSize: '2rem', color: '#61dafb', background: '#1e293b', padding: '15px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
              <FaReact />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              style={{ position: 'absolute', bottom: '25%', right: '-5%', fontSize: '2rem', color: '#f7df1e', background: '#1e293b', padding: '15px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
              <FaJs />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              style={{ position: 'absolute', bottom: '15%', left: '-5%', fontSize: '2rem', color: '#a855f7', background: '#1e293b', padding: '15px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
              <FaPaperPlane />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
