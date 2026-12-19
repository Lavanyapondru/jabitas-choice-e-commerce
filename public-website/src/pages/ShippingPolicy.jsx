
import React from "react";
import { Link } from "react-router-dom";
import {
    Truck,
    Clock,
    Wallet,
    MapPin,
    PackageCheck,
    RefreshCw,
    AlertCircle,
    Globe,
    Mail,
    Phone,
    Package,
    ExternalLink
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import TopBar from "../components/layout/TopBar";
import Footer from "../components/layout/Footer";
import "./ShippingPolicy.css";

const shippingSections = [
    {
        number: "01",
        title: "Shipping Methods & Delivery",
        icon: <Truck />,
        content: (
            <>
                <div className="jc-shipping-time">
                    <span>Standard Delivery · India</span>
                    <strong>5–7 Business Days</strong>
                </div>

                <div className="jc-shipping-time">
                    <span>Express Delivery · International</span>
                    <strong>4–7 Business Days</strong>
                </div>

                <p>
                    Delivery timelines are estimates and do not include order
                    processing time. Processing may vary depending on product
                    availability and order volume.
                </p>
            </>
        )
    },
    {
        number: "02",
        title: "Order Processing",
        icon: <Clock />,
        content: (
            <>
                <p>
                    Orders are typically processed within
                    <strong> 2–3 business days </strong>
                    after payment confirmation.
                </p>
                <p>
                    Once processed, you will receive an email confirmation
                    containing your tracking information.
                </p>
                <div className="jc-shipping-highlight">
                    <strong>Pre-orders:</strong> Typically processed within
                    3–9 business days from the date of placing the order.
                </div>
            </>
        )
    },
    {
        number: "03",
        title: "Shipping Costs",
        icon: <Wallet />,
        content: (
            <p>
                Shipping charges are calculated based on product weight,
                dimensions, and delivery location. The applicable shipping
                charges will be displayed during checkout before you
                complete your purchase.
            </p>
        )
    },
    {
        number: "04",
        title: "Tracking Information",
        icon: <PackageCheck />,
        content: (
            <>
                <p>
                    Once your order is shipped, you will receive an email
                    notification containing tracking details to monitor
                    your delivery.
                </p>

                <div className="jc-shipping-couriers">
                    <a
                        href="https://www.dtdc.in/tracking.asp"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>DTDC Tracking</span>
                        <ExternalLink size={16} />
                    </a>

                    <a
                        href="https://www.indiapost.gov.in/_layouts/15/dop.portal.tracking/trackconsignment.aspx"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>India Post Tracking</span>
                        <ExternalLink size={16} />
                    </a>
                </div>
            </>
        )
    },
    {
        number: "05",
        title: "Delivery Address",
        icon: <MapPin />,
        content: (
            <p>
                Please ensure your delivery address provided during checkout
                is accurate and complete. Jabita's Choice cannot be held
                responsible for delays or non-delivery caused by incorrect
                address information.
            </p>
        )
    },
    {
        number: "06",
        title: "Order Changes & Cancellations",
        icon: <RefreshCw />,
        content: (
            <p>
                If you need to modify or cancel your order, contact our
                customer service team as soon as possible. We will make
                every effort to accommodate your request, but changes may
                not be possible after the order has been processed
                or dispatched.
            </p>
        )
    },
    {
        number: "07",
        title: "Missing or Damaged Items",
        icon: <AlertCircle />,
        content: (
            <p>
                If your order arrives with missing or damaged items,
                contact our customer service team within
                <strong> 2 days of receiving your order.</strong>
                We will work diligently to resolve the issue promptly.
            </p>
        )
    },
    {
        number: "08",
        title: "Returns, Exchanges & Refunds",
        icon: <Package />,
        content: (
            <>
                <p>
                    For details about returns, exchanges, and refunds,
                    please review our dedicated policies.
                </p>

                <div className="jc-shipping-policy-links">
                    <Link to="/return-exchange-policy">
                        Return & Exchange Policy ↗
                    </Link>

                    <Link to="/refund-policy">
                        Refund Policy ↗
                    </Link>
                </div>
            </>
        )
    },
    {
        number: "09",
        title: "International Shipping",
        icon: <Globe />,
        content: (
            <p>
                For international deliveries, please contact us before
                or after placing your order. Our team will assist you
                with processing your shipment accordingly.
            </p>
        )
    }
];

const ShippingPolicy = () => {
    return (
        <>
        

            <main className="jc-shipping-page">

                {/* HERO */}

                <section className="jc-shipping-hero">
                    <span className="jc-shipping-eyebrow">
                        CUSTOMER CARE & POLICIES
                    </span>

                    <h1>
                        Shipping <span>&</span> Delivery
                    </h1>

                    <p>
                        Every beautiful choice deserves a smooth journey.
                        Here's everything you need to know about our deliveries.
                    </p>

                    <div className="jc-shipping-date">
                        <Truck size={17} />
                        Effective Date: 22-08-2023
                    </div>
                </section>

                {/* DELIVERY OVERVIEW */}

                <section className="jc-shipping-overview">

                    <div className="jc-shipping-overview-card">
                        <div className="jc-shipping-overview-icon">
                            <Truck />
                        </div>

                        <div>
                            <span>INDIA DELIVERY</span>
                            <h3>5–7 Business Days</h3>
                            <p>Standard Shipping</p>
                        </div>
                    </div>

                    <div className="jc-shipping-overview-card">
                        <div className="jc-shipping-overview-icon">
                            <Globe />
                        </div>

                        <div>
                            <span>INTERNATIONAL</span>
                            <h3>4–7 Business Days</h3>
                            <p>Express Delivery · Contact Us</p>
                        </div>
                    </div>

                    <div className="jc-shipping-overview-card">
                        <div className="jc-shipping-overview-icon">
                            <Clock />
                        </div>

                        <div>
                            <span>ORDER PROCESSING</span>
                            <h3>2–3 Business Days</h3>
                            <p>After Payment Confirmation</p>
                        </div>
                    </div>

                </section>

                {/* POLICY CARDS */}

                <section className="jc-shipping-grid">
                    {shippingSections.map((section) => (
                        <article
                            className="jc-shipping-card"
                            key={section.number}
                        >
                            <div className="jc-shipping-card-top">
                                <span className="jc-shipping-number">
                                    {section.number}
                                </span>

                                <div className="jc-shipping-icon">
                                    {section.icon}
                                </div>
                            </div>

                            <h2>{section.title}</h2>

                            <div className="jc-shipping-card-content">
                                {section.content}
                            </div>
                        </article>
                    ))}
                </section>

                {/* INTERNATIONAL CONTACT */}

                <section className="jc-shipping-contact">
                    <div>
                        <span className="jc-shipping-eyebrow">
                            NEED SHIPPING ASSISTANCE?
                        </span>

                        <h2>
                            Let's get your <span>order moving.</span>
                        </h2>

                        <p>
                            For international shipments or delivery
                            questions, our team is happy to help.
                        </p>
                    </div>

                    <div className="jc-shipping-contact-links">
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

                {/* FOOTER LINKS */}

                <div className="jc-shipping-bottom-links">
                    <Link to="/return-exchange-policy">
                        Return & Exchange Policy ↗
                    </Link>

                    <Link to="/refund-policy">
                        Refund Policy ↗
                    </Link>

                    <Link to="/contact">
                        Contact Us ↗
                    </Link>
                </div>

            </main>

      
        </>
    );
};

export default ShippingPolicy;
