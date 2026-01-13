import React from 'react';
import './Demo.css';

const Demo = () => {
  const idCardSamples = [
    {
      type: 'School ID Card',
      description: 'Professional student ID card for schools',
      features: ['Student Photo', 'Class/Standard', 'School Name', 'Principal Signature'],
      color: '#3b82f6'
    },
    {
      type: 'College ID Card',
      description: 'Modern ID card design for colleges',
      features: ['Student Photo', 'Course Details', 'College Logo', 'Validity Period'],
      color: '#1e40af'
    },
    {
      type: 'Employee ID Card',
      description: 'Corporate employee identification card',
      features: ['Employee Photo', 'Designation', 'Department', 'Employee ID'],
      color: '#1e3a8a'
    },
    {
      type: 'Corporate ID Card',
      description: 'Professional corporate identity card',
      features: ['Professional Design', 'Company Branding', 'Access Control', 'Security Features'],
      color: '#2563eb'
    }
  ];

  return (
    <div className="demo-page">
      {/* Hero Section */}
      <section className="demo-hero">
        <div className="demo-hero-content">
          <h1>ID Card Design Samples</h1>
          <p>Explore our collection of professional ID card designs</p>
        </div>
      </section>

      {/* Demo Introduction */}
      <section className="section demo-intro-section">
        <div className="demo-intro">
          <h2 className="section-title">Sample ID Card Designs</h2>
          <p className="section-subtitle">
            Browse through our diverse collection of ID card templates designed for various 
            institutions and organizations. Each design is customizable to match your branding 
            and requirements.
          </p>
        </div>
      </section>

      {/* ID Card Samples Grid */}
      <section className="section demo-samples-section">
        <div className="samples-grid">
          {idCardSamples.map((sample, index) => (
            <div key={index} className="sample-card">
              <div className="sample-card-header" style={{ backgroundColor: sample.color }}>
                <h3>{sample.type}</h3>
              </div>
              <div className="sample-card-body">
                <div className="id-card-preview" style={{ borderColor: sample.color }}>
                  <div className="id-card-header" style={{ backgroundColor: sample.color }}>
                    <div className="id-card-logo">ID</div>
                    <div className="id-card-institution">Institution Name</div>
                  </div>
                  <div className="id-card-content">
                    <div className="id-card-photo-placeholder">
                      <span>Photo</span>
                    </div>
                    <div className="id-card-details">
                      <div className="id-card-name">Student/Employee Name</div>
                      <div className="id-card-info">Class/Designation: Details</div>
                      <div className="id-card-id">ID: 12345</div>
                    </div>
                  </div>
                  <div className="id-card-footer">
                    <div className="id-card-signature">Principal/Manager</div>
                  </div>
                </div>
                <p className="sample-description">{sample.description}</p>
                <div className="sample-features">
                  <h4>Features:</h4>
                  <ul>
                    {sample.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* School ID Demo */}
      <section className="section school-demo-section">
        <h2 className="section-title">School ID Card Demo</h2>
        <div className="demo-showcase">
          <div className="showcase-card">
            <div className="showcase-id-card school-card">
              <div className="card-top-section">
                <div className="school-logo">🏫</div>
                <div className="school-name">ABC Primary School</div>
                <div className="school-location">Chh. Sambhajinagar</div>
              </div>
              <div className="card-middle-section">
                <div className="student-photo">📷</div>
                <div className="student-info">
                  <div className="student-name">UTTKARSHRAJ GANESH KOLTE</div>
                  <div className="student-class">Std.: 3rd-A</div>
                  <div className="student-id">ID: STU2024001</div>
                </div>
              </div>
              <div className="card-bottom-section">
                <div className="signature-line">Principal</div>
              </div>
            </div>
            <div className="showcase-info">
              <h3>School ID Card Features</h3>
              <ul>
                <li>✓ Student photograph with auto-cropping</li>
                <li>✓ Class/Standard information</li>
                <li>✓ School name and logo</li>
                <li>✓ Principal signature line</li>
                <li>✓ Unique student ID number</li>
                <li>✓ School branding colors</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* College ID Demo */}
      <section className="section college-demo-section">
        <h2 className="section-title">College ID Card Demo</h2>
        <div className="demo-showcase">
          <div className="showcase-card">
            <div className="showcase-id-card college-card">
              <div className="card-top-section">
                <div className="college-logo">🎓</div>
                <div className="college-name">XYZ College of Engineering</div>
              </div>
              <div className="card-middle-section">
                <div className="student-photo">📷</div>
                <div className="student-info">
                  <div className="student-name">JOHN DOE</div>
                  <div className="student-course">Course: B.Tech Computer Science</div>
                  <div className="student-year">Year: 3rd Year</div>
                  <div className="student-id">ID: COL2024001</div>
                </div>
              </div>
              <div className="card-bottom-section">
                <div className="validity">Valid Until: 2025</div>
                <div className="signature-line">Principal</div>
              </div>
            </div>
            <div className="showcase-info">
              <h3>College ID Card Features</h3>
              <ul>
                <li>✓ Student photograph</li>
                <li>✓ Course and year information</li>
                <li>✓ College branding</li>
                <li>✓ Validity period</li>
                <li>✓ Unique student ID</li>
                <li>✓ Professional design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Employee ID Demo */}
      <section className="section employee-demo-section">
        <h2 className="section-title">Employee ID Card Demo</h2>
        <div className="demo-showcase">
          <div className="showcase-card">
            <div className="showcase-id-card employee-card">
              <div className="card-top-section">
                <div className="company-logo">💼</div>
                <div className="company-name">ABC Corporation</div>
              </div>
              <div className="card-middle-section">
                <div className="employee-photo">📷</div>
                <div className="employee-info">
                  <div className="employee-name">JANE SMITH</div>
                  <div className="employee-designation">Designation: Senior Manager</div>
                  <div className="employee-department">Department: IT</div>
                  <div className="employee-id">Emp ID: EMP2024001</div>
                </div>
              </div>
              <div className="card-bottom-section">
                <div className="barcode-placeholder">||| ||| ||| |||</div>
                <div className="signature-line">HR Manager</div>
              </div>
            </div>
            <div className="showcase-info">
              <h3>Employee ID Card Features</h3>
              <ul>
                <li>✓ Employee photograph</li>
                <li>✓ Designation and department</li>
                <li>✓ Company branding</li>
                <li>✓ Employee ID number</li>
                <li>✓ Barcode/QR code support</li>
                <li>✓ Professional corporate design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate ID Demo */}
      <section className="section corporate-demo-section">
        <h2 className="section-title">Corporate ID Card Demo</h2>
        <div className="demo-showcase">
          <div className="showcase-card">
            <div className="showcase-id-card corporate-card">
              <div className="card-top-section">
                <div className="corp-logo">🏢</div>
                <div className="corp-name">Global Tech Solutions</div>
              </div>
              <div className="card-middle-section">
                <div className="corp-photo">📷</div>
                <div className="corp-info">
                  <div className="corp-name-text">ROBERT JOHNSON</div>
                  <div className="corp-role">Role: Director</div>
                  <div className="corp-id">ID: CORP2024001</div>
                  <div className="corp-access">Access Level: Level 5</div>
                </div>
              </div>
              <div className="card-bottom-section">
                <div className="qr-placeholder">QR CODE</div>
                <div className="signature-line">Authorized Signatory</div>
              </div>
            </div>
            <div className="showcase-info">
              <h3>Corporate ID Card Features</h3>
              <ul>
                <li>✓ Professional photograph</li>
                <li>✓ Role and access level</li>
                <li>✓ Corporate branding</li>
                <li>✓ QR code for access control</li>
                <li>✓ Security features</li>
                <li>✓ Premium design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="demo-cta-section">
        <div className="demo-cta-content">
          <h2>Ready to Create Your ID Cards?</h2>
          <p>Download the ID Solutions app and start creating professional ID cards today!</p>
          <div className="demo-cta-buttons">
            <a href="/contact" className="btn-primary btn-large">Get Started</a>
            <a href="/product" className="btn-secondary btn-large">Learn More</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Demo;
