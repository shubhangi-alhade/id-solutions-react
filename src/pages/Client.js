import React from 'react';
import './Client.css';

const Clients = () => {
  const educationalClients = [
    {
      name: 'ABC Primary School',
      type: 'Primary School',
      location: 'Chh. Sambhajinagar',
      students: '500+'
    },
    {
      name: 'XYZ High School',
      type: 'Secondary School',
      location: 'Mumbai',
      students: '800+'
    },
    {
      name: 'PQR International School',
      type: 'International School',
      location: 'Pune',
      students: '1200+'
    },
    {
      name: 'DEF College',
      type: 'College',
      location: 'Nagpur',
      students: '2000+'
    },
    {
      name: 'GHI Engineering College',
      type: 'Engineering College',
      location: 'Aurangabad',
      students: '1500+'
    },
    {
      name: 'JKL Medical College',
      type: 'Medical College',
      location: 'Nashik',
      students: '1000+'
    }
  ];

  const corporateClients = [
    {
      name: 'Tech Solutions Pvt. Ltd.',
      type: 'IT Company',
      location: 'Mumbai',
      employees: '200+'
    },
    {
      name: 'Global Industries',
      type: 'Manufacturing',
      location: 'Pune',
      employees: '500+'
    },
    {
      name: 'Finance Corp',
      type: 'Financial Services',
      location: 'Delhi',
      employees: '300+'
    },
    {
      name: 'Healthcare Services',
      type: 'Healthcare',
      location: 'Bangalore',
      employees: '400+'
    }
  ];

  const instituteClients = [
    {
      name: 'Elite Coaching Center',
      type: 'Coaching Institute',
      location: 'Chh. Sambhajinagar',
      students: '300+'
    },
    {
      name: 'Professional Training Institute',
      type: 'Training Institute',
      location: 'Pune',
      students: '250+'
    },
    {
      name: 'Skill Development Center',
      type: 'Skill Development',
      location: 'Mumbai',
      students: '400+'
    }
  ];

  return (
    <div className="clients-page">
      {/* Hero Section */}
      <section className="clients-hero">
        <div className="clients-hero-content">
          <h1>Our Clients</h1>
          <p>Trusted by Educational & Corporate Institutions</p>
        </div>
      </section>

      {/* Client Overview */}
      <section className="section clients-overview-section">
        <div className="clients-overview">
          <h2 className="section-title">Client Overview</h2>
          <p className="section-subtitle">
            ID Solutions is proud to serve a diverse range of educational institutions, 
            corporate organizations, and training institutes across India. Our clients trust 
            us to deliver professional, efficient, and reliable ID card creation solutions 
            that meet their unique requirements.
          </p>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Educational Institutions</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">25+</div>
              <div className="stat-label">Corporate Organizations</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <div className="stat-label">Training Institutes</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">ID Cards Created</div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Institutions */}
      <section className="section educational-clients-section">
        <h2 className="section-title">Educational Institutions Served</h2>
        <p className="section-subtitle">
          We work with schools, colleges, and educational institutions of all sizes, 
          helping them streamline their ID card creation process.
        </p>
        <div className="clients-grid">
          {educationalClients.map((client, index) => (
            <div key={index} className="client-card">
              <div className="client-icon">🎓</div>
              <h3>{client.name}</h3>
              <div className="client-details">
                <p><strong>Type:</strong> {client.type}</p>
                <p><strong>Location:</strong> {client.location}</p>
                <p><strong>Students:</strong> {client.students}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Organizations */}
      <section className="section corporate-clients-section">
        <h2 className="section-title">Corporate Organizations Served</h2>
        <p className="section-subtitle">
          Leading businesses and organizations trust ID Solutions for their employee 
          identification needs.
        </p>
        <div className="clients-grid">
          {corporateClients.map((client, index) => (
            <div key={index} className="client-card corporate">
              <div className="client-icon">💼</div>
              <h3>{client.name}</h3>
              <div className="client-details">
                <p><strong>Type:</strong> {client.type}</p>
                <p><strong>Location:</strong> {client.location}</p>
                <p><strong>Employees:</strong> {client.employees}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Training Institutes */}
      <section className="section institute-clients-section">
        <h2 className="section-title">Training Institutes & Coaching Centers</h2>
        <p className="section-subtitle">
          Coaching centers and training institutes rely on us for efficient ID card 
          management for their students.
        </p>
        <div className="clients-grid">
          {instituteClients.map((client, index) => (
            <div key={index} className="client-card institute">
              <div className="client-icon">📚</div>
              <h3>{client.name}</h3>
              <div className="client-details">
                <p><strong>Type:</strong> {client.type}</p>
                <p><strong>Location:</strong> {client.location}</p>
                <p><strong>Students:</strong> {client.students}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-quote">"</div>
            <p className="testimonial-text">
              ID Solutions has transformed how we manage student ID cards. The process is 
              now so simple and fast. Highly recommended!
            </p>
            <div className="testimonial-author">
              <strong>Principal</strong>
              <span>ABC Primary School</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-quote">"</div>
            <p className="testimonial-text">
              We've been using ID Solutions for our employee ID cards for over a year. 
              The service is reliable, and the ID cards look professional.
            </p>
            <div className="testimonial-author">
              <strong>HR Manager</strong>
              <span>Tech Solutions Pvt. Ltd.</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-quote">"</div>
            <p className="testimonial-text">
              The mobile app makes it so convenient. We can create ID cards on the go, 
              and the bulk upload feature saves us hours of work.
            </p>
            <div className="testimonial-author">
              <strong>Administrator</strong>
              <span>XYZ High School</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="clients-cta-section">
        <div className="clients-cta-content">
          <h2>Join Our Growing List of Satisfied Clients</h2>
          <p>Experience the ease and efficiency of ID Solutions for your institution</p>
          <a href="/contact" className="btn-primary btn-large">Get Started Today</a>
        </div>
      </section>
    </div>
  );
};

export default Clients;
