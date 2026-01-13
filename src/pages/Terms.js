import React from 'react';
import './Terms.css';

const Terms = () => {
  return (
    <div className="terms-page">
      {/* Hero Section */}
      <section className="terms-hero">
        <div className="terms-hero-content">
          <h1>Terms & Conditions</h1>
          <p>Official Usage Policy for ID Solutions</p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="section terms-content-section">
        <div className="terms-container">
          <div className="terms-intro">
            <p>
              Please read these Terms and Conditions carefully before using the ID Solutions 
              application and services. By accessing or using our services, you agree to be 
              bound by these terms.
            </p>
          </div>

          {/* Official Usage Policy */}
          <div className="terms-section">
            <h2>1. Official Usage Policy</h2>
            <div className="terms-text">
              <p>
                ID Solutions provides digital identity card creation and management services 
                through our mobile application and web platform. The services are intended for 
                legitimate use by educational institutions, corporate organizations, and 
                authorized individuals.
              </p>
              <ul>
                <li>
                  Users must provide accurate and truthful information when creating ID cards
                </li>
                <li>
                  ID cards created through our platform are for official identification purposes only
                </li>
                <li>
                  Users are responsible for ensuring compliance with local laws and regulations 
                  regarding identity card usage
                </li>
                <li>
                  Unauthorized use, reproduction, or distribution of ID cards is strictly prohibited
                </li>
                <li>
                  Users must not use the service to create fraudulent or misleading identification documents
                </li>
              </ul>
            </div>
          </div>

          {/* Data Responsibility Clause */}
          <div className="terms-section">
            <h2>2. Data Responsibility Clause</h2>
            <div className="terms-text">
              <p>
                ID Solutions is committed to protecting user data and privacy. However, users 
                acknowledge and agree to the following:
              </p>
              <ul>
                <li>
                  <strong>User Responsibility:</strong> Users are solely responsible for the 
                  accuracy, completeness, and legality of all data uploaded to the platform, 
                  including personal information, photographs, and institutional details.
                </li>
                <li>
                  <strong>Data Security:</strong> While we implement industry-standard security 
                  measures, users acknowledge that no method of transmission over the internet 
                  is 100% secure. Users use the service at their own risk.
                </li>
                <li>
                  <strong>Data Storage:</strong> ID Solutions reserves the right to store user 
                  data on secure servers for the purpose of providing services. Users grant 
                  ID Solutions a license to use, store, and process their data as necessary 
                  to deliver the services.
                </li>
                <li>
                  <strong>Data Deletion:</strong> Users may request deletion of their data at 
                  any time. However, some data may be retained for legal or operational purposes 
                  as required by law.
                </li>
                <li>
                  <strong>Third-Party Services:</strong> ID Solutions may use third-party 
                  services for data processing, storage, or analytics. Users consent to such 
                  third-party involvement.
                </li>
                <li>
                  <strong>Compliance:</strong> Users must ensure compliance with applicable 
                  data protection laws, including obtaining necessary consents for processing 
                  personal data of students, employees, or other individuals.
                </li>
              </ul>
            </div>
          </div>

          {/* Intellectual Property Rights */}
          <div className="terms-section">
            <h2>3. Intellectual Property Rights</h2>
            <div className="terms-text">
              <p>
                All intellectual property rights related to ID Solutions services are owned 
                by ID Solutions or its licensors:
              </p>
              <ul>
                <li>
                  <strong>Platform Ownership:</strong> The ID Solutions application, website, 
                  software, design, logos, trademarks, and all related content are the exclusive 
                  property of ID Solutions and are protected by copyright, trademark, and other 
                  intellectual property laws.
                </li>
                <li>
                  <strong>User Content:</strong> Users retain ownership of the content they 
                  upload (photos, text, data). However, by using the service, users grant ID 
                  Solutions a worldwide, non-exclusive, royalty-free license to use, reproduce, 
                  modify, and display such content solely for the purpose of providing the services.
                </li>
                <li>
                  <strong>Template Designs:</strong> All ID card templates, designs, and layouts 
                  provided by ID Solutions are proprietary and may not be copied, modified, or 
                  distributed without explicit written permission.
                </li>
                <li>
                  <strong>Restrictions:</strong> Users may not:
                  <ul>
                    <li>Reverse engineer, decompile, or disassemble the application</li>
                    <li>Copy, modify, or create derivative works of the software</li>
                    <li>Remove or alter any copyright, trademark, or proprietary notices</li>
                    <li>Use the service to infringe upon third-party intellectual property rights</li>
                  </ul>
                </li>
                <li>
                  <strong>License to Use:</strong> ID Solutions grants users a limited, 
                  non-exclusive, non-transferable license to use the service in accordance 
                  with these terms.
                </li>
              </ul>
            </div>
          </div>

          {/* Service Availability */}
          <div className="terms-section">
            <h2>4. Service Availability</h2>
            <div className="terms-text">
              <ul>
                <li>
                  ID Solutions strives to maintain service availability but does not guarantee 
                  uninterrupted or error-free operation
                </li>
                <li>
                  We reserve the right to modify, suspend, or discontinue any part of the 
                  service at any time with or without notice
                </li>
                <li>
                  Scheduled maintenance may result in temporary service unavailability
                </li>
              </ul>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="terms-section">
            <h2>5. Limitation of Liability</h2>
            <div className="terms-text">
              <p>
                To the maximum extent permitted by law, ID Solutions shall not be liable for 
                any indirect, incidental, special, consequential, or punitive damages, including 
                but not limited to loss of profits, data, or business opportunities, arising from 
                the use or inability to use the service.
              </p>
            </div>
          </div>

          {/* Changes to Terms */}
          <div className="terms-section">
            <h2>6. Changes to Terms</h2>
            <div className="terms-text">
              <p>
                ID Solutions reserves the right to modify these Terms and Conditions at any time. 
                Users will be notified of significant changes via email or through the application. 
                Continued use of the service after such modifications constitutes acceptance of 
                the updated terms.
              </p>
            </div>
          </div>

          {/* Contact for Questions */}
          <div className="terms-section">
            <h2>7. Contact Information</h2>
            <div className="terms-text">
              <p>
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <p>
                <strong>Email:</strong> gjaaipublication@gmail.com<br />
                <strong>Phone:</strong> 8983375931 | 9168912566<br />
                <strong>Location:</strong> Chh. Sambhajinagar
              </p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="terms-footer">
            <p><strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
