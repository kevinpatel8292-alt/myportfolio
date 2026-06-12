import React from 'react';
import { FaGithub, FaLinkedinIn, FaTwitter, FaEnvelope, FaArrowRight, FaReact, FaJs, FaTelegramPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '20px', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
            <span>👋</span> <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Hi, I'm</span>
          </div>
          
          <h1 style={{ fontSize: '4.5rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '0.5rem', color: 'var(--text-color)' }}>
            Kevin Patel
          </h1>
          <h2 style={{ fontSize: '3rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '1.5rem', background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Frontend Developer
          </h2>
          
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '450px', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            I build responsive, accessible, and user-friendly web applications using modern technologies.
          </p>
          
          <div className="btn-group" style={{ marginBottom: '3rem' }}>
            <a href="#contact" className="btn" style={{ background: 'var(--gradient)', color: 'white', padding: '0.8rem 1.8rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}>
              Let's Talk <FaArrowRight style={{ fontSize: '0.9em' }} />
            </a>
            <a href="#projects" className="btn" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-color)', padding: '0.8rem 1.8rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}>
              View My Work <FaArrowRight style={{ fontSize: '0.9em' }} />
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Find me on</span>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <a href="#" className="social-icon-small"><FaGithub /></a>
              <a href="#" className="social-icon-small"><FaLinkedinIn /></a>
              <a href="#" className="social-icon-small"><FaTwitter /></a>
              <a href="#" className="social-icon-small"><FaEnvelope /></a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          {/* Main Glassmorphic Card */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: '24px', 
            border: '1px solid rgba(255, 255, 255, 0.1)', 
            padding: '2.5rem',
            position: 'relative', 
            zIndex: 2,
            width: '100%',
            maxWidth: '450px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', lineHeight: '1.8' }}>
              <div style={{ color: '#6b7280', marginBottom: '1rem' }}>// Portfolio.jsx</div>
              <div><span style={{ color: '#c678dd' }}>const</span> <span style={{ color: '#61afef' }}>Developer</span> <span style={{ color: '#56b6c2' }}>=</span> () <span style={{ color: '#c678dd' }}>=&gt;</span> {'{'}</div>
              <div style={{ paddingLeft: '1.5rem' }}><span style={{ color: '#c678dd' }}>return</span> (</div>
              <div style={{ paddingLeft: '3rem' }}><span style={{ color: '#e06c75' }}>&lt;Portfolio&gt;</span></div>
              <div style={{ paddingLeft: '4.5rem', color: '#abb2bf' }}>name<span style={{ color: '#56b6c2' }}>=</span><span style={{ color: '#98c379' }}>"Kevin Patel"</span></div>
              <div style={{ paddingLeft: '3rem' }}><span style={{ color: '#e06c75' }}>&lt;/Portfolio&gt;</span></div>
              <div style={{ paddingLeft: '1.5rem', color: '#abb2bf' }}>);</div>
              <div style={{ color: '#abb2bf' }}>{'};'}</div>
            </div>
          </div>
          
          {/* Floating Icons */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: 'absolute', top: '10%', right: '-5%', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', color: '#61DAFB', zIndex: 3 }}>
            <FaReact />
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{ position: 'absolute', bottom: '15%', right: '-5%', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', color: '#F7DF1E', zIndex: 3 }}>
            <FaJs />
          </motion.div>

          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            style={{ position: 'absolute', bottom: '25%', left: '-8%', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', color: '#d1d5db', zIndex: 3 }}>
            <FaTelegramPlane />
          </motion.div>
          
          {/* Blur Backgrounds */}
          <div style={{ position: 'absolute', top: '20%', left: '10%', width: '150px', height: '150px', background: 'rgba(234, 179, 8, 0.15)', filter: 'blur(60px)', borderRadius: '50%', zIndex: 1 }}></div>
          <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '200px', height: '200px', background: 'rgba(168, 85, 247, 0.15)', filter: 'blur(60px)', borderRadius: '50%', zIndex: 1 }}></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
