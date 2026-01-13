import React from 'react';
import './Product.css';

const Product = () => {
  return (
    <div className="product-page">
      {/* Hero Section */}
      <section className="product-hero">
        <div className="product-hero-content">
          <h1>ID Solution App</h1>
          <p>Professional ID Card Creation Made Simple</p>
        </div>
      </section>

      {/* Product Overview */}
      <section className="section">
        <div className="product-overview">
          <h2 className="section-title">Product Overview</h2>
          <p className="section-subtitle">
            The ID Solution App is a comprehensive mobile application designed to revolutionize the way 
            institutions create and manage identity cards. With our innovative platform, you can generate 
            professional, high-quality ID cards instantly from your smartphone.
          </p>
          <div className="overview-content">
            <div className="overview-text">
              <p>
                Our app combines powerful features with an intuitive interface, making it accessible to 
                administrators, students, parents, and employees. Whether you need to create ID cards for 
                a small group or process thousands of cards, our platform scales to meet your needs.
              </p>
              <p>
                The ID Solution App eliminates the need for complex software installations or technical 
                expertise. Everything you need is available in the palm of your hand, accessible 24/7 
                from any location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Features */}
      <section className="section features-section">
        <h2 className="section-title">Dynamic ID Card Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📤</div>
            <h3>Easy Data Upload</h3>
            <ul>
              <li>Add student/employee details manually</li>
              <li>Upload data in bulk via CSV/Excel</li>
              <li>Individual ID links for self-registration</li>
              <li>Real-time data validation</li>
            </ul>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant ID Card Creation</h3>
            <ul>
              <li>One-click ID card generation</li>
              <li>Automatic photo cropping</li>
              <li>Background removal technology</li>
              <li>Real-time preview before creation</li>
            </ul>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Beautiful Templates</h3>
            <ul>
              <li>Multiple modern design options</li>
              <li>Customizable color schemes</li>
              <li>Institution branding support</li>
              <li>Template preview gallery</li>
            </ul>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔗</div>
            <h3>Lanyard Design Support</h3>
            <ul>
              <li>Customized lanyard layouts</li>
              <li>Multiple lanyard color options</li>
              <li>Institution-specific designs</li>
              <li>Print-ready lanyard templates</li>
            </ul>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile-Friendly Interface</h3>
            <ul>
              <li>Responsive design for all devices</li>
              <li>Touch-optimized controls</li>
              <li>Offline capability</li>
              <li>Cross-platform compatibility</li>
            </ul>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⬇️</div>
            <h3>Fast Download & Export</h3>
            <ul>
              <li>Instant download after creation</li>
              <li>High-resolution PDF export</li>
              <li>Bulk download option</li>
              <li>Print-ready formats</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Types of ID Cards */}
      <section className="section types-section">
        <h2 className="section-title">Types of ID Cards Supported</h2>
        <div className="types-grid">
          <div className="type-card">
            <div className="type-header">
              <div className="type-icon">🎓</div>
              <h3>Student ID Cards</h3>
            </div>
            <div className="type-content">
              <p>Perfect for schools, colleges, and educational institutions</p>
              <ul>
                <li>Class/Standard information</li>
                <li>Student photo and details</li>
                <li>School/College branding</li>
                <li>Academic year display</li>
              </ul>
            </div>
          </div>
          <div className="type-card">
            <div className="type-header">
              <div className="type-icon">👔</div>
              <h3>Employee ID Cards</h3>
            </div>
            <div className="type-content">
              <p>Ideal for corporate organizations and businesses</p>
              <ul>
                <li>Employee designation</li>
                <li>Department information</li>
                <li>Employee ID number</li>
                <li>Company logo and branding</li>
              </ul>
            </div>
          </div>
          <div className="type-card">
            <div className="type-header">
              <div className="type-icon">🏢</div>
              <h3>Corporate ID Cards</h3>
            </div>
            <div className="type-content">
              <p>Designed for professional organizations</p>
              <ul>
                <li>Professional design templates</li>
                <li>Company branding elements</li>
                <li>Access control integration</li>
                <li>Security features</li>
              </ul>
            </div>
          </div>
          <div className="type-card">
            <div className="type-header">
              <div className="type-icon">🎯</div>
              <h3>Institute ID Cards</h3>
            </div>
            <div className="type-content">
              <p>Tailored for training and certification institutes</p>
              <ul>
                <li>Course information</li>
                <li>Batch details</li>
                <li>Institute branding</li>
                <li>Validity period</li>
              </ul>
            </div>
          </div>
          <div className="type-card">
            <div className="type-header">
              <div className="type-icon">📚</div>
              <h3>Coaching Center ID Cards</h3>
            </div>
            <div className="type-content">
              <p>Specialized for private coaching centers</p>
              <ul>
                <li>Subject/Course details</li>
                <li>Student enrollment info</li>
                <li>Center branding</li>
                <li>Contact information</li>
              </ul>
            </div>
          </div>
          <div className="type-card">
            <div className="type-header">
              <div className="type-icon">🏛️</div>
              <h3>Organization ID Cards</h3>
            </div>
            <div className="type-content">
              <p>For NGOs and other professional organizations</p>
              <ul>
                <li>Organization branding</li>
                <li>Member information</li>
                <li>Role/Position details</li>
                <li>Membership validity</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="section benefits-section">
        <h2 className="section-title">Key Benefits</h2>
        <div className="benefits-list">
          <div className="benefit-item">
            <div className="benefit-check">✓</div>
            <div className="benefit-content">
              <h4>Time Efficient</h4>
              <p>Reduce ID card creation time from hours to minutes</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-check">✓</div>
            <div className="benefit-content">
              <h4>Cost Effective</h4>
              <p>Eliminate the need for expensive software or professional designers</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-check">✓</div>
            <div className="benefit-content">
              <h4>User Friendly</h4>
              <p>Intuitive interface that requires no technical training</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-check">✓</div>
            <div className="benefit-content">
              <h4>Scalable</h4>
              <p>Handle small groups or large institutions with equal ease</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-check">✓</div>
            <div className="benefit-content">
              <h4>Secure</h4>
              <p>Your data is protected with industry-standard security measures</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;
