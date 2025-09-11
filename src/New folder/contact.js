import React, { useState, useEffect } from 'react'
import './contact.css'
import location from '../assets/vectors/location.svg'
import phone from '../assets/vectors/phone.png'
import mail from '../assets/vectors/email2.svg'
import time from '../assets/vectors/timing.png'

function Contact() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Add animation to elements
    const animateElements = () => {
      const elements = document.querySelectorAll('.animate-item');
      elements.forEach((element, index) => {
        setTimeout(() => {
          element.classList.add('animate-in');
        }, 150 * index);
      });
    };
    
    // Run animation after a short delay
    setTimeout(animateElements, 300);
  }, []);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    
    // Name validation
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    // Email validation
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email address is invalid";
    }
    
    // Phone validation (optional but must be valid if provided)
    if (form.phone && !/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    
    // Message validation
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({ ...prevForm, [name]: value }))
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate form submission
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        
        // Reset form after successful submission
        setForm({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      }, 1500);
    }
  }

  return (
    <div className="contact-page">
      <div className="contact-page-shape shape-top"></div>
      <div className="contact-page-shape shape-bottom"></div>
      
      <section className="contact-banner">
        <div className="contact-banner-content animate-item">
          <span className="section-badge">Contact Us</span>
          <h1>Get in Touch</h1>
          <p>We're here to answer your questions and help your business grow through innovative technology solutions</p>
        </div>
      </section>
      
      <section className="contact-section">
        <div className="contact-info">
          <h2 className="animate-item">Contact Information</h2>
          <div className="section-underline"></div>
          <p className="contact-intro animate-item">
            Have a question or looking to collaborate? Reach out to us through any of the channels below, and our team will get back to you as soon as possible.
          </p>

          <div className="contact-card animate-item">
            <div className="contact-item">
              <div className="contact-icon">
                <img src={location} alt="Location icon" />
              </div>
              <div className="contact-text">
                <h3>Our Location</h3>
                <p> Chennai TamilNadu</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <img src={mail} alt="Email icon" />
              </div>
              <div className="contact-text">
                <h3>Email Us</h3>
                <p><a href="mailto:allforonetech.in@gmail.com">allforonetech.in@gmail.com</a></p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <img src={phone} alt="Phone icon" />
              </div>
              <div className="contact-text">
                <h3>Call Us</h3>
                <p><a href="tel:+919025486458">+91 9025486458</a></p>
                <p><a href="tel:+919345520412">+91 9345520412</a></p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <img src={time} alt="Clock icon" />
              </div>
              <div className="contact-text">
                <h3>Business Hours</h3>
                <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                <p>Weekends: Closed</p>
              </div>
            </div>
          </div>
          
          <div className="social-connect animate-item">
            <h3>Connect With Us</h3>
            <div className="social-icons">
              <a href="https://github.com/ALL-FOR-ONE-TECH/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-hover-effect">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" fill="currentColor" />
                </svg>
              </a>
              <a href="https://linkedin.com/company/allforonetech" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-hover-effect">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-container animate-item">
          <div className="form-header">
            <h2>Send Us a Message</h2>
            <div className="form-design-element"></div>
          </div>
          <p className="form-intro">Fill out the form below and we'll get back to you as soon as possible.</p>

          {submitSuccess && (
            <div className="success-message">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor" />
              </svg>
              <p>Thank you for your message! We'll be in touch soon.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name <span className="required">*</span></label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address <span className="required">*</span></label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number (optional)"
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is your message about?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message <span className="required">*</span></label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us how we can help you..."
                rows="5"
                className={errors.message ? 'error' : ''}
              ></textarea>
              {errors.message && <span className="error-message">{errors.message}</span>}
            </div>

            <button 
              type="submit" 
              className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <span className="button-arrow">→</span>
            </button>
          </form>
        </div>
      </section>
      
      <div className="contact-cta">
        <div className="cta-content animate-item">
          <h2>Ready to transform your ideas into reality?</h2>
          <p>Our team is ready to help you build innovative solutions for your business.</p>
          <a href="/#services" className="cta-button">Explore Our Services</a>
        </div>
      </div>
    </div>
  )
}

export default Contact



