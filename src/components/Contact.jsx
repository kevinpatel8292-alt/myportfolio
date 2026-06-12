import React, { useState } from 'react';
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "fe7fdadf-0c9e-4a97-a73c-c5cd8cda214c",
          ...formData
        }),
      });
      
      const json = await response.json();
      
      if (json.success) {
        setFormData({ name: '', email: '', message: '' });
        alert('Message sent successfully!');
      } else {
        alert('Failed to send message: ' + json.message);
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-card" style={{ background: 'var(--card-bg)', borderRadius: '16px', padding: '3rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
        
        <div>
          <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-color)' }}>Contact Me</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '2.5rem' }}>
            Have a project in mind, a question, or just want to say hi? I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)', fontSize: '1.2rem' }}>
                <FaEnvelope />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Email</h4>
                <p style={{ fontWeight: '600' }}>kevin.patel8292@gmail.com</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22c55e', fontSize: '1.2rem' }}>
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Location</h4>
                <p style={{ fontWeight: '600' }}>India</p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2.5rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Your Name</label>
              <input 
                type="text" 
                name="name" 
                placeholder="Kevin Patel" 
                value={formData.name}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-color)', fontSize: '1rem', transition: 'border-color 0.3s ease' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Your Email</label>
              <input 
                type="email" 
                name="email" 
                placeholder="kevin@example.com" 
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-color)', fontSize: '1rem', transition: 'border-color 0.3s ease' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Message</label>
              <textarea 
                name="message" 
                placeholder="How can I help you?" 
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                style={{ width: '100%', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-color)', fontSize: '1rem', resize: 'vertical', transition: 'border-color 0.3s ease' }}
              ></textarea>
            </div>
            
            <button type="submit" className="btn" disabled={isSubmitting} style={{ background: 'var(--gradient)', color: 'white', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', fontWeight: '600', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer', fontSize: '1rem', marginTop: '0.5rem', transition: 'opacity 0.3s ease', opacity: isSubmitting ? '0.7' : '1' }} onMouseEnter={(e) => { if(!isSubmitting) e.currentTarget.style.opacity = '0.9' }} onMouseLeave={(e) => { if(!isSubmitting) e.currentTarget.style.opacity = '1' }}>
              {isSubmitting ? 'Sending...' : 'Send Message'} {!isSubmitting && <FaPaperPlane style={{ fontSize: '0.9rem' }} />}
            </button>
          </form>
        </div>
        
      </div>
    </div>
  );
};

export default Contact;
