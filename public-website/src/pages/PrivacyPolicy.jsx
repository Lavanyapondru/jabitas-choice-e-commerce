
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>


      <main className="privacy-policy-page">
        <section className="privacy-policy-hero">
          <span className="privacy-eyebrow">JABITA'S CHOICE</span>
          <h1>Privacy Policy</h1>
          <p>Your privacy matters to us. Learn how we collect, use, and protect your information.</p>
        </section>

        <section className="privacy-policy-content">
          <p className="privacy-updated">
            Last Updated: Please confirm the effective date
          </p>

          <p>
            This Privacy Policy explains how Jabita’s Choice collects, uses,
            and shares your personal information when you visit our website,
            browse our products, contact us, or make a purchase.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            When you visit our website or place an order, we may collect
            information needed to provide our services and improve your shopping
            experience.
          </p>

          <h3>Device Information</h3>
          <p>
            We may automatically collect details such as your browser version,
            IP address, time zone, cookie information, pages and products viewed,
            search terms, and how you interact with our website.
          </p>
          <p>
            This information helps us display the website correctly, understand
            visitor activity, and improve website performance.
          </p>

          <h3>Order Information</h3>
          <p>When you place an order, we may collect:</p>
          <ul>
            <li>Your name</li>
            <li>Billing and shipping address</li>
            <li>Email address and phone number</li>
            <li>Payment and transaction details</li>
            <li>Order and purchase information</li>
          </ul>
          <p>
            We use this information to process payments, confirm orders,
            arrange delivery, communicate with you, prevent fraud, and provide
            customer support.
          </p>

          <h3>Customer Support Information</h3>
          <p>
            When you contact us, we may collect the information you provide
            so that we can respond to your questions, concerns, or requests.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>We may use your personal information to:</p>
          <ul>
            <li>Process and fulfill your orders.</li>
            <li>Manage payments, shipping, and delivery.</li>
            <li>Send order confirmations and delivery updates.</li>
            <li>Respond to customer support requests.</li>
            <li>Improve our website, products, and shopping experience.</li>
            <li>Identify and prevent fraud or suspicious transactions.</li>
            <li>Share product updates and offers where applicable.</li>
          </ul>

          <h2>3. Sharing Personal Information</h2>
          <p>
            We may share your information with trusted service providers when
            necessary to operate our store and fulfill your orders, such as
            payment processors, delivery partners, website hosting providers,
            and technical service providers.
          </p>
          <p>
            We may also disclose information when required by law or when
            necessary to protect our legal rights and the security of our
            customers or business.
          </p>

          <h2>4. Cookies and Website Tracking</h2>
          <p>
            Cookies are small data files stored on your device when you visit
            a website. They may help remember your preferences, maintain your
            shopping cart, support checkout, and understand website usage.
          </p>
          <p>
            You can manage or disable cookies through your browser settings.
            Please note that disabling cookies may affect certain website
            features and your shopping experience.
          </p>

          <h2>5. Data Security and Retention</h2>
          <p>
            We take reasonable steps to protect personal information from
            unauthorized access, misuse, or disclosure.
          </p>
          <p>
            We retain order and customer information for as long as needed
            to provide our services, maintain business records, fulfill
            legal obligations, and resolve disputes.
          </p>

          <h2>6. Your Privacy Rights</h2>
          <p>
            Depending on applicable laws, you may be able to request access
            to your personal information, correction of inaccurate details,
            or deletion of information that we no longer need to retain.
          </p>
          <p>
            To make a privacy-related request, please contact us using the
            details below.
          </p>

          <h2>7. Third-Party Services</h2>
          <p>
            Our website may use third-party services to support payments,
            delivery, analytics, and other business functions. These providers
            may process information according to their own privacy policies.
          </p>
          <p>
            We encourage you to review the privacy policies of any third-party
            services you use.
          </p>

          <h2>8. Policy Updates</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect
            changes in our business practices, website features, or legal
            requirements. Any updates will be published on this page.
          </p>

          <h2>9. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or wish to make
            a privacy-related request, contact our customer support team.
          </p>

          <div className="privacy-contact-card">
            <p><strong>Jabita’s Choice Customer Support</strong></p>
            <p>Email: care@jabitaschoice.com</p>
            <p>Phone: 8688346989 / 7075502380</p>
          </div>

          <p className="privacy-policy-note">
            Please also review our <Link to="/return-exchange-policy">Return & Exchange Policy</Link>,{" "}
            <Link to="/shipping-policy">Shipping Policy</Link>, and{" "}
            <Link to="/refund-policy">Refund Policy</Link>.
          </p>
        </section>
      </main>


    </>
  );
};

export default PrivacyPolicy;
