import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Globe, Mail, Facebook, Instagram, Linkedin, Twitter, Send, Zap, Sparkles } from 'lucide-react';
import styles from '../styles/Contact.module.css';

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
      if (typeof window !== 'undefined') {
        const existingData = JSON.parse(localStorage.getItem('cosmicContactFormData') || '[]');
        const submissionData = {
          ...formData,
          timestamp: new Date().toISOString()
        };
        const updatedData = [...existingData, submissionData];
        localStorage.setItem('cosmicContactFormData', JSON.stringify(updatedData));
      }
      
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
    <div className={styles.cosmicContactContainer}>
      {/* Animated starfield background */}
      <div className={styles.starfield}>
        {stars.map(star => (
          <div
            key={star.id}
            className={styles.star}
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
      <div className={styles.floatingShapes}>
        <div className={`${styles.shape} ${styles.shape1}`}></div>
        <div className={`${styles.shape} ${styles.shape2}`}></div>
        <div className={`${styles.shape} ${styles.shape3}`}></div>
        <div className={`${styles.shape} ${styles.shape4}`}></div>
      </div>

      {/* Main content */}
      <div className={styles.cosmicWrapper}>
        <div className={styles.contactGrid}>
          {/* Contact Information Panel */}
          <div className={styles.infoPanel}>
            <div className={styles.panelHeader}>
              <Zap className={styles.headerIcon} />
              <h2>Cosmic Coordinates</h2>
            </div>
            
            <div className={styles.infoContent}>
              <p className={styles.infoDescription}>
                Establish connection with our interstellar research facility. 
                Your queries traverse the cosmic web to reach our mission control.
              </p>

              <div className={styles.contactItems}>
                <div className={styles.contactItem}>
                  <div className={styles.itemIcon}>
                    <MapPin />
                  </div>
                  <div className={styles.itemContent}>
                    <span className={styles.itemLabel}>Base Station</span>
                    <span className={styles.itemValue}>Kalpana Chawla Space Technology Cell, IIT Kharagpur</span>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.itemIcon}>
                    <Phone />
                  </div>
                  <div className={styles.itemContent}>
                    <span className={styles.itemLabel}>Transmission Frequency</span>
                    <span className={styles.itemValue}>+91-9359873722 • +91-9350152471</span>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.itemIcon}>
                    <Globe />
                  </div>
                  <div className={styles.itemContent}>
                    <span className={styles.itemLabel}>Galactic Portal</span>
                    <span className={styles.itemValue}>spats.co.in</span>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.itemIcon}>
                    <Mail />
                  </div>
                  <div className={styles.itemContent}>
                    <span className={styles.itemLabel}>Quantum Mail</span>
                    <span className={styles.itemValue}>spats.iitkgp@gmail.com</span>
                  </div>
                </div>
              </div>

              <div className={styles.socialConstellation}>
                <h3>Social Constellation</h3>
                <div className={styles.socialLinks}>
                  <a href="https://www.facebook.com/spatsiitkgp" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <Facebook />
                  </a>
                  <a href="https://www.instagram.com/spats.iitkgp" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <Instagram />
                  </a>
                  <a href="https://www.linkedin.com/company/spats-iitkgp" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <Linkedin />
                  </a>
                  <a href="https://twitter.com/spatsiitkgp" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <Twitter />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Communication Console */}
          <div className={styles.consolePanel}>
            <div className={styles.panelHeader}>
              <Sparkles className={styles.headerIcon} />
              <h2>Interstellar Communication Console</h2>
            </div>

            {submitted ? (
              <div className={styles.transmissionSuccess}>
                <div className={styles.successAnimation}>
                  <div className={styles.successIcon}>
                    <Zap />
                  </div>
                  <div className={styles.successRings}>
                    <div className={`${styles.ring} ${styles.ring1}`}></div>
                    <div className={`${styles.ring} ${styles.ring2}`}></div>
                    <div className={`${styles.ring} ${styles.ring3}`}></div>
                  </div>
                </div>
                <h3>🛸 Transmission Successful</h3>
                <p>Your signal has been received across the cosmic web. Our exploration team will decode your message and respond through the quantum channels.</p>
                <div className={styles.successStats}>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>99.7%</span>
                    <span className={styles.statLabel}>Signal Strength</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>0.003s</span>
                    <span className={styles.statLabel}>Transmission Time</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>∞</span>
                    <span className={styles.statLabel}>Possibilities</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.cosmicForm}>
                <p className={styles.formDescription}>
                  Transmit your signal across the cosmic web. Each message travels through 
                  dimensions to reach our command center.
                </p>

                <div className={`${styles.formGroup} ${formErrors.name ? styles.hasError : ''}`}>
                  <label>Cosmic Identity</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your designation"
                    className={formErrors.name ? styles.error : ''}
                  />
                  {formErrors.name && <span className={styles.formError}>{formErrors.name}</span>}
                </div>

                <div className={`${styles.formGroup} ${formErrors.email ? styles.hasError : ''}`}>
                  <label>Quantum Frequency</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.signal@universe.space"
                    className={formErrors.email ? styles.error : ''}
                  />
                  {formErrors.email && <span className={styles.formError}>{formErrors.email}</span>}
                </div>

                <div className={`${styles.formGroup} ${formErrors.phone ? styles.hasError : ''}`}>
                  <label>Subspace Channel</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Inter-dimensional contact code"
                    className={formErrors.phone ? styles.error : ''}
                  />
                  {formErrors.phone && <span className={styles.formError}>{formErrors.phone}</span>}
                </div>

                <div className={`${styles.formGroup} ${formErrors.message ? styles.hasError : ''}`}>
                  <label>Encrypted Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Decode your cosmic cipher here..."
                    rows="4"
                    className={formErrors.message ? styles.error : ''}
                  />
                  {formErrors.message && <span className={styles.formError}>{formErrors.message}</span>}
                </div>

                <button onClick={handleSubmit} className={styles.transmissionButton}>
                  <Send className={styles.buttonIcon} />
                  <span>Initiate Quantum Transmission</span>
                  <div className={styles.buttonPulse}></div>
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
