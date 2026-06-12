import React from 'react';
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss } from 'react-icons/si';

const Skills = () => {
  const skills = [
    { name: 'React', icon: <FaReact color="#61DAFB" /> },
    { name: 'JavaScript', icon: <FaJs color="#F7DF1E" /> },
    { name: 'TypeScript', icon: <SiTypescript color="#3178C6" /> },
    { name: 'HTML5', icon: <FaHtml5 color="#E34F26" /> },
    { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss color="#38B2AC" /> },
    { name: 'Git', icon: <FaGitAlt color="#F05032" /> },
    { name: 'GitHub', icon: <FaGithub color="#ffffff" /> },
  ];

  return (
    <div className="skills-card" style={{ background: 'var(--card-bg)', borderRadius: '16px', padding: '3rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)' }}>
      <h3 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-color)' }}>Skills</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {skills.map((skill, index) => (
          <div key={index} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '1.8rem' }}>{skill.icon}</div>
            <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
