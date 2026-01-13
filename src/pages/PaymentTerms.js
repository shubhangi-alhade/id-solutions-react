import React from 'react';
import './PaymentTerms.css';

const PaymentTerms = () => {
  return (
    <div className="payment-terms-page">
      {/* Hero Section */}
      <section className="payment-terms-hero">
        <div className="payment-terms-hero-content">
          <h1>Payment Terms & Conditions</h1>
          <p>Secure Payment Processing and Policies</p>
        </div>
      </section>

      {/* Payment Terms Content */}
      <section className="section payment-terms-content-section">
        <div className="payment-terms-container">
          <div className="payment-terms-intro">
            <p>
              Please read these Payment Terms and Conditions carefully before making any payment 
              for ID Solutions services. By proceeding with payment, you agree to be bound by 
              these terms.
            </p>
          </div>

          {/* Secure Payment Gateway Processing */}
          <div className="payment-terms-section">
            <h2>1. Secure Payment Gateway Processing</h2>
            <div className="payment-terms-text">
              <p>
                ID Solutions uses secure, industry-standard payment gateways to process all 
                transactions. We are committed to protecting your financial information:
              </p>
              <ul>
                <li>
                  All payments are processed through encrypted, PCI-DSS compliant payment gateways
                </li>
                <li>
                  We do not store your complete credit card or banking information on our servers
                </li>
                <li>
                  Payment data is transmitted using Secure Socket Layer (SSL) encryption technology
                </li>
                <li>
                  We partner with reputable payment processors to ensure secure transaction handling
                </li>
                <li>
                  Users are responsible for ensuring the security of their payment credentials and 
                  devices when making transactions
                </li>
              </ul>
            </div>
          </div>

          {/* Advance Payment Requirement */}
          <div className="payment-terms-section">
            <h2>2. Advance Payment Requirement</h2>
            <div className="payment-terms-text">
              <p>
                To ensure service availability and resource allocation, ID Solutions requires 
                advance payment for all services:
              </p>
              <ul>
                <li>
                  <strong>Payment Before Service:</strong> Full payment must be received and 
                  confirmed before service activation or ID card generation begins
                </li>
                <li>
                  <strong>Payment Methods:</strong> We accept payments through various methods 
                  including credit/debit cards, net banking, UPI, and other digital payment 
                  options as available
                </li>
                <li>
                  <strong>Payment Confirmation:</strong> Service will commence only after 
                  successful payment confirmation, which may take 24-48 hours depending on 
                  the payment method used
                </li>
                <li>
                  <strong>Incomplete Payments:</strong> Services will not be activated for 
                  incomplete or failed payment transactions
                </li>
              </ul>
            </div>
          </div>

          {/* Non-Refundable Payment Policy */}
          <div className="payment-terms-section">
            <h2>3. Non-Refundable Payment Policy</h2>
            <div className="payment-terms-text">
              <p>
                All payments made to ID Solutions are non-refundable under the following conditions:
              </p>
              <ul>
                <li>
                  <strong>Service Initiation:</strong> Once payment is confirmed and service 
                  has been activated, no refunds will be provided
                </li>
                <li>
                  <strong>User Error:</strong> Refunds will not be issued for errors made by 
                  users during data entry, template selection, or ID card creation
                </li>
                <li>
                  <strong>Change of Mind:</strong> Payments are non-refundable if users decide 
                  not to use the service after payment confirmation
                </li>
                <li>
                  <strong>Partial Usage:</strong> If users utilize any portion of the service, 
                  no refund will be provided for unused portions
                </li>
                <li>
                  <strong>Exceptions:</strong> Refunds may be considered only in exceptional 
                  circumstances such as:
                  <ul>
                    <li>Technical failures on our part that prevent service delivery</li>
                    <li>Duplicate payments (subject to verification)</li>
                    <li>Unauthorized transactions (subject to investigation)</li>
                  </ul>
                </li>
                <li>
                  <strong>Refund Process:</strong> Any eligible refund requests must be submitted 
                  in writing within 7 days of payment, and processing may take 15-30 business days
                </li>
              </ul>
            </div>
          </div>

          {/* Gateway/Bank Failure Disclaimer */}
          <div className="payment-terms-section">
            <h2>4. Gateway/Bank Failure Disclaimer</h2>
            <div className="payment-terms-text">
              <p>
                ID Solutions is not responsible for payment processing failures beyond our control:
              </p>
              <ul>
                <li>
                  <strong>Technical Issues:</strong> We are not liable for failures caused by 
                  payment gateway technical issues, network problems, or bank server downtime
                </li>
                <li>
                  <strong>Bank Declines:</strong> Payment failures due to insufficient funds, 
                  bank restrictions, or card limitations are the user's responsibility
                </li>
                <li>
                  <strong>Processing Delays:</strong> Delays in payment processing due to bank 
                  or gateway issues are beyond our control and do not constitute a breach of 
                  our service agreement
                </li>
                <li>
                  <strong>Failed Transactions:</strong> In case of failed transactions where 
                  payment is debited but not confirmed, users must contact us immediately with 
                  transaction details for resolution
                </li>
                <li>
                  <strong>Resolution Time:</strong> Resolution of payment issues may take 5-10 
                  business days depending on bank and gateway response times
                </li>
                <li>
                  <strong>No Service Liability:</strong> ID Solutions will not be held responsible 
                  for service delays or non-activation due to payment gateway or bank failures
                </li>
              </ul>
            </div>
          </div>

          {/* Tax & Extra Charge Responsibility */}
          <div className="payment-terms-section">
            <h2>5. Tax & Extra Charge Responsibility</h2>
            <div className="payment-terms-text">
              <p>
                Users are responsible for all applicable taxes and additional charges:
              </p>
              <ul>
                <li>
                  <strong>GST/Taxes:</strong> All prices displayed are exclusive of applicable 
                  taxes (GST, VAT, etc.). Users are responsible for paying all taxes as per 
                  their local jurisdiction
                </li>
                <li>
                  <strong>Tax Calculation:</strong> Taxes will be calculated and added to the 
                  final payment amount based on the user's location and applicable tax laws
                </li>
                <li>
                  <strong>Bank Charges:</strong> Any transaction fees, processing charges, or 
                  bank charges levied by the user's bank or payment gateway are the user's 
                  responsibility
                </li>
                <li>
                  <strong>Currency Conversion:</strong> For international payments, currency 
                  conversion charges and exchange rate differences are borne by the user
                </li>
                <li>
                  <strong>Additional Services:</strong> Any additional services, customizations, 
                  or premium features may incur extra charges as communicated at the time of 
                  service request
                </li>
                <li>
                  <strong>Invoice:</strong> Tax invoices will be provided upon request for all 
                  successful transactions
                </li>
              </ul>
            </div>
          </div>

          {/* Duplicate Payment Adjustment Policy */}
          <div className="payment-terms-section">
            <h2>6. Duplicate Payment Adjustment Policy</h2>
            <div className="payment-terms-text">
              <p>
                In case of duplicate payments, ID Solutions will adjust the amount as follows:
              </p>
              <ul>
                <li>
                  <strong>Automatic Detection:</strong> Our system attempts to detect duplicate 
                  payments automatically, but users should report any duplicate transactions 
                  immediately
                </li>
                <li>
                  <strong>Verification Process:</strong> Duplicate payments must be verified 
                  through transaction IDs, payment receipts, and bank statements
                </li>
                <li>
                  <strong>Adjustment Options:</strong> Upon verification, users may choose one 
                  of the following:
                  <ul>
                    <li>Credit the duplicate amount towards future services</li>
                    <li>Request refund of the duplicate payment (subject to refund policy)</li>
                    <li>Use the duplicate payment for additional service packages</li>
                  </ul>
                </li>
                <li>
                  <strong>Processing Time:</strong> Duplicate payment adjustments will be 
                  processed within 10-15 business days after verification
                </li>
                <li>
                  <strong>Reporting Window:</strong> Duplicate payments must be reported within 
                  30 days of the transaction date for consideration
                </li>
                <li>
                  <strong>Documentation:</strong> Users must provide complete transaction details, 
                  including transaction ID, payment date, amount, and payment method for verification
                </li>
              </ul>
            </div>
          </div>

          {/* Payment Disputes */}
          <div className="payment-terms-section">
            <h2>7. Payment Disputes</h2>
            <div className="payment-terms-text">
              <ul>
                <li>
                  Any payment disputes must be reported to us within 7 days of the transaction
                </li>
                <li>
                  We will investigate all disputes in good faith and provide a resolution within 
                  15 business days
                </li>
                <li>
                  Users must cooperate with our investigation by providing all necessary 
                  documentation and information
                </li>
              </ul>
            </div>
          </div>

          {/* Contact for Payment Issues */}
          <div className="payment-terms-section">
            <h2>8. Contact for Payment Issues</h2>
            <div className="payment-terms-text">
              <p>
                For any payment-related queries, issues, or disputes, please contact us:
              </p>
              <p>
                <strong>Email:</strong> gjaaipublication@gmail.com<br />
                <strong>Phone:</strong> 8983375931 | 9168912566<br />
                <strong>Location:</strong> Chh. Sambhajinagar<br />
                <strong>Business Hours:</strong> Monday - Saturday, 9:00 AM - 6:00 PM IST
              </p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="payment-terms-footer">
            <p><strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentTerms;
