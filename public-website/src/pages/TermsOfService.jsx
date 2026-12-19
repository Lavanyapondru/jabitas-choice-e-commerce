
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "./TermsOfService.css";

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>


      <main className="terms-page">
        <section className="terms-hero">
          <span className="terms-eyebrow">JABITA'S CHOICE</span>
          <h1>Terms of Service</h1>
          <p>
            Please read our terms carefully before browsing or purchasing
            products from Jabita’s Choice.
          </p>
        </section>

        <section className="terms-content">
          <p className="terms-updated">
            Last Updated: Please confirm the effective date
          </p>

          <h2>Overview</h2>
          <p>
            This website is operated by Jabita’s Choice. Throughout the
            website, the terms “we”, “us”, and “our” refer to Jabita’s Choice.
            We provide this website, including its information, tools, and
            services, subject to your acceptance of these Terms of Service.
          </p>
          <p>
            By visiting our website, browsing our products, or making a
            purchase, you agree to be bound by these Terms and any policies
            referenced on this website.
          </p>
          <p>
            Please read these Terms carefully before using our website.
            If you do not agree with them, please do not use our services.
          </p>
          <p>
            We may update or modify these Terms by publishing changes on
            this page. Your continued use of the website after changes are
            published means you acknowledge the updated Terms.
          </p>

          <h2>1. Online Store Terms</h2>
          <p>
            By using our website, you confirm that you are legally permitted
            to enter into transactions and use our services under applicable
            laws.
          </p>
          <p>
            You agree not to use our products or services for unlawful or
            unauthorized purposes or violate any applicable laws.
          </p>
          <p>
            You must not transmit viruses, malicious software, or any code
            that could damage or interfere with the website or its services.
          </p>

          <h2>2. General Conditions</h2>
          <p>
            We reserve the right to refuse service, restrict access, or
            cancel transactions where necessary and permitted by law.
          </p>
          <p>
            You may not copy, reproduce, resell, distribute, or commercially
            exploit any part of our website or services without our prior
            written permission.
          </p>
          <p>
            Website content may be adapted to technical requirements of
            different devices and networks.
          </p>

          <h2>3. Website Information</h2>
          <p>
            We make reasonable efforts to keep product details, pricing,
            and website information accurate. However, occasional errors,
            omissions, or outdated information may occur.
          </p>
          <p>
            Website content is provided for general information. We reserve
            the right to correct errors and update information when necessary.
          </p>

          <h2>4. Products and Services</h2>
          <p>
            Some products may be available exclusively online and may have
            limited quantities. Returns and exchanges are governed by our
            Return & Exchange Policy.
          </p>
          <p>
            We make efforts to display product images and colors as accurately
            as possible. However, colors may appear slightly different
            depending on your device or screen settings.
          </p>
          <p>
            Product availability, descriptions, prices, and offers may change
            without prior notice. We reserve the right to discontinue products
            or limit quantities where appropriate.
          </p>

          <h2>5. Pricing and Service Changes</h2>
          <p>
            Product prices may change from time to time. We reserve the right
            to modify, suspend, or discontinue website features or services
            when necessary.
          </p>
          <p>
            Any changes will be handled subject to applicable laws and
            existing customer order obligations.
          </p>

          <h2>6. Orders and Customer Information</h2>
          <p>
            We reserve the right to review, refuse, or cancel orders in cases
            such as suspected fraud, incorrect information, product
            unavailability, or other legitimate business reasons.
          </p>
          <p>
            If an order is changed or cancelled, we may contact you using
            the email address or phone number provided during checkout.
          </p>
          <p>
            You agree to provide accurate and complete billing, shipping,
            contact, and payment information so we can process your order
            and communicate with you.
          </p>

          <h2>7. Payments, Shipping, and Returns</h2>
          <p>
            Orders are subject to payment confirmation and product availability.
            Delivery timelines and shipping details are described in our
            Shipping Policy.
          </p>
          <p>
            Returns, exchanges, and refunds are handled according to the
            policies published on our website.
          </p>
          <p>
            Please review our{" "}
            <Link to="/shipping-policy">Shipping Policy</Link>,{" "}
            <Link to="/return-exchange-policy">Return & Exchange Policy</Link>,
            and <Link to="/refund-policy">Refund Policy</Link>.
          </p>

          <h2>8. Third-Party Tools and Services</h2>
          <p>
            Our website may provide access to tools and services operated
            by third parties. These services may be subject to their own
            terms and privacy policies.
          </p>
          <p>
            Your use of third-party services is subject to the applicable
            terms of those providers.
          </p>

          <h2>9. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We do
            not control those websites and are not responsible for their
            content, policies, or services.
          </p>
          <p>
            Please review the terms and privacy policies of third-party
            websites before using their services or making purchases from them.
          </p>

          <h2>10. Customer Feedback and Submissions</h2>
          <p>
            If you submit feedback, suggestions, reviews, or other content
            to us, you agree that the content does not violate any laws
            or third-party rights.
          </p>
          <p>
            You must not submit misleading, abusive, unlawful, or harmful
            content, or content containing malicious code.
          </p>
          <p>
            We reserve the right to moderate or remove submissions that
            violate these Terms or applicable laws.
          </p>

          <h2>11. Personal Information</h2>
          <p>
            Your submission of personal information through our website
            is governed by our{" "}
            <Link to="/privacy-policy">Privacy Policy</Link>.
          </p>

          <h2>12. Errors and Omissions</h2>
          <p>
            Our website may occasionally contain errors or inaccuracies
            relating to product descriptions, pricing, promotions, shipping
            charges, delivery estimates, or availability.
          </p>
          <p>
            We reserve the right to correct such errors and update information
            when necessary, subject to applicable laws and customer rights.
          </p>

          <h2>13. Prohibited Uses</h2>
          <p>You agree not to use our website or services to:</p>
          <ul>
            <li>Violate applicable laws or regulations.</li>
            <li>Infringe our intellectual property or the rights of others.</li>
            <li>Submit false, misleading, or fraudulent information.</li>
            <li>Upload viruses or malicious software.</li>
            <li>Harass, threaten, abuse, or discriminate against others.</li>
            <li>Collect personal information without authorization.</li>
            <li>Spam, scrape, or interfere with website operations.</li>
            <li>Bypass website security or misuse website functionality.</li>
          </ul>
          <p>
            We may restrict access or take appropriate action when these
            prohibited activities are identified.
          </p>

          <h2>14. Disclaimer and Limitation of Liability</h2>
          <p>
            We make reasonable efforts to maintain website availability
            and reliability, but we do not guarantee that the website
            will always be uninterrupted, secure, or error-free.
          </p>
          <p>
            To the extent permitted by applicable law, Jabita’s Choice
            shall not be liable for losses arising from interruptions,
            technical errors, or misuse of the website.
          </p>
          <p>
            Nothing in these Terms excludes or limits any rights or
            liabilities that cannot lawfully be excluded or limited.
          </p>

          <h2>15. Indemnification</h2>
          <p>
            You agree to be responsible for claims or losses arising from
            your unlawful use of the website or violation of these Terms,
            to the extent permitted by applicable law.
          </p>

          <h2>16. Severability</h2>
          <p>
            If any provision of these Terms is found to be invalid or
            unenforceable, the remaining provisions will continue to
            apply to the extent permitted by law.
          </p>

          <h2>17. Termination</h2>
          <p>
            We may restrict or terminate access to our services where
            necessary due to violations of these Terms or other legitimate
            reasons, subject to applicable laws.
          </p>

          <h2>18. Entire Agreement</h2>
          <p>
            These Terms and the policies published on our website form
            the agreement governing your use of our website and services,
            subject to applicable law.
          </p>

          <h2>19. Governing Law</h2>
          <p>
            These Terms are subject to applicable laws and regulations.
            The governing law and jurisdiction applicable to Jabita’s
            Choice should be confirmed before publication.
          </p>

          <h2>20. Changes to Terms</h2>
          <p>
            We may revise these Terms from time to time. Updated versions
            will be published on this page with the revised effective date.
          </p>

          <h2>21. Contact Information</h2>
          <p>
            If you have any questions about these Terms of Service,
            please contact us.
          </p>

          <div className="terms-contact-card">
            <p><strong>Jabita’s Choice Customer Support</strong></p>
            <p>Email: info@jabitaschoice.com</p>
            <p>Customer Care: care@jabitaschoice.com</p>
            <p>Phone: 8688346989 / 7075502380</p>
          </div>
        </section>
      </main>

    
    </>
  );
};

export default TermsOfService;
