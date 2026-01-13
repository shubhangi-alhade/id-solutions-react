import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About ID Solutions</h1>
          <p>Innovative ID Solutions for Business & Individual</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="about-content">
          <h2 className="section-title">Who We Are</h2>
          <div className="about-text">
            <p>
              ID Solutions is a leading provider of digital identity card creation and management solutions. 
              We specialize in developing innovative mobile applications that simplify the process of creating 
              professional ID cards for educational institutions, corporate organizations, and various other entities.
            </p>
            <p>
              Our mission is to revolutionize the way institutions manage identity cards by providing a fast, 
              efficient, and user-friendly platform that can be accessed from anywhere, at any time. We combine 
              cutting-edge technology with intuitive design to deliver solutions that meet the diverse needs 
              of our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section mission-vision-section">
        <div className="mission-vision-grid">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To provide innovative, user-friendly, and efficient ID card creation solutions that empower 
              institutions to manage their identity card processes seamlessly. We strive to make professional 
              ID card creation accessible to everyone through our mobile-first approach.
            </p>
          </div>
          <div className="vision-card">
            <div className="card-icon">👁️</div>
            <h3>Our Vision</h3>
            <p>
              To become the global leader in digital identity card solutions, recognized for our innovation, 
              reliability, and commitment to customer satisfaction. We envision a future where creating and 
              managing ID cards is effortless and accessible to all.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-choose-section">
        <h2 className="section-title">Why Choose ID Solutions?</h2>
        <div className="reasons-grid">
          <div className="reason-card">
            <div className="reason-number">01</div>
            <h3>Simple & Fast</h3>
            <p>
              Our intuitive interface allows you to create professional ID cards in just one click. 
              No technical expertise required - anyone can use our platform with ease.
            </p>
          </div>
          <div className="reason-card">
            <div className="reason-number">02</div>
            <h3>Professional Quality</h3>
            <p>
              Generate high-quality ID cards with automatic photo editing, background removal, and 
              professional templates that meet industry standards.
            </p>
          </div>
          <div className="reason-card">
            <div className="reason-number">03</div>
            <h3>Mobile-First Design</h3>
            <p>
              Access and manage your ID card creation process from anywhere using your smartphone. 
              Our mobile-optimized platform ensures convenience and flexibility.
            </p>
          </div>
          <div className="reason-card">
            <div className="reason-number">04</div>
            <h3>Bulk Processing</h3>
            <p>
              Save time with our bulk upload feature. Upload multiple student or employee details at once 
              and generate ID cards efficiently.
            </p>
          </div>
          <div className="reason-card">
            <div className="reason-number">05</div>
            <h3>Customizable Templates</h3>
            <p>
              Choose from a variety of modern and attractive ID card designs. Customize templates to match 
              your institution's branding and requirements.
            </p>
          </div>
          <div className="reason-card">
            <div className="reason-number">06</div>
            <h3>Individual ID Links</h3>
            <p>
              Enable parents, students, and employees to create their own ID cards using individual links, 
              reducing administrative burden and improving user experience.
            </p>
          </div>
          <div className="reason-card">
            <div className="reason-number">07</div>
            <h3>Lanyard Design Support</h3>
            <p>
              Create customized lanyard layouts for your institution, ensuring a cohesive and professional 
              appearance across all ID cards.
            </p>
          </div>
          <div className="reason-card">
            <div className="reason-number">08</div>
            <h3>Instant Download</h3>
            <p>
              Export ready-to-print ID cards instantly. No waiting time - get your ID cards immediately 
              after creation.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <h2 className="section-title">Our Core Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <h4>Innovation</h4>
            <p>Continuously improving and evolving our technology</p>
          </div>
          <div className="value-item">
            <h4>Reliability</h4>
            <p>Consistent and dependable service delivery</p>
          </div>
          <div className="value-item">
            <h4>Customer Focus</h4>
            <p>Putting our clients' needs at the center of everything</p>
          </div>
          <div className="value-item">
            <h4>Excellence</h4>
            <p>Striving for the highest quality in all we do</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
