import React, { useEffect } from 'react';

interface LegalPageProps {
  title: string;
  lastUpdated?: string;
  content: React.ReactNode;
}

const LegalPage: React.FC<LegalPageProps> = ({ title, lastUpdated = "Oct 25, 2023", content }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white py-12 md:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-gray-500 mb-12">Last updated: {lastUpdated}</p>
        
        <div className="prose prose-blue max-w-none text-gray-700">
          {content}
        </div>
      </div>
    </div>
  );
};

export const RefundPolicy = () => (
  <LegalPage 
    title="Refund Policy"
    content={
      <>
        <h3>1. Subscription Refunds</h3>
        <p>Yam UPI offers a subscription-based service. Generally, subscription fees are non-refundable once paid. However, if you have been charged in error, please contact our support team immediately.</p>
        
        <h3>2. Transaction Disputes</h3>
        <p>As a payment gateway facilitator, Yam UPI ensures the technology works. Disputes regarding goods or services purchased using Yam UPI must be resolved between the merchant and the customer directly.</p>
        
        <h3>3. Cancellations</h3>
        <p>You may cancel your subscription at any time. Your service will continue until the end of the current billing period, after which no further charges will be made.</p>
        
        <h3>4. Contact Us</h3>
        <p>For any refund related queries, please email us at support@yamupi.in.</p>
      </>
    }
  />
);

export const TermsOfService = () => (
  <LegalPage 
    title="Terms of Service"
    content={
      <>
        <h3>1. Acceptance of Terms</h3>
        <p>By accessing and using Yam UPI, you accept and agree to be bound by the terms and provision of this agreement.</p>
        
        <h3>2. Use of Service</h3>
        <p>You agree to use Yam UPI only for lawful purposes and in accordance with UPI guidelines set by NPCI.</p>
        
        <h3>3. Merchant Obligations</h3>
        <p>Merchants must provide accurate business information and are responsible for all transactions processed through their account.</p>
        
        <h3>4. Account Security</h3>
        <p>You are responsible for maintaining the confidentiality of your login credentials and API keys.</p>
      </>
    }
  />
);

export const PrivacyPolicy = () => (
  <LegalPage 
    title="Privacy Policy"
    content={
      <>
        <h3>1. Information Collection</h3>
        <p>We collect information necessary to provide our payment services, including contact details, banking information for settlements, and transaction data.</p>
        
        <h3>2. Data Usage</h3>
        <p>Your data is used to process payments, prevent fraud, and improve our services. We do not sell your personal data to third parties.</p>
        
        <h3>3. Security</h3>
        <p>We implement industry-standard security measures to protect your personal information and transaction details.</p>
        
        <h3>4. Cookie Policy</h3>
        <p>We use cookies to improve user experience and analyze website traffic.</p>
      </>
    }
  />
);
