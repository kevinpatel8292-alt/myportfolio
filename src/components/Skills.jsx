import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { motion } from 'framer-motion';

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <motion.div 
        className="container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title" style={{ fontSize: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem', color: 'var(--primary-color)' }}>&#x2014; SKILLS &#x2014;</h2>
        <h3 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '4rem' }}>Technical Expertise</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '4rem' }}>
          {[
            { name: 'HTML', icon: <FaHtml5 /> },
            { name: 'CSS', icon: <FaCss3Alt /> },
            { name: 'JS', icon: <FaJs /> },
            { name: 'React', icon: <FaReact /> },
            { name: 'Git', icon: <FaGitAlt /> },
            { name: 'GitHub', icon: <FaGithub /> },
            { name: 'VS Code', icon: <VscVscode /> }
          ].map((skill, index) => (
            <motion.div 
              key={index}
              className="skill-item"
              whileHover={{ y: -5 }}
              style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
            >
              <div style={{ fontSize: '2.5rem', color: 'var(--text-color)' }}>{skill.icon}</div>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{skill.name}</span>
            </motion.div>
          ))}
        </div>

        <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
              <span>Frontend Development</span>
              <span>90%</span>
            </div>
            <div style={{ width: '100%', height: '4px', background: 'var(--border-color)', borderRadius: '2px' }}>
              <div style={{ width: '90%', height: '100%', background: 'var(--gradient)', borderRadius: '2px' }}></div>
            </div>
          </div>
          
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
              <span>UI/UX Design</span>
              <span>75%</span>
            </div>
            <div style={{ width: '100%', height: '4px', background: 'var(--border-color)', borderRadius: '2px' }}>
              <div style={{ width: '75%', height: '100%', background: 'var(--secondary-color)', borderRadius: '2px' }}></div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
