import React from 'react';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Experience = () => {
  const experienceList = [
    {
      title: "Intern Trainee Engineer",
      company: "SKYTTUS PVT. LTD.",
      duration: "May 2026 - Present (2 Months)",
      location: "On-site / Remote",
      desc: "Working as a trainee engineer, devoting full time and attention to assigned projects and duties. Adhering to professional code of conduct and learning industry standards.",
      tech: ["Trainee", "Internship"],
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="experience" className="projects" style={{ background: 'var(--bg-color)' }}>
      <motion.div 
        className="container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 1rem', transform: 'none', left: 0, fontSize: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--primary-color)' }}>&#x2014; EXPERIENCE</h2>
            <h3 style={{ fontSize: '2.5rem' }}>Professional Journey</h3>
          </div>
        </div>
        <div className="projects-grid">
          {experienceList.map((exp, index) => (
            <motion.div 
              className="project-card" 
              key={index}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <div className="project-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>
                  <FaBriefcase /> <span style={{ fontWeight: 'bold' }}>{exp.company}</span>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{exp.title}</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><FaCalendarAlt /> {exp.duration}</span>
                </div>
                
                <p style={{ flex: 1, color: 'var(--text-secondary)', lineHeight: '1.6' }}>{exp.desc}</p>
                
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                  {exp.tech.map((t, i) => (
                    <span key={i} style={{ background: 'var(--bg-alt)', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--primary-color)' }}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
