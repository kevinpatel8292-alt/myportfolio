import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Projects = () => {
  const projectList = [
    {
      title: "Flipkart Clone",
      desc: "Responsive e-commerce user interface inspired by Flipkart. Built with ReactJS and vanilla CSS to provide a modern shopping experience.",
      tech: ["ReactJS", "CSS", "JSX"],
      github: "https://github.com/kevinpatel8292-alt/flipkart-clone",
      demo: "#",
      img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Weather App",
      desc: "A dynamic weather application providing real-time forecasts, interactive maps, and location-based weather updates.",
      tech: ["ReactJS", "OpenWeather API", "CSS3"],
      github: "https://github.com/kevinpatel8292-alt/weather-app",
      demo: "#",
      img: "/weather.png"
    }
  ];

  return (
    <section id="projects" className="projects">
      <motion.div 
        className="container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 1rem', transform: 'none', left: 0, fontSize: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--primary-color)' }}>&#x2014; PORTFOLIO</h2>
            <h3 style={{ fontSize: '2.5rem' }}>Featured Projects</h3>
          </div>
          <a href="#" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>View All <span style={{ fontSize: '1.2rem' }}>&rarr;</span></a>
        </div>
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <motion.div 
              className="project-card" 
              key={index}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <div className="project-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
                <div style={{ display: 'inline-block', background: 'var(--primary-color)', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.8rem', color: '#fff', marginBottom: '1rem', alignSelf: 'flex-start' }}>
                  {project.tech[0]}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
                <p style={{ flex: 1 }}>{project.desc}</p>
                
                <div className="project-links" style={{ marginTop: '2rem' }}>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="btn" style={{ flex: 1, background: 'var(--primary-color)', color: '#fff' }}>
                    View Project
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ flex: 1, border: '1px solid var(--border-color)', color: 'var(--text-color)' }}>
                    <FaGithub /> Github
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
