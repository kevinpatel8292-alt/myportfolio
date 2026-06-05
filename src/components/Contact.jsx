import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, message } = formData;
    const name = `${firstName} ${lastName}`.trim();

    if (!firstName || !email || !message) {
      setStatus({ type: 'error', msg: 'Please fill in all required fields.' });
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: 'error', msg: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ type: '', msg: 'Sending...' });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "fe7fdadf-0c9e-4a97-a73c-c5cd8cda214c",
          from_name: "Portfolio",
          subject: "New Message from Portfolio",
          name,
          email,
          message,
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setStatus({ type: 'success', msg: 'Thank you! Your message has been sent successfully.' });
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
      } else {
        setStatus({ type: 'error', msg: result.message || 'Something went wrong.' });
      }
    } catch (error) {
      setStatus({ type: 'error', msg: 'Failed to send message. Please try again.' });
    }
    
    // clear msg after 4s
    setTimeout(() => {
      setStatus({ type: '', msg: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="contact">
      <motion.div 
        className="container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title" style={{ fontSize: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem', color: 'var(--primary-color)', transform: 'none', left: 0 }}>&#x2014; CONTACT &#x2014;</h2>
          <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Let's build together</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
            <a href="mailto:kevin.patel8292@gmail.com" className="btn btn-outline" style={{ border: '1px solid var(--border-color)', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '8px', padding: '0.8rem 1.5rem' }}>
              <span style={{ fontSize: '1.2rem' }}>&#9993;</span> kevin.patel8292@gmail.com
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
          {status.msg && (
            <div className={`msg ${status.type}`}>
              {status.msg}
            </div>
          )}
          
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label htmlFor="firstName">First Name</label>
              <input 
                type="text" 
                id="firstName" 
                name="firstName" 
                value={formData.firstName} 
                onChange={handleChange} 
                placeholder="John"
                style={{ background: 'var(--bg-color)', border: 'none', borderBottom: '1px solid var(--border-color)', borderRadius: 0, padding: '1rem 0' }}
              />
            </div>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label htmlFor="lastName">Last Name</label>
              <input 
                type="text" 
                id="lastName" 
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
                style={{ background: 'var(--bg-color)', border: 'none', borderBottom: '1px solid var(--border-color)', borderRadius: 0, padding: '1rem 0' }}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="johndoe@gmail.com"
              style={{ background: 'var(--bg-color)', border: 'none', borderBottom: '1px solid var(--border-color)', borderRadius: 0, padding: '1rem 0' }}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" 
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              placeholder="Tell me about your project..."
              style={{ background: 'var(--bg-color)', border: 'none', borderBottom: '1px solid var(--border-color)', borderRadius: 0, padding: '1rem 0', minHeight: '100px' }}
            ></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary submit-btn" style={{ background: '#cbd5e1', color: '#0f172a', fontWeight: 'bold' }}>
            Send Message &rarr;
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
