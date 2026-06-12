import React from 'react';
import { FaExternalLinkAlt, FaGithub, FaArrowRight } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Task Manager App',
      featured: true,
      description: 'A task manager application to add, edit, delete and manage tasks efficiently with local storage and filtering.',
      tags: ['React', 'Tailwind CSS', 'JavaScript'],
      liveLink: '#',
      githubLink: '#',
      imagePlaceholder: 'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2), transparent 70%)',
      mainColor: '#a855f7'
    },
    {
      title: 'E-Commerce Website',
      featured: true,
      description: 'A fully responsive e-commerce website with product filtering, cart functionality and secure checkout UI.',
      tags: ['React', 'Redux', 'Stripe API'],
      liveLink: '#',
      githubLink: '#',
      imagePlaceholder: 'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.2), transparent 70%)',
      mainColor: '#22c55e'
    }
  ];

  return (
    <section id="projects" style={{ padding: '2rem 0 4rem', position: 'relative', zIndex: 1 }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-color)' }}>Projects</h2>
          <a href="#all-projects" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', fontSize: '0.9rem', fontWeight: '600' }}>
            View All Projects <FaArrowRight />
          </a>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          {projects.map((project, index) => (
            <div key={index} style={{ background: 'var(--card-bg)', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem' }}>
                <div style={{ width: '150px', height: '100px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: 0, background: project.imagePlaceholder }}></div>
                  <div style={{ width: '60%', height: '40%', background: project.mainColor, borderRadius: '4px', opacity: 0.8, boxShadow: `0 0 20px ${project.mainColor}` }}></div>
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{project.title}</h3>
                    {project.featured && (
                      <span style={{ background: 'var(--primary-color)', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '12px', fontSize: '0.7rem', fontWeight: '600' }}>Featured</span>
                    )}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                    {project.description}
                  </p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {project.tags.map((tag, i) => (
                      <span key={i} style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <a href={project.liveLink} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--secondary-color)', fontSize: '0.85rem', fontWeight: '500' }}>
                      Live Demo <FaExternalLinkAlt />
                    </a>
                    <a href={project.githubLink} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '500' }}>
                      GitHub <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
