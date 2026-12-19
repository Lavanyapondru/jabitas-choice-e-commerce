
import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, PackageCheck, Clock, Camera, Truck, RefreshCw, Wallet, ShieldCheck } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import TopBar from "../components/layout/TopBar";
import Footer from "../components/layout/Footer";
import "./ReturnExchangePolicy.css";

const policySections = [
    {
        number: "01",
        title: "Return Window",
        icon: <Clock />,
        content: (
            <p>
                You have <strong>2 days from the date of delivery</strong> to
                initiate a return or exchange for eligible items.
            </p>
        )
    },
    {
        number: "02",
        title: "Return Eligibility",
        icon: <ShieldCheck />,
        content: (
            <>
                <p>Products must meet the following conditions:</p>
                <ul>
                    <li>Items must be unused, unworn, and in their original condition.</li>
                    <li>All original tags, labels, and packaging must be intact.</li>
                    <li>Accessories, undergarments, and non-returnable items are excluded.</li>
                </ul>
            </>
        )
    },
    {
        number: "03",
        title: "Required Documentation",
        icon: <Camera />,
        content: (
            <>
                <p>An unboxing video of the received package is mandatory.</p>
                <ul>
                    <li>Provide a clear unboxing video.</li>
                    <li>Share product photographs showing any defects or discrepancies.</li>
                    <li>These materials help us verify the product before processing your request.</li>
                </ul>
            </>
        )
    },
    {
        number: "04",
        title: "Reasons for Return",
        icon: <PackageCheck />,
        content: (
            <>
                <p>Returns and exchanges are accepted only for:</p>
                <ul>
                    <li>Products damaged or defective upon receipt.</li>
                    <li>Color discrepancies between the received product and website images.</li>
                </ul>
            </>
        )
    },
    {
        number: "05",
        title: "Return Process",
        icon: <RefreshCw />,
        content: (
            <ol>
                <li>Record an unboxing video within 2 days of receiving your order.</li>
                <li>Take clear pictures highlighting damages or color discrepancies.</li>
                <li>Contact our team with your order details, video, and product pictures.</li>
                <li>Our team will review your request and respond within 2 business days.</li>
            </ol>
        )
    },
    {
        number: "06",
        title: "Return Authorization",
        icon: <ShieldCheck />,
        content: (
            <p>
                Once your request is approved, you will receive a return
                authorization code and further instructions.
            </p>
        )
    },
    {
        number: "07",
        title: "Shipping for Returns",
        icon: <Truck />,
        content: (
            <ul>
                <li>Pickup may be arranged where return delivery services are available.</li>
                <li>Customers may ship the package themselves. Approved shipping costs will be reimbursed.</li>
                <li>Share the shipment docket or tracking number with our team.</li>
                <li>Further processing will begin once we receive the returned package.</li>
            </ul>
        )
    },
    {
        number: "08",
        title: "Exchanges",
        icon: <RefreshCw />,
        content: (
            <ul>
                <li>Exchanges depend on product availability. If the requested item is unavailable, a refund will be issued.</li>
                <li>Customers may choose a replacement from upcoming videos or our website.</li>
                <li>If the replacement costs more, the applicable difference must be paid.</li>
                <li>If the replacement costs less, the difference will be refunded to the original payment method.</li>
                <li>Replacement products will be shipped after the original items are received.</li>
            </ul>
        )
    },
    {
        number: "09",
        title: "Refunds",
        icon: <Wallet />,
        content: (
            <p>
                Refunds will be processed after the returned product is
                received and inspected. The refund will be issued to the
                original payment method. Please refer to our Refund Policy
                for further details.
            </p>
        )
    },
    {
        number: "10",
        title: "Non-Eligible Items",
        icon: <ShieldCheck />,
        content: (
            <p>
                Items that do not meet the eligibility criteria mentioned
                in this policy will not be accepted for return or exchange.
            </p>
        )
    }
];

const ReturnExchangePolicy = () => {
    return (
        <>


            <main className="jc-policy-page">

                <section className="jc-policy-hero">
                    <span className="jc-policy-eyebrow">
                        CUSTOMER CARE & POLICIES
                    </span>

                    <h1>
                        Return <span>&</span> Exchange Policy
                    </h1>

                    <p>
                        Your shopping experience matters to us.
                        Please review our return and exchange guidelines.
                    </p>

                    <div className="jc-policy-date">
                        <Clock size={16} />
                        Effective Date: 23-08-2023
                    </div>
                </section>

                <div className="jc-policy-notice">
                    <span className="jc-policy-notice-icon">✦</span>
                    <div>
                        <h3>A Note About Product Images</h3>
                        <p>
                            Slight variations may occur between the product
                            and the images displayed on our website, as
                            product images are creative visualisations.
                        </p>
                    </div>
                </div>

                <section className="jc-policy-grid">
                    {policySections.map((section) => (
                        <article
                            className="jc-policy-card"
                            key={section.number}
                        >
                            <div className="jc-policy-card-top">
                                <span className="jc-policy-number">
                                    {section.number}
                                </span>

                                <div className="jc-policy-icon">
                                    {section.icon}
                                </div>
                            </div>

                            <h2>{section.title}</h2>

                            <div className="jc-policy-card-content">
                                {section.content}
                            </div>
                        </article>
                    ))}
                </section>

                <section className="jc-policy-contact">
                    <div>
                        <span className="jc-policy-eyebrow">
                            NEED ASSISTANCE?
                        </span>

                        <h2>
                            We're here <span>to help.</span>
                        </h2>

                        <p>
                            Contact our customer care team for return
                            or exchange assistance.
                        </p>
                    </div>

                    <div className="jc-policy-contact-actions">
                        <a href="tel:8688346989">
                            <Phone size={17} />
                            8688346989
                        </a>

                        <a href="tel:7075502380">
                            <Phone size={17} />
                            7075502380
                        </a>

                        <a href="mailto:care@jabitaschoice.com">
                            <Mail size={17} />
                            care@jabitaschoice.com
                        </a>
                    </div>
                </section>

                <div className="jc-policy-bottom-links">
                    <Link to="/shipping-policy">Shipping Policy ↗</Link>
                    <Link to="/refund-policy">Refund Policy ↗</Link>
                    <Link to="/contact">Contact Us ↗</Link>
                </div>

            </main>

     
        </>
    );
};

export default ReturnExchangePolicy;
