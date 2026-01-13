import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Create Student ID Cards Instantly with <span className="highlight">ID Solution App</span>
          </h1>
          <p className="hero-subtitle">
            We provide a complete solution for creating School / College Identity Cards
          </p>
          <div className="hero-buttons">
            <Link to="/demo" className="btn-primary btn-large">
              View Demo
            </Link>
            <Link to="/contact" className="btn-secondary btn-large">
              Get Started
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="app-interface">
                <div className="app-header">ID SOLUTIONS</div>
                <div className="id-card-preview">
                  <div className="preview-photo"></div>
                  <div className="preview-name">Student Name</div>
                  <div className="preview-class">Class: 10th</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section intro-section">
        <h2 className="section-title">Welcome to ID Solutions</h2>
        <p className="section-subtitle">
          Transform your institution's ID card creation process with our innovative mobile application. 
          Generate professional, high-quality ID cards in just one click directly from your smartphone.
        </p>
        <div className="intro-content">
          <div className="intro-text">
            <p>
              ID Solutions is a comprehensive platform designed to simplify the creation and management 
              of identity cards for educational institutions, corporate organizations, and various other entities. 
              Our cutting-edge technology ensures that creating professional ID cards is fast, easy, and efficient.
            </p>
            <p>
              With features like bulk data upload, automatic photo cropping, background removal, and multiple 
              beautiful templates, we make ID card creation a seamless experience for administrators, students, 
              and employees alike.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section industries-section">
        <h2 className="section-title">Industries We Serve</h2>
        <div className="industries-grid">
          <div className="industry-card">
            <div className="industry-icon">🏫</div>
            <h3>Schools</h3>
            <p>Primary and secondary educational institutions</p>
          </div>
          <div className="industry-card">
            <div className="industry-icon">🎓</div>
            <h3>Colleges</h3>
            <p>Higher education and professional colleges</p>
          </div>
          <div className="industry-card">
            <div className="industry-icon">📚</div>
            <h3>Institutes</h3>
            <p>Training and certification institutes</p>
          </div>
          <div className="industry-card">
            <div className="industry-icon">💼</div>
            <h3>Corporate</h3>
            <p>Business organizations and companies</p>
          </div>
          <div className="industry-card">
            <div className="industry-icon">🎯</div>
            <h3>Coaching Centers</h3>
            <p>Private coaching and tuition centers</p>
          </div>
          <div className="industry-card">
            <div className="industry-icon">🏢</div>
            <h3>Organizations</h3>
            <p>NGOs and other professional organizations</p>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="section highlights-section">
        <h2 className="section-title">Key Product Highlights</h2>
        <div className="highlights-grid">
          <div className="highlight-card">
            <div className="highlight-icon">⚡</div>
            <h3>One-Click Creation</h3>
            <p>Generate professional ID cards instantly with just one click from your mobile device</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">📱</div>
            <h3>Mobile-Friendly</h3>
            <p>Manage everything anytime, anywhere from your smartphone with our intuitive interface</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">🎨</div>
            <h3>Beautiful Templates</h3>
            <p>Choose from multiple modern and attractive ID card designs tailored to your needs</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">📤</div>
            <h3>Easy Data Upload</h3>
            <p>Add student details manually or upload in bulk for quick processing</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">✂️</div>
            <h3>Auto Photo Editing</h3>
            <p>Automatic ID photo cropping and background removal for professional results</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">🔗</div>
            <h3>Individual Links</h3>
            <p>Parents and students can create their own ID cards using individual ID links</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your ID Card Process?</h2>
          <p>Make your institution's ID card process smarter & faster with the ID Solution App!</p>
          <Link to="/contact" className="btn-primary btn-large">
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
