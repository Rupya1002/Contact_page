import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Globe, Mail, Facebook, Instagram, Linkedin, Twitter, Send, Zap, Sparkles } from 'lucide-react';
import './contact.css';
const CosmicContact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate random stars
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 200; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          animationDelay: Math.random() * 3
        });
      }
      setStars(newStars);
    };
    generateStars();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Cosmic Identity is required';
    }
    if (!formData.email.trim()) {
      errors.email = 'Quantum Frequency is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid Quantum Frequency format';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Subspace Channel is required';
    }
    if (!formData.message.trim()) {
      errors.message = 'Encrypted Message is required';
    }
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      const existingData = JSON.parse(localStorage.getItem('cosmicContactFormData') || '[]');
      const submissionData = {
        ...formData,
        timestamp: new Date().toISOString()
      };
      const updatedData = [...existingData, submissionData];
      localStorage.setItem('cosmicContactFormData', JSON.stringify(updatedData));
      
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setFormErrors({});
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error storing form data:', error);
      alert('There was an error saving your message. Please try again.');
    }
  };

  return (
    <div className="cosmic-contact-container">
      {/* Animated starfield background */}
      <div className="starfield">
        {stars.map(star => (
          <div
            key={star.id}
            className="star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: `${star.animationDelay}s`
            }}
          />
        ))}
      </div>

      {/* Floating geometric shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>

      {/* Main content */}
      <div className="cosmic-wrapper">
        <div className="contact-grid">
          {/* Contact Information Panel */}
          <div className="info-panel">
            <div className="panel-header">
              <Zap className="header-icon" />
              <h2>Cosmic Coordinates</h2>
            </div>
            
            <div className="info-content">
              <p className="info-description">
                Establish connection with our interstellar research facility. 
                Your queries traverse the cosmic web to reach our mission control.
              </p>

              <div className="contact-items">
                <div className="contact-item">
                  <div className="item-icon">
                    <MapPin />
                  </div>
                  <div className="item-content">
                    <span className="item-label">Base Station</span>
                    <span className="item-value">Kalpana Chawla Space Technology Cell, IIT Kharagpur</span>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="item-icon">
                    <Phone />
                  </div>
                  <div className="item-content">
                    <span className="item-label">Transmission Frequency</span>
                    <span className="item-value">+91-9359873722 • +91-9350152471</span>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="item-icon">
                    <Globe />
                  </div>
                  <div className="item-content">
                    <span className="item-label">Galactic Portal</span>
                    <span className="item-value">spats.co.in</span>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="item-icon">
                    <Mail />
                  </div>
                  <div className="item-content">
                    <span className="item-label">Quantum Mail</span>
                    <span className="item-value">spats.iitkgp@gmail.com</span>
                  </div>
                </div>
              </div>

              <div className="social-constellation">
                <h3>Social Constellation</h3>
                <div className="social-links">
                  <a href="https://www.facebook.com/spatsiitkgp" className="social-link" target="_blank" rel="noopener noreferrer">
                    <Facebook />
                  </a>
                  <a href="https://www.instagram.com/spats.iitkgp" className="social-link" target="_blank" rel="noopener noreferrer">
                    <Instagram />
                  </a>
                  <a href="https://www.linkedin.com/company/spats-iitkgp" className="social-link" target="_blank" rel="noopener noreferrer">
                    <Linkedin />
                  </a>
                  <a href="https://twitter.com/spatsiitkgp" className="social-link" target="_blank" rel="noopener noreferrer">
                    <Twitter />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Communication Console */}
          <div className="console-panel">
            <div className="panel-header">
              <Sparkles className="header-icon" />
              <h2>Interstellar Communication Console</h2>
            </div>

            {submitted ? (
              <div className="transmission-success">
                <div className="success-animation">
                  <div className="success-icon">
                    <Zap />
                  </div>
                  <div className="success-rings">
                    <div className="ring ring-1"></div>
                    <div className="ring ring-2"></div>
                    <div className="ring ring-3"></div>
                  </div>
                </div>
                <h3>🛸 Transmission Successful</h3>
                <p>Your signal has been received across the cosmic web. Our exploration team will decode your message and respond through the quantum channels.</p>
                <div className="success-stats">
                  <div className="stat">
                    <span className="stat-value">99.7%</span>
                    <span className="stat-label">Signal Strength</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">0.003s</span>
                    <span className="stat-label">Transmission Time</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">∞</span>
                    <span className="stat-label">Possibilities</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="cosmic-form">
                <p className="form-description">
                  Transmit your signal across the cosmic web. Each message travels through 
                  dimensions to reach our command center.
                </p>

                <div className={`form-group ${formErrors.name ? 'has-error' : ''}`}>
                  <label>Cosmic Identity</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your designation"
                    className={formErrors.name ? 'error' : ''}
                  />
                  {formErrors.name && <span className="form-error">{formErrors.name}</span>}
                </div>

                <div className={`form-group ${formErrors.email ? 'has-error' : ''}`}>
                  <label>Quantum Frequency</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.signal@universe.space"
                    className={formErrors.email ? 'error' : ''}
                  />
                  {formErrors.email && <span className="form-error">{formErrors.email}</span>}
                </div>

                <div className={`form-group ${formErrors.phone ? 'has-error' : ''}`}>
                  <label>Subspace Channel</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Inter-dimensional contact code"
                    className={formErrors.phone ? 'error' : ''}
                  />
                  {formErrors.phone && <span className="form-error">{formErrors.phone}</span>}
                </div>

                <div className={`form-group ${formErrors.message ? 'has-error' : ''}`}>
                  <label>Encrypted Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Decode your cosmic cipher here..."
                    rows="4"
                    className={formErrors.message ? 'error' : ''}
                  />
                  {formErrors.message && <span className="form-error">{formErrors.message}</span>}
                </div>

                <button onClick={handleSubmit} className="transmission-button">
                  <Send className="button-icon" />
                  <span>Initiate Quantum Transmission</span>
                  <div className="button-pulse"></div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CosmicContact;