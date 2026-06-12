import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [theme, setTheme] = useState('dark'); // Default to dark for this design

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-container">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      
      <section id="about" style={{ padding: '4rem 0' }}>
        <div className="container">
          <About />
        </div>
      </section>

      <section id="skills" style={{ padding: '4rem 0' }}>
        <div className="container">
          <Skills />
        </div>
      </section>

      <Projects />

      <section id="contact" style={{ padding: '4rem 0' }}>
        <div className="container">
          <Contact />
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

export default App;
