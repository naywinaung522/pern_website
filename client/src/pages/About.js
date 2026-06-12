import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './About.css';

function About() {
  const [content, setContent] = useState({ title: '', content: '' });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/content/about');
      setContent(response.data);
    } catch (error) {
      console.error('Error fetching content:', error);
    }
  };

  return (
    <div className="about">
      <div className="about-header">
        <div className="container">
          <h1 className="about-title">{content.title || 'About Us'}</h1>
          <p className="about-subtitle">Learn more about our story and mission</p>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>
                {content.content || 'We are a passionate team of developers and designers dedicated to creating exceptional web experiences using the PERN stack (PostgreSQL, Express, React, Node.js).'}
              </p>
              <p>
                Our journey began with a simple idea: to build powerful, scalable, and user-friendly web applications that make a difference. Today, we continue to push the boundaries of what\'s possible on the web.
              </p>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span>🚀</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do, from code quality to user experience.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>We believe in the power of teamwork and open communication.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We embrace new technologies and creative solutions to solve complex problems.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Passion</h3>
              <p>We love what we do, and it shows in every project we deliver.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="tech-stack">
        <div className="container">
          <h2 className="section-title">Our Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <h3>PostgreSQL</h3>
              <p>Powerful, open-source object-relational database</p>
            </div>
            <div className="tech-item">
              <h3>Express</h3>
              <p>Fast, unopinionated, minimalist web framework for Node.js</p>
            </div>
            <div className="tech-item">
              <h3>React</h3>
              <p>A JavaScript library for building user interfaces</p>
            </div>
            <div className="tech-item">
              <h3>Node.js</h3>
              <p>JavaScript runtime built on Chrome's V8 JavaScript engine</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;