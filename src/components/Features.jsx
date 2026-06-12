import React from 'react';
import { FaBolt, FaMobileAlt, FaCode, FaUser } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaBolt />,
      title: 'Fast Performance',
      desc: 'Optimized and performant web applications.',
      color: 'var(--primary-color)'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Responsive Design',
      desc: 'Pixel-perfect on all devices and screen sizes.',
      color: 'var(--secondary-color)'
    },
    {
      icon: <FaCode />,
      title: 'Clean Code',
      desc: 'Maintainable, scalable, and well-structured code.',
      color: 'var(--primary-color)'
    },
    {
      icon: <FaUser />,
      title: 'User Focused',
      desc: 'Building experiences that users love and remember.',
      color: 'var(--secondary-color)'
    }
  ];

  return (
    <section className="features" style={{ padding: '2rem 0', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem',
          background: 'var(--card-bg)',
          padding: '1.5rem',
          borderRadius: '16px',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow)'
        }}>
          {features.map((item, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem',
              padding: '1rem',
              borderRight: index < features.length - 1 ? '1px solid var(--border-color)' : 'none'
            }} className="feature-item">
              <div style={{ 
                fontSize: '1.5rem', 
                color: item.color, 
                background: `rgba(${item.color === 'var(--primary-color)' ? '168, 85, 247' : '59, 130, 246'}, 0.1)`, 
                padding: '1rem', 
                borderRadius: '12px',
                boxShadow: `0 0 15px rgba(${item.color === 'var(--primary-color)' ? '168, 85, 247' : '59, 130, 246'}, 0.2)`
              }}>
                {item.icon}
              </div>
              <div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
