import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    institution: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      institution: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>Get in Touch with ID Solutions</p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section contact-info-section">
        <div className="contact-container">
          <div className="contact-info-grid">
            {/* Contact Details */}
            <div className="contact-details-card">
              <h2>Contact Information</h2>
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-content">
                  <h3>Email</h3>
                  <a href="mailto:gjaaipublication@gmail.com">gjaaipublication@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-content">
                  <h3>Phone</h3>
                  <a href="tel:8983375931">8983375931</a>
                  <a href="tel:9168912566">9168912566</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-content">
                  <h3>Location</h3>
                  <p>Chh. Sambhajinagar</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🏢</div>
                <div className="contact-content">
                  <h3>Company</h3>
                  <p>Gjaai Publication</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-card">
              <h2>Send Us a Message</h2>
              <p className="form-subtitle">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email address"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="institution">Institution/Organization</label>
                  <input
                    type="text"
                    id="institution"
                    name="institution"
                    value={formData.institution}
                    onChange={handleChange}
                    placeholder="Enter your institution name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary btn-large">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Demo Inquiry */}
      <section className="section support-section">
        <div className="support-container">
          <h2 className="section-title">Support & Demo Inquiry</h2>
          <div className="support-grid">
            <div className="support-card">
              <div className="support-icon">💬</div>
              <h3>General Support</h3>
              <p>
                For general inquiries, technical support, or questions about our services, 
                please contact us via email or phone.
              </p>
              <a href="mailto:gjaaipublication@gmail.com" className="support-link">
                Email Support
              </a>
            </div>
            <div className="support-card">
              <div className="support-icon">🎬</div>
              <h3>Demo Request</h3>
              <p>
                Interested in seeing ID Solutions in action? Request a demo and we'll show 
                you how easy it is to create professional ID cards.
              </p>
              <a href="#demo-form" className="support-link">
                Request Demo
              </a>
            </div>
            <div className="support-card">
              <div className="support-icon">📱</div>
              <h3>App Download</h3>
              <p>
                Download the ID Solutions app from the Play Store and start creating ID 
                cards instantly.
              </p>
              <button type="button" className="support-link" onClick={() => window.open('https://play.google.com/store', '_blank')}>
                Download App
              </button>
            </div>
            <div className="support-card">
              <div className="support-icon">📋</div>
              <h3>Order Inquiry</h3>
              <p>
                Ready to place an order? Contact us to discuss your requirements and 
                get a customized quote.
              </p>
              <a href="tel:8983375931" className="support-link">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="section hours-section">
        <div className="hours-container">
          <h2 className="section-title">Business Hours</h2>
          <div className="hours-content">
            <div className="hours-card">
              <h3>Office Hours</h3>
              <div className="hours-list">
                <div className="hours-item">
                  <span className="day">Monday - Saturday</span>
                  <span className="time">9:00 AM - 6:00 PM IST</span>
                </div>
                <div className="hours-item">
                  <span className="day">Sunday</span>
                  <span className="time">Closed</span>
                </div>
              </div>
              <p className="hours-note">
                For urgent inquiries outside business hours, please send us an email and 
                we'll respond as soon as possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="section quick-links-section">
        <div className="quick-links-container">
          <h2 className="section-title">Quick Links</h2>
          <div className="quick-links-grid">
            <a href="/demo" className="quick-link-card">
              <div className="quick-link-icon">🎨</div>
              <h3>View Demo</h3>
              <p>See sample ID card designs</p>
            </a>
            <a href="/product" className="quick-link-card">
              <div className="quick-link-icon">📦</div>
              <h3>Product Features</h3>
              <p>Learn about our features</p>
            </a>
            <a href="/terms" className="quick-link-card">
              <div className="quick-link-icon">📄</div>
              <h3>Terms & Conditions</h3>
              <p>Read our terms of service</p>
            </a>
            <a href="/payment-terms" className="quick-link-card">
              <div className="quick-link-icon">💳</div>
              <h3>Payment Terms</h3>
              <p>Payment policies and information</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
