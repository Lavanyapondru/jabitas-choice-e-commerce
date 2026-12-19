
import React from "react";
import { Link } from "react-router-dom";
import {
    Wallet,
    CreditCard,
    Clock,
    Smartphone,
    Building2,
    Mail,
    Phone,
    RefreshCw,
    AlertCircle,
    CheckCircle,
    PackageCheck,
    ExternalLink
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import TopBar from "../components/layout/TopBar";
import Footer from "../components/layout/Footer";
import "./RefundPolicy.css";

const refundMethods = [
    {
        icon: <CreditCard />,
        title: "Credit / Debit Cards",
        time: "5–10 Business Days",
        description: "Refund is initiated immediately from our end. The bank or card issuer may require additional processing time."
    },
    {
        icon: <Wallet />,
        title: "Wallet Payments",
        time: "Instant – 7 Business Days",
        description: "Refund is initiated immediately and credited according to the wallet service provider's processing time."
    },
    {
        icon: <Smartphone />,
        title: "UPI Payments",
        time: "Instant – 7 Business Days",
        description: "Refunds are initiated promptly and appear in your UPI-linked bank account based on bank processing timelines."
    },
    {
        icon: <Building2 />,
        title: "Net Banking",
        time: "2–10 Business Days",
        description: "Refund is initiated immediately and reflected in your bank account depending on the bank's processing time."
    }
];

const failedTransactions = [
    { method: "Cards", time: "5 Business Days" },
    { method: "UPI & Wallets", time: "1–5 Business Days" },
    { method: "Net Banking", time: "3–5 Business Days" }
];

const RefundPolicy = () => {
    return (
        <>


            <main className="jc-refund-page">

                {/* HERO */}

                <section className="jc-refund-hero">
                    <span className="jc-refund-eyebrow">
                        CUSTOMER CARE & POLICIES
                    </span>

                    <h1>
                        Refund <span>Policy</span>
                    </h1>

                    <p>
                        Your shopping experience matters to us.
                        Here's how refunds are processed at Jabita's Choice.
                    </p>

                    <div className="jc-refund-date">
                        <RefreshCw size={17} />
                        Effective Date: 23-08-2023
                    </div>
                </section>

                {/* REFUND METHOD BANNER */}

                <section className="jc-refund-method-banner">
                    <div className="jc-refund-banner-icon">
                        <Wallet />
                    </div>

                    <div>
                        <span>REFUND METHODS</span>
                        <h2>Secure & Reliable Refunds</h2>
                        <p>
                            Online orders are refunded through Cashfree.
                            Manual orders are refunded to the original payment
                            method, with customer support assistance if needed.
                        </p>

                        <a
                            href="https://www.cashfree.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Cashfree Payment Gateway
                            <ExternalLink size={15} />
                        </a>
                    </div>
                </section>

                {/* REFUND TIMELINES */}

                <section className="jc-refund-section">
                    <div className="jc-refund-section-heading">
                        <span className="jc-refund-eyebrow">
                            REFUND TIMELINES
                        </span>
                        <h2>
                            When Will You <span>Receive Your Refund?</span>
                        </h2>
                        <p>
                            Processing times vary depending on your original
                            payment method and the service provider.
                        </p>
                    </div>

                    <div className="jc-refund-method-grid">
                        {refundMethods.map((method, index) => (
                            <article
                                className="jc-refund-method-card"
                                key={method.title}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="jc-refund-card-icon">
                                    {method.icon}
                                </div>

                                <h3>{method.title}</h3>

                                <div className="jc-refund-time">
                                    <Clock size={15} />
                                    {method.time}
                                </div>

                                <p>{method.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* MANUAL ORDERS */}

                <section className="jc-refund-manual">
                    <div className="jc-refund-manual-icon">
                        <Smartphone />
                    </div>

                    <div>
                        <span className="jc-refund-eyebrow">
                            WHATSAPP & MANUAL ORDERS
                        </span>

                        <h2>Refunds for Manual Orders</h2>

                        <p>
                            Manual orders are orders placed through WhatsApp
                            with payments made directly to the assigned bank
                            account or UPI number.
                        </p>

                        <p>
                            If a return, exchange, or product availability
                            issue prevents completion of your order, the refund
                            will be approved and credited within
                            <strong> 1–3 days from approval.</strong>
                        </p>

                        <p>
                            If you prefer a different account for your refund,
                            please inform our customer service team so they
                            can assist you.
                        </p>
                    </div>
                </section>

                {/* REFUND PROCESS */}

                <section className="jc-refund-process">
                    <div className="jc-refund-section-heading">
                        <span className="jc-refund-eyebrow">
                            SIMPLE & TRANSPARENT
                        </span>

                        <h2>
                            Our <span>Refund Process</span>
                        </h2>
                    </div>

                    <div className="jc-refund-process-grid">
                        <article>
                            <div className="jc-refund-process-icon">
                                <PackageCheck />
                            </div>
                            <span>01</span>
                            <h3>Request Approved</h3>
                            <p>
                                Your return or refund request is reviewed
                                and approved according to our policies.
                            </p>
                        </article>

                        <article>
                            <div className="jc-refund-process-icon">
                                <RefreshCw />
                            </div>
                            <span>02</span>
                            <h3>Refund Initiated</h3>
                            <p>
                                The refund is initiated through the
                                applicable payment method.
                            </p>
                        </article>

                        <article>
                            <div className="jc-refund-process-icon">
                                <CheckCircle />
                            </div>
                            <span>03</span>
                            <h3>Refund Confirmation</h3>
                            <p>
                                You will receive an email notification
                                confirming your refund request.
                            </p>
                        </article>
                    </div>

                    <div className="jc-refund-process-note">
                        <AlertCircle size={18} />
                        <p>
                            Please allow the stated processing time for the
                            amount to reflect in your account. Contact us if
                            you experience delays beyond the specified period.
                        </p>
                    </div>
                </section>

                {/* NON REFUNDABLE */}

                <section className="jc-refund-noneligible">
                    <div className="jc-refund-noneligible-icon">
                        <AlertCircle />
                    </div>

                    <div>
                        <h2>Non-Refundable Items</h2>
                        <p>
                            Certain items, including non-returnable products
                            and items ineligible under our return policy,
                            cannot be refunded.
                        </p>

                        <Link to="/return-exchange-policy">
                            View Return & Exchange Policy ↗
                        </Link>
                    </div>
                </section>

                {/* FAILED TRANSACTIONS */}

                <section className="jc-refund-failed">
                    <div className="jc-refund-section-heading">
                        <span className="jc-refund-eyebrow">
                            PAYMENT SUPPORT
                        </span>

                        <h2>
                            Failed <span>Transactions</span>
                        </h2>

                        <p>
                            For failed or user-abandoned transactions,
                            Cashfree's payment gateway reconciliation team
                            identifies the transactions and initiates
                            fund reversals.
                        </p>
                    </div>

                    <div className="jc-refund-failed-table">
                        {failedTransactions.map((item) => (
                            <div
                                className="jc-refund-failed-row"
                                key={item.method}
                            >
                                <span>{item.method}</span>
                                <strong>{item.time}</strong>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CONTACT */}

                <section className="jc-refund-contact">
                    <div>
                        <span className="jc-refund-eyebrow">
                            WE'RE HERE TO HELP
                        </span>

                        <h2>
                            Need help with <span>your refund?</span>
                        </h2>

                        <p>
                            If your refund hasn't arrived within the
                            estimated timeline, reach out to our team.
                        </p>
                    </div>

                    <div className="jc-refund-contact-links">
                        <a href="mailto:care@jabitaschoice.com">
                            <Mail size={18} />
                            care@jabitaschoice.com
                        </a>

                        <a href="tel:8688346989">
                            <Phone size={18} />
                            8688346989
                        </a>

                        <a href="tel:7075502380">
                            <Phone size={18} />
                            7075502380
                        </a>
                    </div>
                </section>

                {/* BOTTOM LINKS */}

                <div className="jc-refund-bottom-links">
                    <Link to="/return-exchange-policy">
                        Return & Exchange Policy ↗
                    </Link>

                    <Link to="/shipping-policy">
                        Shipping Policy ↗
                    </Link>

                    <Link to="/contact">
                        Contact Us ↗
                    </Link>
                </div>

            </main>

       
        </>
    );
};

export default RefundPolicy;
