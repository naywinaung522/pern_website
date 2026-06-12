import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Home.css';

function Home() {
  const [content, setContent] = useState({ title: '', content: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [messageStatus, setMessageStatus] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/content/home');
      setContent(response.data);
    } catch (error) {
      console.error('Error fetching content:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/messages', formData);
      setMessageStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setMessageStatus(''), 3000);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessageStatus('Error sending message. Please try again.');
    }
  };

  return (
    <div className="home">
      <div className="hero-section">
        <div className="container">
          <h1 className="hero-title">{content.title || 'Welcome to Our Website'}</h1>
          <p className="hero-subtitle">
            {content.content || 'Building amazing web experiences with PERN stack'}
          </p>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Fast Performance</h3>
              <p>Lightning-fast loading times and smooth user experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Innovative Solutions</h3>
              <p>Cutting-edge technology and creative problem-solving</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Reliable</h3>
              <p>Your data is safe with our enterprise-grade security</p>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-section">
        <div className="container">
          <h2 className="section-title">Get in Touch</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            {messageStatus && (
              <div className={`message-status ${messageStatus.includes('Error') ? 'error' : 'success'}`}>
                {messageStatus}
              </div>
            )}
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Home;